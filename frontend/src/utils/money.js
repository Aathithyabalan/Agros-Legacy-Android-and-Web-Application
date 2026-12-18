// Rupee amounts and discounts. No browser code here, so tests/money.test.mjs can check it.

export const inr = (amount) => `₹${Math.round(amount).toLocaleString('en-IN')}`;

// The discount badge on a price card: null when the old price is missing or not higher than the price today
export function discountOf(price, oldPrice) {
  if (!(oldPrice > price)) return null;
  return { percent: Math.round((1 - price / oldPrice) * 100), saved: oldPrice - price };
}

export const OFFER_CODE = 'AGROS20';
const OFFER_RATE = 0.2;

// What an offer code does to a price. The code works only for test series, not for full courses.
export function applyOfferCode(price, code, plan) {
  const valid = code === OFFER_CODE && plan === 'series';
  const off = valid ? Math.round(price * OFFER_RATE) : 0;
  let message = '';
  if (valid) message = `Code added. You save ${inr(off)}.`;
  else if (code === OFFER_CODE) message = 'This code works only for test series.';
  else if (code) message = 'We cannot find this code. Check the spelling and try again.';
  return { off, total: price - off, message };
}
