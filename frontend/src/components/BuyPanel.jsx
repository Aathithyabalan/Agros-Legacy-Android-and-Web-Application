import React, { useRef, useState } from 'react';
import { EXAM_PLANS } from './planContent';
import { applyOfferCode, inr } from '../utils/money';

// The payment window of one exam: an offer code, the price and the pay button. Payment is not connected yet.
// Its styles are in ContentViewer.css (al-view-*).
export default function BuyPanel({ index, plan }) {
  const { price } = EXAM_PLANS[index][plan];
  const [draft, setDraft] = useState('');
  const [code, setCode] = useState('');
  const [paid, setPaid] = useState(false);
  const inputRef = useRef(null);
  const { off, total, message } = applyOfferCode(price, code, plan);

  const submitCode = (e) => {
    e.preventDefault();
    const clean = draft.trim().toUpperCase();
    setDraft(clean);
    setCode(clean);
    setPaid(false);
    inputRef.current.focus();
  };

  return (
    <div className="al-view-buy">
      <form className="al-view-coupon" onSubmit={submitCode}>
        <label htmlFor="al-view-code">Offer code</label>
        <input id="al-view-code" autoComplete="off" maxLength={20} value={draft} onChange={(e) => setDraft(e.target.value)} ref={inputRef} />
        <button type="submit" className="al-btn">Use code</button>
        <p role="status">{message}</p>
      </form>
      <dl>
        <div><dt>Price</dt><dd>{inr(price)}</dd></div>
        {off > 0 && <div><dt>Offer</dt><dd>−{inr(off)}</dd></div>}
        <div><dt>You pay</dt><dd>{inr(total)}</dd></div>
      </dl>
      <button type="button" className="al-btn" onClick={() => setPaid(true)}>Pay {inr(total)}</button>
      <p role="status">{paid && 'This is a demo. Payment is not connected yet, so no money is taken.'}</p>
    </div>
  );
}
