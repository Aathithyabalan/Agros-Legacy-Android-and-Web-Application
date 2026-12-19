import test from 'node:test';
import assert from 'node:assert/strict';
import { makeOrder, readOrderRequest } from '../src/utils/order.js';
import { overallBoard, spreadOf, testBoard } from '../src/utils/leaderboard.js';

test('a checkout address must name something we sell', () => {
  assert.deepEqual(readOrderRequest('?page=checkout&item=1&plan=course', 4), { exam: 1, plan: 'course' });
  for (const bad of ['', '?plan=series', '?item=4&plan=series', '?item=-1&plan=series', '?item=1&plan=gold']) assert.equal(readOrderRequest(bad, 4), null, bad);
});

test('an order takes the offer code off a test series only', () => {
  const order = (plan) => makeOrder({ exam: 0, plan, price: 1000, code: 'AGROS20', contact: { name: 'A' }, now: 1_800_000_000_000 });
  assert.equal(order('series').total, 800);
  assert.equal(order('course').total, 1000);
  assert.match(order('series').id, /^AL-[0-9A-Z]{7}$/);
});

test('the boards are ranked, and you are placed among the others', () => {
  const board = testBoard(40, { marks: 40 });
  assert.equal(board.length, 200);
  assert.equal(board.find((r) => r.you).rank, 1);
  const all = overallBoard('month', -1);
  assert.deepEqual(all, overallBoard('month', -1));
  assert.ok(all.every((r, i) => i === 0 || all[i - 1].points >= r.points));
  assert.equal(spreadOf(board, 40).reduce((a, b) => a + b), 200);
});

test('screenshots and right clicks are counted', async () => {
  const { examReducer, startSession } = await import('../src/utils/examSession.js');
  const paper = { id: 'p', minutes: 10, subjects: [{ id: 's' }], questions: [{ subject: 's' }] };
  let session = startSession(paper, 0);
  for (const type of ['shot', 'rightclick', 'rightclick']) session = examReducer(session, { type }, 1000);
  assert.deepEqual([session.shots, session.clicks], [1, 2]);
});
