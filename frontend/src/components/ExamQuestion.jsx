import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import QuestionMaterial, { Passage } from './QuestionMaterial';
import { isPicked } from '../utils/examSession';
import { assetUrl } from '../utils/assetUrl';
import './ExamQuestion.css';

const LETTERS = 'ABCD';
const HINTS = { many: 'Choose all the right answers', number: 'Type a number' };

function Options({ question, pick, ruledOut, act }) {
  const many = question.type === 'many';
  const pictures = !!question.options[0].picture;
  return (
    <ol className={`al-ask-list${pictures ? ' al-ask-pictures' : ''}${many ? ' al-ask-many' : ''}`}>
      {question.options.map((option, i) => {
        const out = ruledOut.includes(i);
        return (
          <li key={option.picture ?? option} className={out ? 'al-ask-out' : undefined}>
            <button type="button" className="al-ask-option" aria-pressed={isPicked(pick, i)} onClick={() => act({ type: 'pick', option: i, many })}>
              <i>{LETTERS[i]}</i>{pictures ? <img src={assetUrl(option.picture)} alt={option.alt} /> : <span>{option}</span>}<Icon name="check-circle" />
            </button>
            <button type="button" className="al-ask-rule" aria-label={`${out ? 'Put back' : 'Rule out'} ${LETTERS[i]}`} title={out ? 'Put back' : 'Rule out'} onClick={() => act({ type: 'ruleOut', option: i })}>
              <Icon name={out ? 'arrow-counter-clockwise' : 'x'} />
            </button>
          </li>
        );
      })}
    </ol>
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

// The open question (al-ask-*): the question on its subject's colour, and the answers as an open list beside it
export default function ExamQuestion({ paper, session, act, onFinish }) {
  const index = session.at;
  const count = paper.questions.length;
  const question = paper.questions[index];
  const subject = paper.subjects.find((s) => s.id === question.subject);
  const ruledOut = session.ruledOut[index] ?? [];
  const last = index === count - 1;
  const titleRef = useRef(null);
  const shown = useRef(index);

  // A new question is read out and starts from its top
  useEffect(() => {
    if (shown.current === index) return;
    shown.current = index;
    titleRef.current.focus({ preventScroll: true });
    for (const part of ['.al-ask', '.al-ask-panel']) titleRef.current.closest(part).scrollTop = 0;
  }, [index]);

  const go = (next) => act({ type: 'go', index: next, count });
  const forward = last ? onFinish : () => go(index + 1);
  const { passage, statements, match, table, picture, type } = question;
  const full = passage || statements || match || table || picture;

  return (
    <div className="al-ask">
      <div className={`al-ask-panel al-tone-${subject.tone}`}>
        <p className="al-ask-place"><b>{index + 1}</b> of {count}<span>{subject.name}</span></p>
        <div className={`al-ask-body${full ? ' al-ask-full' : ''}`}>
          <Passage passage={passage} />
          <h1 ref={titleRef} tabIndex={-1}>{question.text}</h1>
          {HINTS[type] && <p className="al-ask-hint">{HINTS[type]}</p>}
          <QuestionMaterial question={question} />
        </div>
      </div>
      <div className="al-ask-side">
        {question.type === 'number'
          ? <NumberAnswer key={index} question={question} pick={session.picks[index]} act={act} onEnter={forward} />
          : <Options key={index} question={question} pick={session.picks[index]} ruledOut={ruledOut} act={act} />}
        <div className="al-ask-bar">
          <button type="button" className="al-ask-unsure" aria-pressed={!!session.unsure[index]} onClick={() => act({ type: 'unsure' })}><Icon name="flag" />Not sure</button>
          <button type="button" className="al-ask-prev" aria-label="Previous question" disabled={index === 0} onClick={() => go(index - 1)}><Icon name="caret-left" /></button>
          <button type="button" className="al-ask-next" onClick={forward}>{last ? 'Check and finish' : 'Next'}<Icon name="arrow-right" /></button>
        </div>
      </div>
    </div>
  );
}
