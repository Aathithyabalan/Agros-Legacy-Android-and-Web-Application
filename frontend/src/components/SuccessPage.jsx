import React, { useEffect, useState } from 'react';
import PageTop from './PageTop';
import { EXAM_PLANS, PLANS } from './planContent';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import { inr } from '../utils/money';
import { loadOrder, makeOrder } from '../utils/order';
import { rankingLink } from '../utils/pageLink';
import { assetUrl } from '../utils/assetUrl';
import './SuccessPage.css';

const NEXT = [
  { tone: 'sun', title: 'Write your first test', text: 'Start with one full test to know where you stand.' },
  { tone: 'blue', title: 'Read every answer', text: 'Each answer is explained. Note your weak subjects.' },
  { tone: 'green', title: 'Check your rank', text: 'See how you stand among other students.' },
];

// Where each seed of the flower head sits: a spiral, as on a real sunflower
const SEEDS = Array.from({ length: 34 }, (_, i) => {
  const far = 2.9 * Math.sqrt(i + 0.5);
  const turn = i * 2.39996;
  return [60 + far * Math.cos(turn), 46 + far * Math.sin(turn)];
});

// A sunflower: two rings of petals round a head full of seeds
const Flower = () => (
  <g className="al-paid-flower">
    {[0, 1].map((ring) => (
      <g key={ring} className={ring ? 'al-paid-front' : 'al-paid-back'}>
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / 14 + ring * 13} 60 46)`}>
            <path className="al-paid-petal" d={ring ? 'M60 36c-8-7-7-19 0-25 7 6 8 18 0 25Z' : 'M60 36c-9-9-8-24 0-32 8 8 9 23 0 32Z'} />
          </g>
        ))}
      </g>
    ))}
    <circle className="al-paid-head" cx="60" cy="46" r="20" />
    {SEEDS.map(([x, y], i) => <circle key={i} className="al-paid-seed" cx={x} cy={y} r="1.6" />)}
  </g>
);

// Shown once before the order: a seed falls, sprouts and flowers while the order is made ready
const Intro = ({ onSkip }) => (
  <button type="button" className="al-paid-intro" onClick={onSkip}>
    <svg viewBox="-20 -16 160 176" aria-hidden="true">
      <circle className="al-paid-glow" cx="60" cy="46" r="58" />
      <g className="al-paid-plant">
        <path className="al-paid-stem" d="M60 140C52 116 70 90 60 50" pathLength="100" />
        <path className="al-paid-leaf" d="M60 112c-20 6-36-2-42-18 20-6 36 0 42 18Z" />
        <path className="al-paid-leaf" d="M62 92c18 4 34-5 38-22-19-4-33 4-38 22Z" />
        <Flower />
      </g>
      <ellipse className="al-paid-drop" cx="60" cy="140" rx="5" ry="7" />
      <path className="al-paid-soil" d="M16 150c6-16 82-16 88 0Z" />
      {[[10, 30], [108, 18], [116, 66], [4, 74], [96, -4], [22, -2]].map(([x, y]) => <path key={x} className="al-paid-spark" d={`M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8Z`} />)}
    </svg>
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
