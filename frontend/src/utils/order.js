// An order for a test series or a course. Razorpay will take the payment; it is not connected yet: the order is only kept on this device, for this tab.
// No browser code in readOrderRequest and makeOrder, so tests/order.test.mjs can check them.
import { applyOfferCode } from './money.js';

// What the checkout address asks for, or null when it names nothing we sell
export function readOrderRequest(search, count) {
  const query = new URLSearchParams(search);
  const exam = Number(query.get('item') ?? NaN);
  const plan = query.get('plan');
  return Number.isInteger(exam) && exam >= 0 && exam < count && (plan === 'series' || plan === 'course') ? { exam, plan } : null;
}

export function makeOrder({ exam, plan, price, code, contact, now }) {
  const { off, total } = applyOfferCode(price, code, plan);
  return { id: `AL-${now.toString(36).toUpperCase().slice(-7)}`, exam, plan, price, off, total, ...contact, at: now };
}

const KEY = 'al-order';
export const saveOrder = (order) => {
  try { sessionStorage.setItem(KEY, JSON.stringify(order)); } catch { /* the success page then says it has no order */ }
};
export const loadOrder = () => {
  try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; }
};
