import React, { useEffect, useState } from 'react';
import AuthField from './AuthField';
import GoogleSign from './GoogleSign';
import Icon from './Icon';
import LandingPage from './LandingPage';
import PageTop from './PageTop';
import { EXAM_PLANS, PLANS } from './planContent';
import { CHECKS, errorsOf } from '../utils/authForm';
import { OFFER_CODE, applyOfferCode, discountOf, inr } from '../utils/money';
import { makeOrder, readOrderRequest, saveOrder } from '../utils/order';
import { checkoutLink, successLink } from '../utils/pageLink';
import { assetUrl } from '../utils/assetUrl';
import './CheckoutPage.css';

const CONTACT = ['name', 'state', 'email', 'mobile'];

// The student's ID card on its lanyard: written as the form is filled, and stamped when every detail is right
const IdCard = ({ exam, plan, total, contact, ready }) => {
  const { months, noun } = PLANS[plan];
  const name = contact.name.trim();
  const initials = name.split(/\s+/).slice(0, 2).map((word) => word.charAt(0)).join('').toUpperCase();
  return (
    <div className="al-pay-id">
      <i className="al-pay-clip" aria-hidden="true" />
      <div className="al-pay-crest">
        <svg viewBox="0 0 320 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle className="al-pay-sun" cx="258" cy="62" r="30" />
          <path className="al-pay-hill" d="M0 78Q80 44 170 74T320 66V100H0Z" />
          <path className="al-pay-furrow" d="M0 90Q90 66 180 88T320 82M0 100Q100 80 190 100" />
        </svg>
        <p>AGROS LEGACY</p>
        <h1>{exam.name}</h1>
        <p>{exam.detail}</p>
      </div>
      <span className="al-pay-face" aria-hidden="true">{initials || '🌱'}</span>
      <p className="al-pay-who">{name || 'Your name'}</p>
      <p className="al-pay-what">{noun} · {contact.state || 'your state'}</p>
      <ul className="al-pay-figures" key={plan}>
        <li><b>{exam.tests}</b>full tests</li>
        <li><b>{months}</b>months</li>
        <li><b>{inr(Math.ceil(total / (months * 30)))}</b>a day</li>
      </ul>
      <dl className="al-pay-reach">
        <div><dt>Email</dt><dd>{contact.email.trim() || '—'}</dd></div>
        <div><dt>WhatsApp</dt><dd>{contact.mobile ? `+91 ${contact.mobile}` : '—'}</dd></div>
      </dl>
      <i className="al-pay-bars" aria-hidden="true" />
      {ready && <span className="al-pay-stamp" role="status">Ready</span>}
    </div>
  );
};

