import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { PRACTICE_QUESTIONS as QUESTIONS, PRACTICE_SECONDS } from './practiceQuestions';
import { clockText, marksText, scoreOf } from '../utils/practiceScore';

const LETTERS = 'ABCD';

// The sample test on the phone's first screen. Its styles are in HeroPhone.css (al-phone-*).
export default function PracticeTest() {
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState({});
  const [marks, setMarks] = useState({});
  const [left, setLeft] = useState(PRACTICE_SECONDS);
  const [finished, setFinished] = useState(false);
  const titleRef = useRef(null); // the question, or the result's title: it gets the focus when the student moves on
  const moved = useRef(false);
  const done = finished || left <= 0;

  useEffect(() => {
    if (done) return undefined;
    const timer = setInterval(() => { if (!document.hidden) setLeft((s) => s - 1); }, 1000);
    return () => clearInterval(timer);
  }, [done]);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    titleRef.current?.focus({ preventScroll: true });
  });

  const go = (index) => { moved.current = true; setAt(index); };
  const next = () => {
    if (at < QUESTIONS.length - 1) { go(at + 1); return; }
    moved.current = true;
    setFinished(true);
  };
  const again = () => {
    setPicks({});
    setMarks({});
    setLeft(PRACTICE_SECONDS);
    setFinished(false);
    go(0);
  };

  if (done) {
    const { right, wrong, skipped, marks: total } = scoreOf(QUESTIONS, picks);
    const note = (q, i) => {
      if (picks[i] === q.answer) return ' (you got it right)';
      return picks[i] == null ? ' (not answered)' : ` (you chose ${q.options[picks[i]]})`;
    };
    return (
      <>
        <div className="al-phone-title" tabIndex={-1} ref={titleRef}>Your result</div>
        <div className="al-phone-score">
          <b>{marksText(total)} <small>of {QUESTIONS.length}</small></b>
          <span>{right} right<br />{wrong} wrong<br />{skipped} not answered</span>
        </div>
        <button type="button" className="al-phone-again" onClick={again}><Icon name="arrow-counter-clockwise" />Try again</button>
        <div className="al-phone-space" />
        {QUESTIONS.map((q, i) => (
          <div key={q.text} className="al-phone-ans"><b>{i + 1}. {q.options[q.answer]}{note(q, i)}</b>{q.why}</div>
        ))}
      </>
    );
  }

  const question = QUESTIONS[at];
  const numberClass = (i) => {
    if (marks[i]) return 'al-is-mark';
    return picks[i] != null ? 'al-is-did' : undefined;
  };
  const numberNote = (i) => {
    if (marks[i]) return ', marked';
    return picks[i] != null ? ', answered' : '';
  };

  return (
    <>
      <div className="al-phone-title">
        Agriculture test
        <span className="al-clock" role="timer" aria-label="Time left"><Icon name="timer" /><span>{clockText(left)}</span></span>
      </div>
      <div className="al-phone-nums">
        {QUESTIONS.map((q, i) => (
          <button
            key={q.text}
            type="button"
            className={numberClass(i)}
            aria-current={i === at ? 'true' : undefined}
            aria-label={`Question ${i + 1}${numberNote(i)}`}
            onClick={() => go(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="al-phone-meta"><span>Question {at + 1} of {QUESTIONS.length}</span><span>Right +1, wrong −0.25</span></div>
      <h3 tabIndex={-1} ref={titleRef}>{question.text}</h3>
      <div className="al-phone-opts">
        {question.options.map((option, i) => (
          <button
            key={option}
            type="button"
            className="al-phone-opt"
            aria-pressed={picks[at] === i}
            onClick={() => setPicks({ ...picks, [at]: picks[at] === i ? null : i })}
          >
            <i>{LETTERS[i]}</i>{option}
          </button>
        ))}
      </div>
      <div className="al-phone-go">
        <button type="button" aria-label="Previous question" disabled={at === 0} onClick={() => go(at - 1)}><Icon name="caret-left" /></button>
        <button type="button" className="al-phone-mk" aria-pressed={!!marks[at]} onClick={() => setMarks({ ...marks, [at]: !marks[at] })}><Icon name="flag" />Mark</button>
        <button type="button" className="al-phone-nx" onClick={next}>{at === QUESTIONS.length - 1 ? 'Finish test' : 'Next'}</button>
      </div>
    </>
  );
}
