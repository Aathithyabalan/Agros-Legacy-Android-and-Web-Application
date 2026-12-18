import React, { useEffect, useRef } from 'react';
import './QuestionField.css';

const LEAF = 'M5 5H24C34 5 39 12 39 22V39H20C10 39 5 32 5 22Z';
const CIRCLE = 'M22 4a18 18 0 1 0 0 36a18 18 0 1 0 0-36Z';

// Every state has its own shape and its own colour, so that they can be told apart without seeing colours
const SHAPES = {
  answered: { label: 'Answered', d: LEAF },
  seen: { label: 'Not answered', d: 'M6 5H38V22C38 32 31 40 22 40S6 32 6 22Z' }, // flat top, round below
  marked: { label: 'Marked for review', d: CIRCLE },
  both: { label: 'Answered and marked for review', d: CIRCLE, tick: true },
  new: { label: 'Not visited', d: 'M14 5H30a9 9 0 0 1 9 9V30a9 9 0 0 1-9 9H14a9 9 0 0 1-9-9V14a9 9 0 0 1 9-9Z' },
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

// What the shapes mean, with how many there are of each when states is given
export function FieldKey({ states, show }) {
  return (
    <ul className="al-field-key" aria-label="What the shapes mean">
      {show.map((state) => <li key={state}><Shape state={state} />{SHAPES[state].label}{states && <b>{states.filter((s) => s === state).length}</b>}</li>)}
    </ul>
  );
}

export const RUNNING_SHAPES = ['answered', 'seen', 'new', 'marked', 'both'];

// All questions as a field (al-field-*): one bed for each subject, one shape for each question. Pressing one opens it.
//   states   one state for each question
//   current  the open question, or null
export default function QuestionField({ paper, states, current = null, onPick, label }) {
  const rowRef = useRef(null);

  // On a small screen the field is wider than the screen: keep the open question in the middle of it
  useEffect(() => {
    const row = rowRef.current;
    const open = row.querySelector('[aria-current]');
    if (open) row.scrollTo({ left: open.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft - (row.clientWidth - open.offsetWidth) / 2 });
  }, [current]);

  return (
    <nav className="al-field" ref={rowRef} aria-label={label}>
      {paper.subjects.map(({ id, name, tone }) => {
        const numbers = paper.questions.flatMap((q, i) => (q.subject === id ? [i] : []));
        return (
          <div key={id} className={`al-field-bed al-tone-${tone}`} role="group" aria-label={name}>
            <span className="al-field-name">{name}</span>
            <div>
              {numbers.map((i) => (
                <button key={i} type="button" aria-current={i === current ? 'true' : undefined} aria-label={`Question ${i + 1}, ${SHAPES[states[i]].label.toLowerCase()}`} onClick={() => onPick(i)}>
                  <Shape state={states[i]}>{i + 1}</Shape>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
