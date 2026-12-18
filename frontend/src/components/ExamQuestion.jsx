import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import MathText from './MathText';
import QuestionMaterial, { Passage } from './QuestionMaterial';
import { isPicked, nearestOpen } from '../utils/examSession';
import { assetUrl } from '../utils/assetUrl';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './ExamQuestion.css';

const LETTERS = 'ABCD';
const KINDS = { many: 'Choose all the right answers', number: 'Type a number' };

function Options({ question, pick, act }) {
  const many = question.type === 'many';
  const pictures = !!question.options[0].picture;
  return (
    <div className={`al-ask-list${pictures ? ' al-ask-pictures' : ''}`} role={many ? 'group' : 'radiogroup'} aria-labelledby="al-ask-text">
      {question.options.map((option, i) => {
        const chosen = isPicked(pick, i);
        return (
          <label key={option.picture ?? option} className={`al-ask-option${chosen ? ' al-ask-chosen' : ''}`}>
            <input type={many ? 'checkbox' : 'radio'} name="al-ask-option" checked={chosen} onChange={() => act({ type: 'pick', option: i, many })} />
            <b>{LETTERS[i]}</b>
            {pictures ? <img src={assetUrl(option.picture)} alt={option.alt} /> : <span><MathText>{option}</MathText></span>}
          </label>
        );
      })}
    </div>
  );
}

const NumberAnswer = ({ question, pick, act, onEnter }) => (
  <div className="al-ask-number">
    <label htmlFor="al-ask-input">Your answer</label>
    <div>
      <input id="al-ask-input" inputMode="decimal" autoComplete="off" value={pick ?? ''} onChange={(e) => act({ type: 'type', text: e.target.value })} onKeyDown={(e) => { if (e.key === 'Enter') onEnter(); }} />
      <span><MathText>{question.unit ?? ''}</MathText></span>
    </div>
  </div>
);

// Drawn here and not taken from the sprite, so that it is always there. It is filled when the question is marked
const Bookmark = () => <svg className="al-ask-sign" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3.5H18.5V20.5L12 16L5.5 20.5Z" /></svg>;

// The open question in one card (children, the section tabs, on top of it) and the buttons in another:
// the open question with its answers and the four buttons of every government computer exam (al-ask-*)
//   onFinishSection  null on a phone, where this button is in the header
export default function ExamQuestion({ paper, session, act, onEnd, onMark, onFinishSection, navigator, textSize, children }) {
  const index = session.at;
  const before = nearestOpen(session, -1);
  const after = nearestOpen(session, 1);
  const question = paper.questions[index];
  const pick = session.picks[index];
  const marked = !!session.marked[index];
  const both = marked && pick != null ? ' al-ask-both' : ''; // yellow, as in the navigator
  const phone = useMediaQuery('(max-width: 720px)'); // short names, so that all buttons fit in one row
  const tablet = useMediaQuery('(min-width: 721px) and (max-width: 960px)');
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  const shown = useRef(index);

  // A new question is read out and starts from its top
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    titleRef.current.focus({ preventScroll: true });
    bodyRef.current.scrollTop = 0;
  }, [index]);

  // Answers are kept as soon as they are chosen, so Save & Next only moves on
  const next = () => {
    if (after < 0) onEnd();
    else act({ type: 'go', index: after });
  };
  // The student stays on the question
  const toggleMark = () => {
    act({ type: 'mark', on: !marked });
    if (!marked) onMark(index);
  };

  // At the top of the question; on a tablet in the footer, with the other buttons
  const clear = <button type="button" className="al-ask-clear" aria-label="Clear response" disabled={pick == null} onClick={() => act({ type: 'clear' })}>{phone ? 'Clear' : 'Clear Response'}</button>;

  return (
    <section className="al-ask" aria-label="Question">
      <div className="al-ask-card">
        <div className="al-ask-tabs">
          {children}
          {onFinishSection && <button type="button" className="al-ask-section" aria-label="Finish section" onClick={onFinishSection}>Finish section</button>}
        </div>
        <header className="al-ask-head">
          <h1 ref={titleRef} tabIndex={-1}>Question {index + 1}</h1>
          <p>{KINDS[question.type] ?? 'Choose one answer'}</p>
          {marked && <p className={`al-ask-flag${both}`}>{both ? 'Answered, marked' : 'Marked'}</p>}
          <div className="al-ask-tools">
            {textSize}
            {!tablet && clear}
            <p className="al-ask-marks"><span>+{paper.marks.right}</span><span>−{paper.marks.wrong}</span></p>
          </div>
        </header>
        <div className="al-ask-body" ref={bodyRef}>
          {/* Always one column, from top to bottom: passage, question, table or picture, answers */}
          <div className="al-ask-main">
            <Passage passage={question.passage} />
            <p className="al-ask-text" id="al-ask-text"><MathText>{question.text}</MathText></p>
            <QuestionMaterial question={question} />
            {question.type === 'number'
              ? <NumberAnswer key={index} question={question} pick={pick} act={act} onEnter={next} />
              : <Options key={index} question={question} pick={pick} act={act} />}
          </div>
        </div>
      </div>
      <footer className="al-ask-bar">
        <button type="button" className="al-ask-prev" disabled={before < 0} onClick={() => act({ type: 'go', index: before })} aria-label="Previous question"><Icon name="caret-left" />{phone ? 'Prev' : 'Previous'}</button>
        <button type="button" className={`al-ask-mark${marked ? ' al-ask-marked' : ''}${both}`} aria-label={marked ? 'Marked for review. Remove review mark' : 'Mark for review'} onClick={toggleMark}><Bookmark />{marked ? (phone ? 'Marked' : tablet ? 'Remove mark' : 'Remove review mark') : (phone ? 'Mark' : 'Mark for Review')}</button>
        {navigator}
        {tablet && clear}
        <button type="button" className="al-ask-next" onClick={next}>Save &amp; Next<Icon name="caret-right" /></button>
      </footer>
    </section>
  );
}
