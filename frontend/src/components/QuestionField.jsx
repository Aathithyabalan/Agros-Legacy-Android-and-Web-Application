import React from 'react';
import './QuestionField.css';

const LEAF = 'M5 5H24C34 5 39 12 39 22V39H20C10 39 5 32 5 22Z';
const CIRCLE = 'M22 4a18 18 0 1 0 0 36a18 18 0 1 0 0-36Z';
const SQUARE = 'M14 5H30a9 9 0 0 1 9 9V30a9 9 0 0 1-9 9H14a9 9 0 0 1-9-9V14a9 9 0 0 1 9-9Z';

// Every state has its own shape and its own colour, so that they can be told apart without seeing colours
const SHAPES = {
  answered: { label: 'Answered', d: LEAF },
  seen: { label: 'Not answered', d: 'M22 3L41 22L22 41L3 22Z' }, // diamond
  marked: { label: 'Marked for review', d: 'M8 4H36V40L22 33L8 40Z' },
  both: { label: 'Answered and marked for review', d: CIRCLE, tick: true },
  new: { label: 'Not visited', d: SQUARE },
  right: { label: 'Right', d: LEAF },
  wrong: { label: 'Wrong', d: 'M14 5H30L39 14V30L30 39H14L5 30V14Z' }, // eight sides
  skipped: { label: 'Not answered', d: CIRCLE },
};

export const labelOf = (state) => SHAPES[state].label;

export const Shape = ({ state, children }) => (
  <span className={`al-field-shape al-field-${state}`}>
    <svg viewBox="0 0 44 44" aria-hidden="true"><path d={SHAPES[state].d} />{SHAPES[state].tick && <g className="al-field-tick"><circle cx="36" cy="35" r="9" /><path d="M32 35l3 3 5-6" /></g>}</svg>
    {children != null && <b>{children}</b>}
  </span>
);

// What the shapes mean. When states is given, each shape has its count inside.
// With onOnly, each one is a button that shows only those questions; only is the pressed one, or null
export function FieldKey({ states, show, only, onOnly }) {
  return (
    <ul className={`al-field-key${states ? ' al-field-counts' : ''}`} aria-label="What the shapes mean">
      {show.map((state) => {
        const item = <><Shape state={state}>{states?.filter((s) => s === state).length}</Shape>{SHAPES[state].label}</>;
        return <li key={state}>{onOnly ? <button type="button" className="al-field-only" aria-pressed={only === state} onClick={() => onOnly(only === state ? null : state)}>{item}</button> : item}</li>;
      })}
    </ul>
  );
}

export const RUNNING_SHAPES = ['answered', 'seen', 'new', 'marked', 'both'];

// All questions as a field (al-field-*): one bed for each subject, one shape for each question. Pressing one opens it.
//   states   one state for each question
//   cards    each subject is a white card with a head in its colour, showing how many were right
//   outcomes how each question went ('right', 'wrong' or 'skipped'), shown as a line under its shape
export default function QuestionField({ paper, states, onPick, label, cards, outcomes }) {
  return (
    <nav className={`al-field${cards ? ' al-field-cards' : ''}`} aria-label={label}>
      {paper.subjects.map(({ id, name, tone }) => {
        const numbers = paper.questions.flatMap((q, i) => (q.subject === id ? [i] : []));
        return (
          <div key={id} className={`al-field-bed al-tone-${tone}`} role="group" aria-label={name}>
            <span className="al-field-name">{name}{cards && <em>{numbers.filter((i) => outcomes[i] === 'right').length} of {numbers.length} right</em>}</span>
            <div>
              {numbers.map((i) => (
                <button key={i} type="button" aria-label={`Question ${i + 1}, ${SHAPES[states[i]].label.toLowerCase()}${outcomes && outcomes[i] !== 'skipped' ? `, ${outcomes[i]}` : ''}`} onClick={() => onPick(i)}>
                  <Shape state={states[i]}>{i + 1}</Shape>
                  {outcomes && <i className={`al-field-line al-field-${outcomes[i]}`} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
