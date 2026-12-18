import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import NavigatorSign from './NavigatorSign';
import { FieldKey, RUNNING_SHAPES, Shape, labelOf } from './QuestionField';
import './ExamPalette.css';

// The question palette (al-pal-*): the questions as numbers, and what the shapes mean.
//   canPick   (index) => false for a question that cannot be opened, because the time of its section is over
//   only      shows only the questions in this state, in order; null shows all. onOnly changes it
//   children  the text size buttons, for the phone
//   onClose   shows a button that closes the palette; focusClose puts the keyboard on it
export default function ExamPalette({ paper, states, current, canPick, only, onOnly, onPick, onClose, focusClose, children }) {
  const listRef = useRef(null);

  // The open question is always in view, also when there is no room for all of them
  useEffect(() => {
    const list = listRef.current;
    const place = list.querySelector('[aria-current]')?.getBoundingClientRect();
    if (!place) return;
    const view = list.getBoundingClientRect();
    if (place.top < view.top || place.bottom > view.bottom) list.scrollTop += place.top - view.top - (view.height - place.height) / 2;
  }, [current, only]);

  const isShown = (q, i) => !only || states[i] === only;
  const subjects = paper.subjects.filter(({ id }) => paper.questions.some((q, i) => q.subject === id && isShown(q, i)));

  return (
    <div className="al-pal">
      <div className="al-pal-title">
        <h2><NavigatorSign />Question navigator</h2>
        {onClose && <button type="button" className="al-pal-close al-tip" aria-label="Close question navigator" data-tip="Close question navigator" autoFocus={focusClose} onClick={onClose}><Icon name="x" /></button>}
      </div>
      {children && <div className="al-pal-size">Text size{children}</div>}
      <nav className="al-pal-list" aria-label="Questions" ref={listRef}>
        {only && <p className="al-pal-only">{subjects.length ? labelOf(only) : `No questions: ${labelOf(only).toLowerCase()}`}<button type="button" onClick={() => onOnly(null)}>Show all</button></p>}
        {subjects.map(({ id, name }) => (
          <div key={id} role="group" aria-label={name}>
            <h3>{name}</h3>
            <div className="al-pal-grid">
              {paper.questions.map((q, i) => q.subject === id && isShown(q, i) && (
                <button key={q.text} type="button" disabled={!canPick(i)} aria-current={i === current ? 'true' : undefined} aria-label={`Question ${i + 1}, ${labelOf(states[i]).toLowerCase()}`} onClick={() => onPick(i)}><Shape state={states[i]}>{i + 1}</Shape></button>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <FieldKey states={states} show={RUNNING_SHAPES} only={only} onOnly={onOnly} />
    </div>
  );
}
