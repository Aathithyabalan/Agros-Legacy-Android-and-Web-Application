import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import MathText from './MathText';
import SectionMenu from './SectionMenu';
import QuestionMaterial, { Passage } from './QuestionMaterial';
import { isPicked, nearestOpen } from '../utils/examSession';
import { assetUrl } from '../utils/assetUrl';
import { durationText } from '../utils/examResult';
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
export default function ExamQuestion({ paper, session, act, onEnd, onFinishSection, navigator, textSize, children }) {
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
  // The student stays on the question. The button and the navigator show the mark, so no message is needed.
  const toggleMark = () => act({ type: 'mark', on: !marked });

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

const SAID = { right: 'Right', wrong: 'Wrong', skipped: 'Not answered' };

// A finished question, in the same card as in the test: the answers are fixed, the right one and the student's are shown.
//   full  one of a list of all questions: no section tabs and no Previous or Next, and the card is as long as it needs
export function ExamSolution({ paper, index, pick, outcome, marked, seconds, before, after, onGo, full }) {
  const question = paper.questions[index];
  const many = question.type === 'many';
  const right = [].concat(question.answer);
  const chosen = pick == null ? [] : [].concat(pick);
  const unit = question.unit ?? '';
  const phone = useMediaQuery('(max-width: 720px)'); // there the sections are one button with a list, as in the test
  const toSection = (id) => onGo(paper.questions.findIndex((q) => q.subject === id));

  return (
    <section id={`al-result-q${index + 1}`} tabIndex={-1} className={`al-ask al-ask-solution${full ? ' al-ask-full' : ''}`} aria-label={`Solution of question ${index + 1}`}>
      <div className="al-ask-card">
        {!full && phone && (
          <div className="al-ask-tabs">
            <SectionMenu current={question.subject} onPick={toSection} sections={paper.subjects.map(({ id, name, tone }) => ({ id, name, tone, count: paper.questions.filter((q) => q.subject === id).length, answered: null }))} />
          </div>
        )}
        {!full && !phone && (
          <nav className="al-ask-tabs al-ask-subjects" aria-label="Sections">
            {paper.subjects.map(({ id, name, tone }) => (
              <button key={id} type="button" className={`al-tone-${tone}`} aria-current={id === question.subject ? 'true' : undefined} onClick={() => onGo(paper.questions.findIndex((q) => q.subject === id))}>{name}</button>
            ))}
          </nav>
        )}
        <header className="al-ask-head">
          <h1>Question {index + 1}</h1>
          {full && <p>{paper.subjects.find((x) => x.id === question.subject).name}</p>}
          <p>{KINDS[question.type] ?? 'Choose one answer'}</p>
          {marked && <p className="al-ask-flag">Marked</p>}
          <div className="al-ask-tools">
            <p>{durationText(seconds)}</p>
            <p className={`al-ask-said al-ask-said-${outcome}`}>{SAID[outcome]}</p>
            <p className="al-ask-marks"><span>+{paper.marks.right}</span><span>−{paper.marks.wrong}</span></p>
          </div>
        </header>
        <div className="al-ask-body">
          <div className="al-ask-main">
            <Passage passage={question.passage} />
            <p className="al-ask-text"><MathText>{question.text}</MathText></p>
            <QuestionMaterial question={question} />
            {question.type === 'number' ? (
              <dl className="al-ask-figures">
                <div className={`al-ask-figure-${outcome}`}><dt>Your answer</dt><dd>{pick == null ? 'Not answered' : <MathText>{`${pick} ${unit}`}</MathText>}</dd></div>
                <div className="al-ask-figure-right"><dt>Right answer</dt><dd><MathText>{`${question.answer} ${unit}`}</MathText></dd></div>
              </dl>
            ) : (
              <ol className={`al-ask-list${question.options[0].picture ? ' al-ask-pictures' : ''}`}>
                {question.options.map((option, i) => {
                  const isRight = right.includes(i);
                  const isMine = chosen.includes(i);
                  return (
                    <li key={option.picture ?? option} className={`al-ask-option al-ask-fixed${isRight ? ' al-ask-true' : isMine ? ' al-ask-false' : ''}`}>
                      <i aria-hidden="true" className={`al-ask-dot${many ? ' al-ask-box' : ''}${isMine ? ' al-ask-mine' : ''}`} />
                      <b>{LETTERS[i]}</b>
                      {option.picture ? <img src={assetUrl(option.picture)} alt={option.alt} /> : <span><MathText>{option}</MathText></span>}
                      {(isRight || isMine) && <em>{isMine ? (isRight ? 'Your answer, right' : 'Your answer') : 'Right answer'}</em>}
                    </li>
                  );
                })}
              </ol>
            )}
            {/* An explanation may be missing, one line, or several paragraphs */}
            {question.why && <div className="al-ask-why"><h3>Solution</h3>{question.why.split('\n').filter(Boolean).map((part) => <p key={part}><MathText>{part}</MathText></p>)}</div>}
          </div>
        </div>
      </div>
      {!full && (
        <footer className="al-ask-bar">
          <button type="button" className="al-ask-prev" disabled={before == null} onClick={() => onGo(before)}><Icon name="caret-left" />Previous</button>
          <button type="button" className="al-ask-next" disabled={after == null} onClick={() => onGo(after)}>Next<Icon name="caret-right" /></button>
        </footer>
      )}
    </section>
  );
}