function Checkout({ exam: index, plan: asked }) {
  const exam = EXAM_PLANS[index];
  const [plan, setPlan] = useState(asked);
  const { features, noun } = PLANS[plan];
  const { price, oldPrice } = exam[plan];
  const [contact, setContact] = useState({ name: '', mobile: '', email: '', state: '' });
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);
  const [google, setGoogle] = useState(false);
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [unticked, setUnticked] = useState(false);
  const [draft, setDraft] = useState('');
  const [code, setCode] = useState('');
  const { off, total, message } = applyOfferCode(price, code, plan);
  const discount = discountOf(price, oldPrice);
  const saved = (discount?.saved ?? 0) + off;
  const right = (name) => !CHECKS[name](contact[name]);
  const ready = sent && !CHECKS.code(otp) && CONTACT.every(right);

  useEffect(() => { document.title = 'Checkout | Agros Legacy'; }, []);

  const choose = (key) => {
    setPlan(key);
    window.history.replaceState(null, '', checkoutLink(index, key)); // a reload keeps the choice
  };
  const field = (name) => <AuthField key={name} name={name} value={contact[name]} error={errors[name]} onChange={change} onBlur={blur} />;
  const change = (name, value) => {
    setContact((all) => ({ ...all, [name]: value }));
    setErrors((all) => ({ ...all, [name]: undefined }));
    if (name === 'mobile') { // a changed number needs a new code
      setSent(false);
      setOtp('');
    }
  };
  // No server yet: no message is sent, and any 6 digits are taken
  const send = () => {
    const found = errorsOf(contact, ['mobile']);
    setErrors((all) => ({ ...all, mobile: found.mobile, code: undefined }));
    if (found.mobile) document.getElementById('al-inp-mobile').focus();
    else setSent(true);
  };
  const typeCode = (name, value) => {
    setOtp(value);
    setErrors((all) => ({ ...all, code: undefined }));
  };
  const blur = (name) => {
    if (contact[name]) setErrors((all) => ({ ...all, ...errorsOf(contact, [name]) }));
  };
  const pay = (e) => {
    e.preventDefault();
    const found = errorsOf(contact, CONTACT);
    setErrors(found);
    const first = CONTACT.find((n) => found[n]);
    if (first) {
      document.getElementById(`al-inp-${first}`).focus();
      return;
    }
    if (!sent) {
      setErrors({ mobile: 'Press Send code to check this number.' });
      document.getElementById('al-pay-send').focus();
      return;
    }
    if (CHECKS.code(otp)) {
      setErrors({ code: CHECKS.code(otp) });
      document.getElementById('al-inp-code').focus();
      return;
    }
    if (!agreed) {
      setUnticked(true);
      document.getElementById('al-pay-agree').focus();
      return;
    }
    saveOrder(makeOrder({ exam: index, plan, price, code, contact, now: Date.now() }));
    window.location.assign(successLink());
  };
  const applyCode = (text) => {
    const clean = text.trim().toUpperCase();
    setDraft(clean);
    setCode(clean);
  };
  const applyOnEnter = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // Enter here applies the code; it must not pay
    applyCode(draft);
  };

  return (
    <div className="al-pay">
      <PageTop><a href={`${assetUrl('')}#al-series`}>← Back to plans</a></PageTop>
      <main className="al-pay-card">
        <section className={`al-pay-packet al-tone-${exam.tone}`} aria-label="Your order">
          <i className="al-pay-strap" aria-hidden="true" />
          <IdCard exam={exam} plan={plan} total={total} contact={contact} ready={ready} />
          <div className="al-pay-under">
            <div className="al-pay-plans" role="group" aria-label="Plan">
              {Object.entries(PLANS).map(([key, { tab }]) => <button key={key} type="button" aria-pressed={key === plan} onClick={() => choose(key)}>{tab}</button>)}
            </div>
            <p>{features.join(' · ')}</p>
          </div>
        </section>

        <form className="al-pay-form" onSubmit={pay} noValidate>
          <div className="al-pay-details">
          <h2>Almost there</h2>
          <p>Your receipt and login go to these.</p>
          <button type="button" className="al-pay-google" onClick={() => setGoogle(true)}><GoogleSign />Continue with Google</button>
          <p className={google ? 'al-pay-or al-is-told' : 'al-pay-or'} role="status">{google ? 'Google is not connected yet. Fill your details below.' : 'or fill your details'}</p>
          <div className="al-pay-fields">{CONTACT.map(field)}</div>
            <button type="button" id="al-pay-send" className="al-pay-send" onClick={send}>
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" />
                <path d="M8.8 8.2c.3-.3.8-.3 1 .1l.9 1.9-.8 1c.8 1.6 1.8 2.6 3.4 3.3l.9-.9 1.9.9c.2.9-.6 1.9-1.6 2-3 .2-7-3.6-6.6-6.7.1-.700.500-1.200.9-1.600z" />
              </svg>
            </span>
            <span><b>{sent ? 'Code sent. Send again' : 'Send code on WhatsApp'}</b><small>{sent ? 'Demo: type any 6 digits' : contact.mobile.length === 10 ? `To +91 ${contact.mobile}` : 'A 6 digit code to your number'}</small></span>
            <i aria-hidden="true">→</i>
          </button>
          {sent && (
            <AuthField name="code" value={otp} error={errors.code} onChange={typeCode} onBlur={() => {}} />
          )}
          <label className="al-pay-agree">
            <input id="al-pay-agree" type="checkbox" className="al-check" checked={agreed} aria-invalid={unticked} onChange={() => { setAgreed(!agreed); setUnticked(false); }} />
            I agree to get my receipt and class updates on WhatsApp and email.
          </label>
          {unticked && <p className="al-pay-untick" role="alert">Tick the box to continue.</p>}
          </div>
          <div className="al-pay-sum">
          <div className="al-pay-code">
            <label htmlFor="al-pay-code">Offer code</label>
            <div>
              <input id="al-pay-code" autoComplete="off" maxLength={20} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={applyOnEnter} />
              <button type="button" onClick={() => applyCode(draft)}>Apply</button>
            </div>
            {plan === 'series' && !off && <button type="button" className="al-pay-hint" onClick={() => applyCode(OFFER_CODE)}>Use <b>{OFFER_CODE}</b> and get 20% more off</button>}
            <p role="status">{message}</p>
          </div>
          <div className="al-pay-stub">
            <dl>
              <div><dt>Price</dt><dd>{inr(discount ? oldPrice : price)}</dd></div>
              {discount && <div><dt>Discount ({discount.percent}%)</dt><dd>−{inr(discount.saved)}</dd></div>}
              {off > 0 && <div><dt>Code {code}</dt><dd>−{inr(off)}</dd></div>}
            </dl>
            <p className="al-pay-total"><span>You pay</span>{saved > 0 && <em className="al-pay-saved">You save {inr(saved)}</em>}<b key={total}>{inr(total)}</b></p>
          </div>
          <div className="al-pay-bar"><button type="submit" className={ready ? 'al-btn al-pay-go al-is-ready' : 'al-btn al-pay-go'} aria-label={`Pay ${inr(total)} for ${exam.name} ${noun}`}>Pay {inr(total)} →</button></div>
          <p className="al-pay-safe"><Icon name="check-circle" />UPI, cards and net banking through Razorpay</p>
          <p className="al-pay-demo">Demo: Razorpay is not connected yet, so no money is taken.</p>
          </div>
        </form>
      </main>
    </div>
  );
}

// The checkout page (al-pay-*). An address that names nothing we sell shows the home page.
export default function CheckoutPage() {
  const request = readOrderRequest(window.location.search, EXAM_PLANS.length);
  return request ? <Checkout {...request} /> : <LandingPage />;
}
