// One attempt at a test, as plain data: what was answered and marked for review, and when the time ends.
// No browser code here: hooks/useExamSession.js keeps it on the device, tests/examSession.test.mjs checks the rules.

// Some tests give every section its own time (minutes on each subject). The student moves freely between the sections, and the
// time of a section runs only while it is open. When it is used up the section closes, and the test goes on in the next one.
export const isTimedBySection = (paper) => paper.subjects.every((s) => s.minutes > 0);

// Questions from..to-1, and the milliseconds that were left when the section was opened last
function sectionsOf(paper) {
  let to = 0;
  return paper.subjects.map(({ id, minutes }) => {
    const from = to;
    to += paper.questions.filter((q) => q.subject === id).length;
    return { from, to, left: minutes * 60_000 };
  });
}

export function startSession(paper, now) {
  const sections = isTimedBySection(paper) ? sectionsOf(paper) : null;
  return {
    paperId: paper.id,
    count: paper.questions.length,
    startedAt: now,
    endsAt: now + (sections ? sections.reduce((sum, x) => sum + x.left, 0) : paper.minutes * 60_000),
    ...(sections && { sections, since: now }), // since: when the open section was opened
    finishedAt: null,
    at: 0,
    enteredAt: now, // when the open question was opened
    seen: { 0: true },
    picks: {}, // question -> option, list of options, or typed number
    marked: {}, // question -> true when it is marked for review
    spent: {}, // question -> milliseconds
    away: 0, // how often the student switched to another tab or app
    exits: 0, // how often the student left full screen
    shots: 0, // how often the screenshot key was pressed
    clicks: 0, // how often the right button was pressed
  };
}

// The time on the open question is added when it is left
const leaveQuestion = (s, now) => ({ ...s.spent, [s.at]: (s.spent[s.at] ?? 0) + Math.max(0, now - s.enteredAt) });

const finishAt = (s, time) => ({ ...s, spent: leaveQuestion(s, time), finishedAt: time });

export const isPicked = (pick, option) => (Array.isArray(pick) ? pick.includes(option) : pick === option);

// A list of chosen options with one added or taken away; null when none is left
const toggled = (list, option) => {
  const next = list?.includes(option) ? list.filter((o) => o !== option) : [...(list ?? []), option].sort();
  return next.length ? next : null;
};

const placeOf = (s, index) => s.sections.findIndex(({ to }) => index < to);

// The open section of a test with section times: { place, from, to, endsAt }. Null when the test has one time for all
export function openSection(s) {
  if (!s.sections) return null;
  const place = placeOf(s, s.at);
  const { from, to, left } = s.sections[place];
  return { place, from, to, endsAt: s.since + left };
}

// A question can be opened as long as its section has time left
export const canOpen = (s, index) => index >= 0 && index < s.count && (!s.sections || s.sections[placeOf(s, index)].left > 0);

// The nearest question that can be opened, forwards (step 1) or backwards (step -1); -1 when there is none
export function nearestOpen(s, step) {
  let i = s.at + step;
  while (i >= 0 && i < s.count && !canOpen(s, i)) i += step;
  return i < s.count ? Math.max(i, -1) : -1;
}

function moveTo(s, index, time) {
  const next = { ...s, spent: leaveQuestion(s, time), at: index, enteredAt: time, seen: { ...s.seen, [index]: true } };
  const open = openSection(s);
  if (!open || open.place === placeOf(s, index)) return next;
  // The section that is left keeps the rest of its time
  return { ...next, since: time, sections: s.sections.map((x, i) => (i === open.place ? { ...x, left: Math.max(0, open.endsAt - time) } : x)) };
}

// Closes the sections whose time is used up. After a long absence that can be more than one. The last of them ends the test
function catchUp(s, now) {
  const open = openSection(s);
  if (!open || now < open.endsAt) return s;
  const hasTime = (x, i) => i !== open.place && x.left > 0;
  const next = s.sections.find((x, i) => i > open.place && hasTime(x, i)) ?? s.sections.find(hasTime);
  return next ? catchUp(moveTo(s, next.from, open.endsAt), now) : s;
}

