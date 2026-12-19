import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
import { clockText } from '../utils/practiceScore';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './HowToStartSection.css';

const STEPS = [
  { title: 'Choose your exam', text: 'Check the syllabus, number of questions and marks. Then join.' },
  { title: 'Write the test', text: 'The test has a timer, just like the real exam.' },
  { title: 'Check your answers', text: 'See what you got wrong and read why.' },
];
const EXAMS = ['TNPSC AO', 'ICAR JRF', 'IBPS AFO', 'NABARD'];
const CROPS = ['Wheat', 'Rice', 'Mustard', 'Gram'];
const RIGHT = 'Rice';
const SECONDS = 600;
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
  const [crop, setCrop] = useState(null);
  const [left, setLeft] = useState(SECONDS);
  const waitRef = useRef(0);
  const focusRef = useRef(null); // 'pane' or 'tab': what gets the focus once the step is open
  const tabRefs = useRef([]);
  const paneRefs = useRef([]);

  const go = (next, focus = null) => {
    clearTimeout(waitRef.current);
    focusRef.current = focus;
    if (next === 1) setLeft(SECONDS);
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

  useEffect(() => {
    if (step !== 1) return undefined;
    const timer = setInterval(() => { if (!document.hidden) setLeft((s) => Math.max(0, s - 1)); }, 1000);
    return () => clearInterval(timer);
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

  const right = crop === RIGHT;
  let resultTitle = 'Here is the answer';
  if (crop) resultTitle = right ? 'Well done, that is right' : 'Not this time. See why';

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
              <div className="al-how-sheet-top"><span>{exam ?? 'Sample question'}</span><span className="al-clock"><Icon name="timer" /><span>{clockText(left)}</span></span></div>
              <h3>Which crop is sown in the Kharif season?</h3>
              <Choices options={CROPS} picked={crop} onPick={(name) => { setCrop(name); goSoon(2); }} />
            </div>
          </div>
          <div {...pane(2)}>
            <img className="al-how-img-study" src={assetUrl('images/study.jpg')} width="1400" height="728" alt="Student learning with a laptop and notebook" loading="lazy" />
            <div className="al-how-sheet">
              <h3>{resultTitle}</h3>
              <div className={`al-how-res al-tone-${right ? 'g' : 'y'}`}><span>Your answer</span><b>{crop ?? 'Not answered'}</b></div>
              <div className="al-how-res al-tone-g"><span>Correct answer</span><b>{RIGHT}</b></div>
              <p className="al-how-why">Rice is sown around June, when the monsoon starts. Wheat, mustard and gram are winter crops.</p>
              <div className="al-how-acts"><button type="button" className="al-btn" onClick={() => { setCrop(null); go(1, 'pane'); }}>Try again</button><a className="al-btn" href={examLink(SAMPLE_EXAM_ID)}>Take a sample exam</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
