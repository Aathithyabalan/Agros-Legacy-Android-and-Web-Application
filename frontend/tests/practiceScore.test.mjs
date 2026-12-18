import test from 'node:test';
import assert from 'node:assert/strict';
import { clockText, marksText, scoreOf } from '../src/utils/practiceScore.js';
import { PRACTICE_QUESTIONS } from '../src/components/practiceQuestions.js';

const right = Object.fromEntries(PRACTICE_QUESTIONS.map((q, i) => [i, q.answer]));

test('all right, nothing answered, and a mix', () => {
  assert.deepEqual(scoreOf(PRACTICE_QUESTIONS, right), { right: 5, wrong: 0, skipped: 0, marks: 5 });
  assert.deepEqual(scoreOf(PRACTICE_QUESTIONS, {}), { right: 0, wrong: 0, skipped: 5, marks: 0 });
  assert.deepEqual(scoreOf(PRACTICE_QUESTIONS, { 0: 1, 1: 0, 2: null }), { right: 1, wrong: 1, skipped: 3, marks: 0.75 });
});

test('a score below zero uses the real minus sign', () => {
  assert.equal(marksText(-0.25), '−0.25');
  assert.equal(marksText(3), '3');
});

test('the clock has two digits each', () => {
  assert.equal(clockText(600), '10:00');
  assert.equal(clockText(9), '00:09');
});
