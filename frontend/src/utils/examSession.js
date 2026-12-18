// One attempt at a test, as plain data: what was answered, ruled out and left unsure, and when the time ends.
// No browser code here: hooks/useExamSession.js keeps it on the device, tests/examSession.test.mjs checks the rules.

export function startSession(paper, now) {
  return {
    paperId: paper.id,
    startedAt: now,
    endsAt: now + paper.minutes * 60_000,
    finishedAt: null,
    at: 0,
    enteredAt: now, // when the open question was opened
    seen: { 0: true },
    picks: {}, // question -> option, list of options, or typed number
    unsure: {}, // question -> true
    ruledOut: {}, // question -> [options]
    spent: {}, // question -> milliseconds
    away: 0, // how often the student left the page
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
  // Pressing the chosen option again clears it. Choosing a ruled out option puts it back first.
  // With many, more than one option can be chosen.
  pick: (s, { option, many }) => ({
    ...s,
    picks: { ...s.picks, [s.at]: many ? toggled(s.picks[s.at], option) : s.picks[s.at] === option ? null : option },
    ruledOut: { ...s.ruledOut, [s.at]: (s.ruledOut[s.at] ?? []).filter((o) => o !== option) },
  }),
  ruleOut: (s, { option }) => {
    const list = s.ruledOut[s.at] ?? [];
    const next = list.includes(option) ? list.filter((o) => o !== option) : [...list, option];
    const pick = s.picks[s.at];
    const picks = isPicked(pick, option) ? { ...s.picks, [s.at]: Array.isArray(pick) ? toggled(pick, option) : null } : s.picks;
    return { ...s, picks, ruledOut: { ...s.ruledOut, [s.at]: next } };
  },
  // A typed number is kept as it was typed. Other characters are refused.
  type: (s, { text }) => (/^\d*\.?\d*$/.test(text) && text.length <= 12 ? { ...s, picks: { ...s.picks, [s.at]: /\d/.test(text) ? text : null } } : s),
  unsure: (s) => ({ ...s, unsure: { ...s.unsure, [s.at]: !s.unsure[s.at] } }),
  go: (s, { index, count }, now) => (index < 0 || index >= count || index === s.at
    ? s
    : { ...s, spent: leaveQuestion(s, now), at: index, enteredAt: now, seen: { ...s.seen, [index]: true } }),
  away: (s) => ({ ...s, away: s.away + 1 }),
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

// How a question stands: 'new', 'seen', 'answered', 'unsure' (answered, not sure) or 'later' (not sure and no answer yet)
export function stateOf(session, i) {
  const answered = session.picks[i] != null;
  if (session.unsure[i]) return answered ? 'unsure' : 'later';
  if (answered) return 'answered';
  return session.seen[i] ? 'seen' : 'new';
}

export function countsOf(session, count) {
  const all = Array.from({ length: count }, (_, i) => i);
  return {
    answered: all.filter((i) => session.picks[i] != null).length,
    unsure: all.filter((i) => session.unsure[i]).length,
    left: all.filter((i) => session.picks[i] == null).length,
  };
}

// A saved attempt is used only if it is whole and belongs to this test
export function readSession(text, paper) {
  try {
    const s = JSON.parse(text);
    const whole = s && s.paperId === paper.id && Number.isFinite(s.endsAt) && Number.isInteger(s.at) && s.at >= 0 && s.at < paper.questions.length
      && [s.picks, s.unsure, s.ruledOut, s.spent, s.seen].every((part) => part && typeof part === 'object');
    return whole ? s : null;
  } catch {
    return null;
  }
}

// "14 min" while there is plenty of time, "4:59" in the last five minutes
export const LAST_MINUTES = 300;
export function timeText(seconds) {
  if (seconds > LAST_MINUTES) return `${Math.ceil(seconds / 60)} min`;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
