// A finished attempt with made-up answers, for showing the result page (examResultLink). Nothing of it is kept.
import { startSession } from './examSession.js';

export function sampleAttempt(paper) {
  const session = startSession(paper, 0);
  const picks = {};
  const spent = {};
  const seen = {};
  paper.questions.forEach((question, i) => {
    if (i >= paper.questions.length * 0.8) return; // the last ones were never reached
    seen[i] = true;
    spent[i] = (12 + ((i * 7) % 40)) * 1000;
    if (i % 6 === 5) return; // seen and left
    const wrong = question.type === 'number' ? Number(question.answer) + 1 : question.type === 'many' ? [0] : (question.answer + 1) % question.options.length;
    picks[i] = i % 4 === 3 ? wrong : question.answer;
  });
  const used = Object.values(spent).reduce((sum, ms) => sum + ms, 0);
  return { ...session, picks, spent, seen, marked: { 1: true, 4: true }, finishedAt: used };
}
