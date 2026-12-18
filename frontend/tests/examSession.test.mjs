import { existsSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { countsOf, examReducer, readSession, secondsLeft, startSession, stateOf, timeText } from '../src/utils/examSession.js';
import { durationText, guessAdvice, isRight, outcomeOf, resultOf } from '../src/utils/examResult.js';
import { mathParts } from '../src/utils/mathText.js';
import { rankOf, sampleMarks } from '../src/utils/examRank.js';
import { EXAM_PAPERS } from '../src/components/examPapers.js';

const paper = EXAM_PAPERS['agriculture-sample'];
const count = paper.questions.length;
const T = 1_000_000;
const run = (actions, session = startSession(paper, T)) => actions.reduce((s, [action, after = 1000]) => examReducer(s, action, T + after), session);

test('choosing, changing and clearing an answer', () => {
  let s = run([[{ type: 'pick', option: 2 }], [{ type: 'pick', option: 1 }]]);
  assert.equal(s.picks[0], 1);
  s = run([[{ type: 'clear' }]], s);
  assert.equal(s.picks[0], null);
  assert.equal(stateOf(s, 0), 'seen');
});

test('the five states of a question, and the counts', () => {
  const s = run([
    [{ type: 'pick', option: 0 }], [{ type: 'go', index: 1, count }],
    [{ type: 'pick', option: 0 }], [{ type: 'mark', on: true }], [{ type: 'go', index: 2, count }],
    [{ type: 'mark', on: true }], [{ type: 'go', index: 3, count }],
  ]);
  const states = paper.questions.map((_, i) => stateOf(s, i));
  assert.deepEqual(states.slice(0, 5), ['answered', 'both', 'marked', 'seen', 'new']);
  assert.deepEqual(countsOf(states), { answered: 2, left: 2, marked: 2, unseen: count - 4 });
  assert.equal(stateOf(run([[{ type: 'go', index: 1, count }], [{ type: 'mark', on: false }]], s), 1), 'answered');
});

test('moving stays inside the test and counts the time on each question', () => {
  let s = run([[{ type: 'go', index: -1, count }], [{ type: 'go', index: count, count }]]);
  assert.equal(s.at, 0);
  s = run([[{ type: 'go', index: 4, count }, 7000], [{ type: 'go', index: 0, count }, 9000], [{ type: 'finish' }, 10_000]]);
  assert.deepEqual(s.spent, { 0: 8000, 4: 2000 });
});

test('tab switches and full screen exits are counted until the test ends', () => {
  let s = run([[{ type: 'away' }], [{ type: 'exit' }], [{ type: 'exit' }], [{ type: 'finish' }], [{ type: 'exit' }], [{ type: 'away' }]]);
  assert.deepEqual([s.away, s.exits], [1, 2]);
  s = startSession(paper, T);
  delete s.exits;
  assert.equal(run([[{ type: 'exit' }]], s).exits, 1);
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
  for (const bad of [null, '', '{', '{}', 'null', JSON.stringify({ ...s, paperId: 'x' }), JSON.stringify({ ...s, at: 99 }), JSON.stringify({ ...s, count: 20 }), JSON.stringify({ ...s, picks: null })]) assert.equal(readSession(bad, paper), null);
});

test('the clock shows hours, minutes and seconds', () => {
  assert.deepEqual([900, 9, 7325].map(timeText), ['00:15:00', '00:00:09', '02:02:05']);
});

const plain = { ...paper, questions: paper.questions.map((q) => ({ subject: q.subject, answer: 1 })) };
test('marks, subjects and the worth of answers marked for review', () => {
  const s = { ...startSession(plain, T), picks: { 0: 1, 1: 2, 13: 1, 14: 2, 7: null }, marked: { 1: true, 13: true, 14: true, 8: true }, finishedAt: T + 125_000 };
  const r = resultOf(plain, s);
  assert.deepEqual([r.right, r.wrong, r.skipped, r.marks, r.max, r.seconds], [2, 2, count - 4, 1.5, count, 125]);
  assert.deepEqual(r.direct, { right: 1, wrong: 0, marks: 1 });
  assert.deepEqual(r.marked, { right: 1, wrong: 2, marks: 0.5 });
  assert.equal(r.subjects.reduce((n, x) => n + x.count, 0), count);
  assert.equal(r.subjects[0].marks, 0.75);
  assert.deepEqual([0, 1, 7].map((i) => outcomeOf(plain, s, i)), ['right', 'wrong', 'skipped']);
});

test('the rank: equal marks share a place', () => {
  assert.deepEqual(rankOf(10, [12, 10, 8, 4]), { rank: 2, total: 5, betterThan: 50 });
  assert.equal(rankOf(0, [12, 10]).rank, 3);
  assert.equal(rankOf(5, []).rank, 1);
  assert.ok(sampleMarks(50).every((m) => m >= 0 && m <= 50));
});

test('signs for maths and chemistry', () => {
  assert.deepEqual(mathParts('H_{2}O'), ['H', { kind: 'sub', parts: ['2'] }, 'O']);
  assert.deepEqual(mathParts('{√{3}}/{2} a'), [{ kind: 'fraction', top: [{ kind: 'root', parts: ['3'] }], bottom: ['2'] }, ' a']);
  assert.deepEqual(mathParts('a {b} c_{'), ['a {b} c_{']);
  assert.deepEqual(mathParts('∫{0}{T}x'), [{ kind: 'limits', sign: '∫', low: ['0'], high: ['T'] }, 'x']);
  assert.deepEqual(mathParts('Σx lim{t→∞}'), ['Σx ', { kind: 'limits', sign: 'lim', low: ['t→∞'] }]);
  assert.deepEqual(mathParts('bar{x}'), [{ kind: 'bar', parts: ['x'] }]);
  assert.deepEqual(mathParts('√[3]{x}'), [{ kind: 'root', parts: ['x'], degree: '3' }]);
  assert.deepEqual(mathParts('|matrix{1,2;3,4}|='), [{ kind: 'matrix', bars: true, rows: [[['1'], ['2']], [['3'], ['4']]] }, '=']);
  assert.equal(paper.questions.length, 50);
});

test('several answers: add, take away, and all must be right', () => {
  const pick = (option) => [{ type: 'pick', option, many: true }];
  let s = run([pick(3), pick(0)]);
  assert.deepEqual(s.picks[0], [0, 3]);
  s = run([pick(3)], s);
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

test('advice about answers marked for review', () => {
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
