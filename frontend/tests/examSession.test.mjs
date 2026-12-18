import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { countsOf, examReducer, readSession, secondsLeft, startSession, stateOf, timeText } from '../src/utils/examSession.js';
import { durationText, guessAdvice, isRight, outcomeOf, resultOf } from '../src/utils/examResult.js';
import { EXAM_PAPERS } from '../src/components/examPapers.js';

const paper = EXAM_PAPERS['agriculture-sample'];
const count = paper.questions.length;
const T = 1_000_000;
const run = (actions, session = startSession(paper, T)) => actions.reduce((s, [action, after = 1000]) => examReducer(s, action, T + after), session);

test('choosing, changing and clearing an answer', () => {
  let s = run([[{ type: 'pick', option: 2 }]]);
  assert.equal(s.picks[0], 2);
  s = run([[{ type: 'pick', option: 1 }]], s);
  assert.equal(s.picks[0], 1);
  s = run([[{ type: 'pick', option: 1 }]], s);
  assert.equal(s.picks[0], null);
  assert.equal(stateOf(s, 0), 'seen');
});

test('ruling out the chosen option clears it, and choosing a ruled out option puts it back', () => {
  let s = run([[{ type: 'pick', option: 2 }], [{ type: 'ruleOut', option: 2 }]]);
  assert.equal(s.picks[0], null);
  assert.deepEqual(s.ruledOut[0], [2]);
  s = run([[{ type: 'pick', option: 2 }]], s);
  assert.equal(s.picks[0], 2);
  assert.deepEqual(s.ruledOut[0], []);
});

test('the five states of a question, and the counts', () => {
  const s = run([
    [{ type: 'pick', option: 0 }], [{ type: 'go', index: 1, count }],
    [{ type: 'pick', option: 0 }], [{ type: 'unsure' }], [{ type: 'go', index: 2, count }],
    [{ type: 'unsure' }], [{ type: 'go', index: 3, count }],
  ]);
  assert.deepEqual([0, 1, 2, 3, 4].map((i) => stateOf(s, i)), ['answered', 'unsure', 'later', 'seen', 'new']);
  assert.deepEqual(countsOf(s, count), { answered: 2, unsure: 2, left: count - 2 });
});

test('moving stays inside the test and counts the time on each question', () => {
  let s = run([[{ type: 'go', index: -1, count }], [{ type: 'go', index: count, count }]]);
  assert.equal(s.at, 0);
  s = run([[{ type: 'go', index: 4, count }, 7000], [{ type: 'go', index: 0, count }, 9000], [{ type: 'finish' }, 10_000]]);
  assert.deepEqual(s.spent, { 0: 8000, 4: 2000 });
});

test('when the time is over, a late answer does not count and the test ends at its end time', () => {
  const s = run([[{ type: 'pick', option: 1 }], [{ type: 'pick', option: 3 }, paper.minutes * 60_000 + 5000]]);
  assert.equal(s.picks[0], 1);
  assert.equal(s.finishedAt, s.endsAt);
  assert.equal(secondsLeft(s, T + 1e9), 0);
  assert.equal(examReducer(s, { type: 'pick', option: 0 }, T), s);
});

test('a saved attempt is read back; a broken or foreign one is not', () => {
  const s = run([[{ type: 'pick', option: 1 }]]);
  assert.deepEqual(readSession(JSON.stringify(s), paper), s);
  for (const bad of [null, '', '{', '{}', 'null', JSON.stringify({ ...s, paperId: 'x' }), JSON.stringify({ ...s, at: 99 }), JSON.stringify({ ...s, picks: null })]) assert.equal(readSession(bad, paper), null);
});

test('the time is calm in minutes, then exact at the end', () => {
  assert.equal(timeText(900), '15 min');
  assert.equal(timeText(301), '6 min');
  assert.equal(timeText(300), '5:00');
  assert.equal(timeText(9), '0:09');
});

