// The result of a finished attempt: marks, subjects, and what the answers marked "Not sure" were worth.

const group = () => ({ right: 0, wrong: 0, marks: 0 });

// Whether an answer is right. Several answers must be exactly the right ones.
export function isRight({ type, answer, within = 0 }, pick) {
  if (type === 'many') return pick.length === answer.length && answer.every((o) => pick.includes(o));
  if (type === 'number') return Math.abs(Number(pick) - answer) <= within;
  return pick === answer;
}

export function outcomeOf(paper, session, i) {
  const pick = session.picks[i];
  if (pick == null) return 'skipped';
  return isRight(paper.questions[i], pick) ? 'right' : 'wrong';
}

export function resultOf(paper, session) {
  const { right: plus, wrong: minus } = paper.marks;
  const total = { ...group(), skipped: 0 };
  const sure = group();
  const unsure = group();
  const subjects = paper.subjects.map((s) => ({ ...s, ...group(), skipped: 0, count: 0, seconds: 0 }));

  paper.questions.forEach((q, i) => {
    const subject = subjects.find((s) => s.id === q.subject);
    const outcome = outcomeOf(paper, session, i);
    subject.count += 1;
    subject.seconds += Math.round((session.spent[i] ?? 0) / 1000);
    if (outcome === 'skipped') {
      total.skipped += 1;
      subject.skipped += 1;
      return;
    }
    const marks = outcome === 'right' ? plus : -minus;
    for (const g of [total, subject, session.unsure[i] ? unsure : sure]) {
      g[outcome] += 1;
      g.marks += marks;
    }
  });

  return { ...total, max: paper.questions.length * plus, sure, unsure, subjects, seconds: Math.round((session.finishedAt - session.startedAt) / 1000) };
}

// What the student can learn from the answers marked "Not sure"
export function guessAdvice({ right, wrong, marks }) {
  if (!right && !wrong) return 'You did not mark any answer as not sure.';
  const size = `${Math.abs(marks)} ${Math.abs(marks) === 1 ? 'mark' : 'marks'}`;
  if (marks > 0) return `Answering these gained you ${size}.`;
  if (marks < 0) return `Answering these cost you ${size}. Rule out more options before you guess.`;
  return 'Answering these did not change your marks.';
}

export function durationText(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (!minutes) return `${rest} sec`;
  return rest ? `${minutes} min ${rest} sec` : `${minutes} min`;
}
