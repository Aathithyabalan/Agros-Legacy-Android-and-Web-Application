import React, { useEffect, useState } from 'react';
import PageTop from './PageTop';
import { EXAM_PLANS, PLANS } from './planContent';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import { inr } from '../utils/money';
import { loadOrder, makeOrder } from '../utils/order';
import { rankingLink } from '../utils/pageLink';
import { assetUrl } from '../utils/assetUrl';
import Bloom, { Flower } from './Bloom';
import './SuccessPage.css';

const NEXT = [
  { tone: 'sun', title: 'Write your first test', text: 'Start with one full test to know where you stand.' },
  { tone: 'blue', title: 'Read every answer', text: 'Each answer is explained. Note your weak subjects.' },
  { tone: 'green', title: 'Check your rank', text: 'See how you stand among other students.' },
];

// Shown once before the order: a seed falls, sprouts and flowers while the order is made ready
const Intro = ({ onSkip }) => (
  <button type="button" className="al-paid-intro" onClick={onSkip}>
    <Bloom />
    <span role="status">Getting your order ready…</span>
    <i aria-hidden="true" />
    <small>Tap to skip</small>
  </button>
);

const Confetti = () => (
  <div className="al-paid-confetti" aria-hidden="true">
    {Array.from({ length: 70 }, (_, i) => <i key={i} className={`al-pct-${(i * 37) % 100}`} />)}
  </div>
);

const stillPlease = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The page after checkout (al-paid-*). It shows the order kept on this device; no money is taken yet, and it says so.
// /?page=success&demo=1 shows the page with a made-up order, without going through the checkout
const demoOrder = () => (new URLSearchParams(window.location.search).get('demo') === '1'
  ? makeOrder({ exam: 0, plan: 'series', price: EXAM_PLANS[0].series.price, code: '', contact: { name: 'Student', email: 'student@example.com', mobile: '9000000000', state: 'Tamil Nadu' }, now: Date.now() })
  : null);

export default function SuccessPage() {
  const [order] = useState(() => demoOrder() ?? loadOrder());
  const exam = order && EXAM_PLANS[order.exam];
  const plan = order && PLANS[order.plan];
  const [waiting, setWaiting] = useState(() => !stillPlease());

  useEffect(() => {
    const timer = setTimeout(() => setWaiting(false), 4200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { document.title = 'Order | Agros Legacy'; }, []);

  if (!exam || !plan) {
    return (
      <div className="al-paid">
        <PageTop><a href={assetUrl('')}>← Home</a></PageTop>
        <main className="al-paid-none">
          <h1>No order to show</h1>
          <p>Choose a test series or a course first.</p>
          <a className="al-btn al-paid-main" href={`${assetUrl('')}#al-series`}>See plans</a>
        </main>
      </div>
    );
  }

  if (waiting) return <Intro onSkip={() => setWaiting(false)} />;

  return (
    <div className="al-paid">
      <Confetti />
      <PageTop><a href={assetUrl('')}>← Home</a></PageTop>
      <main>
        <div className="al-paid-top">
          <div className="al-paid-hero">
            <svg viewBox="14 0 92 92" aria-hidden="true"><Flower /></svg>
            <h1>You are in, {order.name.trim().split(' ')[0]}!</h1>
            <p>This is how your {exam.name} {plan.noun} order will look.</p>
            <b>Demo order: no money was taken.</b>
            <div className="al-paid-acts">
              <a className="al-btn al-paid-main" href={examLink(SAMPLE_EXAM_ID)}>Start a test</a>
              <a className="al-btn al-paid-other" href={rankingLink()}>See the ranking</a>
            </div>
          </div>

          <section className="al-paid-slip" aria-label="Receipt">
            <header><span>{exam.name} {plan.title}</span><b>{plan.months} months</b></header>
            <dl>
              <div><dt>Order number</dt><dd>{order.id}</dd></div>
              <div><dt>Date</dt><dd>{new Date(order.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
              <div><dt>Email</dt><dd>{order.email}</dd></div>
              <div><dt>Mobile</dt><dd>+91 {order.mobile}</dd></div>
              <div><dt>Payment</dt><dd>Razorpay (not connected yet)</dd></div>
            </dl>
            <p><span>Total</span><b>{inr(order.total)}</b></p>
          </section>
        </div>

        <h2>What to do next</h2>
        <ol className="al-paid-next">
          {NEXT.map(({ tone, title, text }) => <li key={title} className={`al-tone-${tone}`}><b>{title}</b>{text}</li>)}
        </ol>
      </main>
    </div>
  );
}
