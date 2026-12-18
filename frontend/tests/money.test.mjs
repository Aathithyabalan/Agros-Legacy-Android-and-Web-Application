// Run with: npm test   (node --test, no browser needed)
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyOfferCode, discountOf, inr } from '../src/utils/money.js';
import { EXAM_PLANS } from '../src/components/planContent.js';

test('rupees are written the Indian way', () => {
  assert.equal(inr(4999), '₹4,999');
  assert.equal(inr(123456.4), '₹1,23,456');
});

test('the discount badge is worked out from the two prices', () => {
  assert.deepEqual(discountOf(1499, 1999), { percent: 25, saved: 500 });
});

test('no badge without a higher old price', () => {
  assert.equal(discountOf(1499, undefined), null);
  assert.equal(discountOf(1499, 1499), null);
  assert.equal(discountOf(1499, 999), null);
});

test('the offer code takes 20% off a test series only', () => {
  const series = applyOfferCode(1499, 'AGROS20', 'series');
  assert.equal(series.off, 300);
  assert.equal(series.total, 1199);
  assert.match(series.message, /You save ₹300/);
  const course = applyOfferCode(4999, 'AGROS20', 'course');
  assert.equal(course.total, 4999);
  assert.match(course.message, /only for test series/);
  assert.match(applyOfferCode(999, 'NOPE', 'series').message, /cannot find this code/);
  assert.equal(applyOfferCode(999, '', 'series').message, '');
});

test('every sample price has a higher old price', () => {
  for (const exam of EXAM_PLANS) for (const plan of ['series', 'course']) assert.ok(discountOf(exam[plan].price, exam[plan].oldPrice), `${exam.name} ${plan}`);
});