const plain = { ...paper, questions: paper.questions.map((q) => ({ subject: q.subject, answer: 1 })) };
test('marks, subjects and the worth of unsure answers', () => {
  const s = { ...startSession(plain, T), picks: { 0: 1, 1: 2, 5: 1, 6: 2, 7: null }, unsure: { 1: true, 5: true, 6: true, 8: true }, finishedAt: T + 125_000 };
  const r = resultOf(plain, s);
  assert.deepEqual([r.right, r.wrong, r.skipped, r.marks, r.max, r.seconds], [2, 2, count - 4, 1.5, count, 125]);
  assert.deepEqual(r.sure, { right: 1, wrong: 0, marks: 1 });
  assert.deepEqual(r.unsure, { right: 1, wrong: 2, marks: 0.5 });
  assert.equal(r.subjects.reduce((n, x) => n + x.count, 0), count);
  assert.equal(r.subjects[0].marks, 0.75);
  assert.deepEqual([0, 1, 7].map((i) => outcomeOf(plain, s, i)), ['right', 'wrong', 'skipped']);
});

test('several answers: add, take away, rule out, and all must be right', () => {
  const pick = (option) => [{ type: 'pick', option, many: true }];
  let s = run([pick(3), pick(0)]);
  assert.deepEqual(s.picks[0], [0, 3]);
  s = run([[{ type: 'ruleOut', option: 3 }]], s);
  assert.deepEqual(s.picks[0], [0]);
  s = run([pick(0)], s);
  assert.equal(s.picks[0], null);
  const q = { type: 'many', answer: [0, 2] };
  assert.deepEqual([[0, 2], [0], [0, 1, 2], [0, 1]].map((p) => isRight(q, p)), [true, false, false, false]);
});

test('a typed number: digits and one point only, and an empty box is no answer', () => {
  const type = (text) => [{ type: 'type', text }];
  let s = run([type('5'), type('5x'), type('5.'), type('5.5'), type('5.5.')]);
  assert.equal(s.picks[0], '5.5');
  s = run([type('')], s);
  assert.equal(s.picks[0], null);
  assert.ok(isRight({ type: 'number', answer: 50 }, '50.0') && !isRight({ type: 'number', answer: 50 }, '51'));
  assert.ok(isRight({ type: 'number', answer: 2.5, within: 0.1 }, '2.45'));
});

test('advice about guessing', () => {
  assert.match(guessAdvice({ right: 2, wrong: 0, marks: 2 }), /gained you 2 marks/);
  assert.match(guessAdvice({ right: 0, wrong: 4, marks: -1 }), /cost you 1 mark\./);
  assert.match(guessAdvice({ right: 0, wrong: 0, marks: 0 }), /did not mark/);
  assert.match(guessAdvice({ right: 1, wrong: 4, marks: 0 }), /did not change/);
  assert.equal(durationText(125), '2 min 5 sec');
  assert.equal(durationText(59), '59 sec');
  assert.equal(durationText(120), '2 min');
});

test('every question is complete', () => {
  const fileExists = (path) => existsSync(new URL(`../public/${path}`, import.meta.url));
  for (const q of paper.questions) {
    assert.ok(q.why && paper.subjects.some((x) => x.id === q.subject), q.text);
    if (q.picture) assert.ok(q.picture.alt && fileExists(q.picture.src), q.text);
    if (q.type === 'number') {
      assert.ok(Number.isFinite(q.answer), q.text);
      continue;
    }
    assert.equal(new Set(q.options.map((o) => o.picture ?? o)).size, q.options.length, q.text);
    assert.ok([].concat(q.answer).every((i) => q.options[i]), q.text);
    for (const o of q.options) if (o.picture) assert.ok(o.alt && fileExists(o.picture), q.text);
  }
  assert.equal(new Set(paper.questions.map((q) => q.text)).size, count);
  const order = paper.questions.map((q) => paper.subjects.findIndex((s) => s.id === q.subject));
  assert.deepEqual(order, [...order].sort((a, b) => a - b), 'questions of one subject stay together');
});
