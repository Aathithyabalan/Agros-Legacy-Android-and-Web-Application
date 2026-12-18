// One attempt at a test, as plain data: what was answered and marked for review, and when the time ends.
// No browser code here: hooks/useExamSession.js keeps it on the device, tests/examSession.test.mjs checks the rules.

export function startSession(paper, now) {
  return {
    paperId: paper.id,
    count: paper.questions.length,
    startedAt: now,
    endsAt: now + paper.minutes * 60_000,
    finishedAt: null,
    at: 0,
    enteredAt: now, // when the open question was opened
    seen: { 0: true },
    picks: {}, // question -> option, list of options, or typed number
    marked: {}, // question -> true when it is marked for review
    spent: {}, // question -> milliseconds
    away: 0, // how often the student switched to another tab or app
    exits: 0, // how often the student left full screen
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

const ACTIONS = {
  // With many, more than one option can be chosen
  pick: (s, { option, many }) => ({ ...s, picks: { ...s.picks, [s.at]: many ? toggled(s.picks[s.at], option) : option } }),
  clear: (s) => ({ ...s, picks: { ...s.picks, [s.at]: null } }),
  // A typed number is kept as it was typed. Other characters are refused.
  type: (s, { text }) => (/^\d*\.?\d*$/.test(text) && text.length <= 12 ? { ...s, picks: { ...s.picks, [s.at]: /\d/.test(text) ? text : null } } : s),
  mark: (s, { on }) => ({ ...s, marked: { ...s.marked, [s.at]: on } }),
  go: (s, { index, count }, now) => (index < 0 || index >= count || index === s.at
    ? s
    : { ...s, spent: leaveQuestion(s, now), at: index, enteredAt: now, seen: { ...s.seen, [index]: true } }),
  away: (s) => ({ ...s, away: s.away + 1 }),
  exit: (s) => ({ ...s, exits: (s.exits ?? 0) + 1 }), // attempts saved before this was counted have no exits
  finish: (s, _, now) => finishAt(s, now),
  // Nothing to do while there is time left
  tick: (s) => s,
};

// Every change goes through here. Once the time is over nothing counts any more: the test ends at its end time.
export function examReducer(session, action, now) {
  if (session.finishedAt) return session;
  if (now >= session.endsAt) return finishAt(session, session.endsAt);
  return ACTIONS[action.type](session, action, now);
}

export const secondsLeft = (session, now) => Math.max(0, Math.ceil((session.endsAt - now) / 1000));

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

// A saved attempt is used only if it is whole and belongs to this test with the same number of questions
export function readSession(text, paper) {
  try {
    const s = JSON.parse(text);
    const whole = s && s.paperId === paper.id && s.count === paper.questions.length && Number.isFinite(s.endsAt) && Number.isInteger(s.at) && s.at >= 0 && s.at < paper.questions.length
      && [s.picks, s.marked, s.spent, s.seen].every((part) => part && typeof part === 'object');
    return whole ? s : null;
  } catch {
    return null;
  }
}

// 00:14:32
export const LAST_MINUTES = 300;
export const timeText = (seconds) => [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
