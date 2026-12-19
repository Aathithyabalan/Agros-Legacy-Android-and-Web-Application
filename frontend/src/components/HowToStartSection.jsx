import React, { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';
import { inr } from '../utils/money';
import { checkoutLink } from '../utils/pageLink';
import { EXAM_PLANS, PLANS } from './planContent';
import './HowToStartSection.css';

// How to buy, in three steps. The exams and prices are those of the price cards further down.
const STEPS = [
  { title: 'Choose your exam', text: 'Pick the exam you are preparing for.' },
  { title: 'Choose your plan', text: 'Take the test series or the full course.' },
  { title: 'Pay and start', text: 'Pay online. Then your tests open.' },
];
const EXAMS = EXAM_PLANS.map((exam) => exam.name);
const NEXT_STEP_DELAY = 480; // long enough to see the choice before the next step opens

const KEYS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

const Choices = ({ options, picked, onPick }) => (
  <div className="al-how-hopts">
    {options.map((option) => <button key={option} type="button" aria-pressed={option === picked} onClick={() => onPick(option)}>{option}</button>)}
  </div>
);

// Three linked steps (al-how-*): choosing an answer on one opens the next
export default function HowToStartSection() {
  const [step, setStep] = useState(0);
  const [exam, setExam] = useState(null);
  const [plan, setPlan] = useState(null);
  const waitRef = useRef(0);
  const focusRef = useRef(null); // 'pane' or 'tab': what gets the focus once the step is open
  const tabRefs = useRef([]);
  const paneRefs = useRef([]);

  const go = (next, focus = null) => {
    clearTimeout(waitRef.current);
    focusRef.current = focus;
    setStep(next);
  };
  const goSoon = (next) => {
    clearTimeout(waitRef.current);
    waitRef.current = setTimeout(() => go(next, 'pane'), NEXT_STEP_DELAY);
  };

  useEffect(() => () => clearTimeout(waitRef.current), []);

  useEffect(() => {
    const target = focusRef.current;
    focusRef.current = null;
    if (target) (target === 'pane' ? paneRefs : tabRefs).current[step].focus({ preventScroll: true });
  }, [step]);

  const onKeyDown = (e, i) => {
    let next;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = STEPS.length - 1;
    else if (KEYS[e.key]) next = (i + KEYS[e.key] + STEPS.length) % STEPS.length;
    else return;
    e.preventDefault();
    go(next, 'tab');
  };

  // Until something is picked, the first exam and its test series are shown
  const index = Math.max(0, EXAMS.indexOf(exam));
  const chosen = EXAM_PLANS[index];
  const key = plan ?? 'series';
  const { noun } = PLANS[key];
  const offers = Object.keys(PLANS).map((id) => ({ id, label: `${PLANS[id].tab}: ${inr(chosen[id].price)}` }));

  const pane = (i) => ({
    className: `al-how-pane${i === step ? ' al-is-on' : ''}`,
    role: 'tabpanel',
    id: `al-how-pane-${i + 1}`,
    'aria-labelledby': `al-how-tab-${i + 1}`,
    tabIndex: -1,
    inert: i === step ? undefined : '',
    ref: (el) => { paneRefs.current[i] = el; },
  });

  return (
    <section id="al-how">
      <div className="al-section-head"><h2>How to start</h2></div>
      <div className="al-how">
        <div className="al-how-steps" role="tablist" aria-label="Steps" aria-orientation="vertical">
          {STEPS.map(({ title, text }, i) => (
            <button
              key={title}
              type="button"
              role="tab"
              id={`al-how-tab-${i + 1}`}
              className={i < step ? 'al-is-done' : undefined}
              aria-controls={`al-how-pane-${i + 1}`}
              aria-selected={i === step}
              tabIndex={i === step ? 0 : -1}
              ref={(el) => { tabRefs.current[i] = el; }}
              onClick={() => go(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <i aria-hidden="true"><span>{i + 1}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg></i>
              <b>{title}</b>
              <em>{text}</em>
            </button>
          ))}
        </div>
        <div className="al-how-stage">
          <div {...pane(0)}>
            <img className="al-how-cutout" src={assetUrl('images/officers.webp')} width="1130" height="1232" alt="Two young agriculture officers" loading="lazy" />
            <div className="al-how-sheet">
              <h3>Which exam are you writing?</h3>
              <Choices options={EXAMS} picked={exam} onPick={(name) => { setExam(name); goSoon(1); }} />
            </div>
          </div>
          <div {...pane(1)}>
            <img src={assetUrl('images/write.jpg')} width="1400" height="817" alt="Student writing a test at a desk" loading="lazy" />
            <div className="al-how-sheet">
              <div className="al-how-sheet-top"><span>{chosen.name}</span><span>{chosen.tests} full tests</span></div>
              <h3>What do you want to buy?</h3>
              <Choices options={offers.map((o) => o.label)} picked={offers.find((o) => o.id === plan)?.label} onPick={(label) => { setPlan(offers.find((o) => o.label === label).id); goSoon(2); }} />
            </div>
          </div>
          <div {...pane(2)}>
            <img className="al-how-img-study" src={assetUrl('images/study.jpg')} width="1400" height="728" alt="Student learning with a laptop and notebook" loading="lazy" />
            <div className="al-how-sheet">
              <h3>Ready to pay</h3>
              <div className="al-how-res al-tone-y"><span>You are buying</span><b>{chosen.name} {noun}</b></div>
              <div className="al-how-res al-tone-g"><span>Price</span><b>{inr(chosen[key].price)}</b></div>
              <p className="al-how-why">Pay by UPI, card, net banking or wallet. This is a demo for now, so no money is taken.</p>
              <div className="al-how-acts"><button type="button" className="al-btn" onClick={() => go(0, 'pane')}>Change</button><a className="al-btn" href={checkoutLink(index, key)}>Buy {noun}</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
