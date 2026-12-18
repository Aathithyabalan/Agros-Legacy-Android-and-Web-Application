import React, { useEffect, useRef } from 'react';
import QuestionMaterial, { Passage } from './QuestionMaterial';
import { isPicked } from '../utils/examSession';
import { assetUrl } from '../utils/assetUrl';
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
            {pictures ? <img src={assetUrl(option.picture)} alt={option.alt} /> : <span>{option}</span>}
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
      <span>{question.unit}</span>
    </div>
  </div>
);

// The open question with its answers and the four buttons of every government computer exam (al-ask-*)
export default function ExamQuestion({ paper, session, act, onEnd }) {
  const index = session.at;
  const count = paper.questions.length;
  const question = paper.questions[index];
  const pick = session.picks[index];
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

  // Answers are kept as soon as they are chosen. These two buttons set or remove the review mark and move on.
  const leave = (marked) => {
    act({ type: 'mark', on: marked });
    if (index === count - 1) onEnd();
    else act({ type: 'go', index: index + 1, count });
  };

  // A passage, table, list or picture stands beside the answers, so that both can be seen together
  const { passage, statements, match, table, picture } = question;
  const material = !passage && (statements || match || table || picture);
  const text = <p className="al-ask-text" id="al-ask-text">{question.text}</p>;

  return (
    <section className="al-ask" aria-label="Question">
      <header className="al-ask-head">
        <h1 ref={titleRef} tabIndex={-1}>Question {index + 1}</h1>
        <p>{KINDS[question.type] ?? 'Choose one answer'}</p>
        <p className="al-ask-marks"><span>+{paper.marks.right}</span><span>−{paper.marks.wrong}</span></p>
      </header>
      <div className={`al-ask-body${passage || material ? ' al-ask-split' : ''}`} ref={bodyRef}>
        <Passage passage={passage} />
        {material && <div className="al-ask-main">{text}<QuestionMaterial question={question} /></div>}
        <div className="al-ask-main">
          {!material && text}
          {question.type === 'number'
            ? <NumberAnswer key={index} question={question} pick={pick} act={act} onEnter={() => leave(false)} />
            : <Options key={index} question={question} pick={pick} act={act} />}
        </div>
      </div>
      <footer className="al-ask-bar">
        <button type="button" className="al-ask-mark" onClick={() => leave(true)}>Mark for Review &amp; Next</button>
        <button type="button" className="al-ask-clear" disabled={pick == null} onClick={() => act({ type: 'clear' })}>Clear Response</button>
        <button type="button" className="al-ask-prev" disabled={index === 0} onClick={() => act({ type: 'go', index: index - 1, count })}>Previous</button>
        <button type="button" className="al-ask-next" onClick={() => leave(false)}>Save &amp; Next</button>
      </footer>
    </section>
  );
}
