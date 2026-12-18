// The sample test's rules: +1 for a right answer, -0.25 for a wrong one, nothing for a skipped one.

const WRONG_MARK = 0.25;

export function scoreOf(questions, picks) {
  const right = questions.filter((q, i) => picks[i] === q.answer).length;
  const skipped = questions.filter((_, i) => picks[i] == null).length;
  const wrong = questions.length - right - skipped;
  return { right, wrong, skipped, marks: right - wrong * WRONG_MARK };
}

// Uses the real minus sign, which is as wide as a digit
export const marksText = (marks) => String(marks).replace('-', '−');

export const clockText = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