const ACTIONS = {
  // With many, more than one option can be chosen
  pick: (s, { option, many }) => ({ ...s, picks: { ...s.picks, [s.at]: many ? toggled(s.picks[s.at], option) : option } }),
  clear: (s) => ({ ...s, picks: { ...s.picks, [s.at]: null } }),
  // A typed number is kept as it was typed. Other characters are refused.
  type: (s, { text }) => (/^\d*\.?\d*$/.test(text) && text.length <= 12 ? { ...s, picks: { ...s.picks, [s.at]: /\d/.test(text) ? text : null } } : s),
  mark: (s, { on }) => ({ ...s, marked: { ...s.marked, [s.at]: on } }),
  go: (s, { index }, now) => (index !== s.at && canOpen(s, index) ? moveTo(s, index, now) : s),
  away: (s) => ({ ...s, away: s.away + 1 }),
  exit: (s) => ({ ...s, exits: (s.exits ?? 0) + 1 }), // attempts saved before this was counted have no exits
  shot: (s) => ({ ...s, shots: (s.shots ?? 0) + 1 }),
  rightclick: (s) => ({ ...s, clicks: (s.clicks ?? 0) + 1 }),
  finish: (s, _, now) => finishAt(s, now),
  // Nothing to do while there is time left
  tick: (s) => s,
};

const COUNTED_ALWAYS = ['away', 'exit', 'shot', 'rightclick', 'tick'];

// Every change goes through here. Once the time is over nothing counts any more: the test ends at its end time.
export function examReducer(session, action, now) {
  if (session.finishedAt) return session;
  const s = catchUp(session, now);
  if (now >= s.endsAt) return finishAt(s, s.endsAt);
  // An answer that comes after its section has closed must not land on the first question of the next one
  if (s !== session && !COUNTED_ALWAYS.includes(action.type)) return s;
  return ACTIONS[action.type](s, action, now);
}

// Of the open section, or of the whole test when it has one time for all
export const secondsLeft = (session, now) => Math.max(0, Math.ceil(((openSection(session)?.endsAt ?? session.endsAt) - now) / 1000));

// How a question stands: 'new' (not visited), 'seen' (not answered), 'answered', 'marked' (for review, no answer) or 'both'
export function stateOf(session, i) {
  const answered = session.picks[i] != null;
  if (session.marked[i]) return answered ? 'both' : 'marked';
  if (answered) return 'answered';
  return session.seen[i] ? 'seen' : 'new';
}

// The summary before the test is submitted. Every question is in exactly one of answered, left and unseen.
export function countsOf(states) {
  const count = (...which) => states.filter((s) => which.includes(s)).length;
  return { answered: count('answered', 'both'), left: count('seen', 'marked'), marked: count('marked', 'both'), unseen: count('new') };
}

// The attempt has section times exactly when the test has them, and for the same questions
function sameSections(sections, paper) {
  if (!isTimedBySection(paper)) return sections === undefined;
  return Array.isArray(sections) && sections.length === paper.subjects.length
    && sectionsOf(paper).every(({ from, to }, i) => sections[i]?.from === from && sections[i].to === to && Number.isFinite(sections[i].left));
}

// A saved attempt is used only if it is whole and belongs to this test with the same number of questions
export function readSession(text, paper) {
  try {
    const s = JSON.parse(text);
    const whole = s && s.paperId === paper.id && s.count === paper.questions.length && Number.isFinite(s.endsAt) && Number.isInteger(s.at) && s.at >= 0 && s.at < paper.questions.length
      && [s.picks, s.marked, s.spent, s.seen].every((part) => part && typeof part === 'object') && sameSections(s.sections, paper) && (!s.sections || Number.isFinite(s.since));
    return whole ? s : null;
  } catch {
    return null;
  }
}

// What every section has left, in seconds
export function sectionSeconds(session, now) {
  const open = openSection(session);
  return open && session.sections.map(({ left }, i) => (i === open.place ? secondsLeft(session, now) : Math.ceil(left / 1000)));
}

export const totalSecondsLeft = (session, now) => Math.max(0, Math.ceil((session.endsAt - now) / 1000));

// 00:14:32
export const LAST_MINUTES = 300;
export const LAST_SECTION_MINUTE = 60;
export const shortTimeText = (seconds) => timeText(seconds).replace(/^00:/, ''); // 14:32
export const timeText = (seconds) => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
