import React, { useEffect, useRef } from 'react';
import './QuestionField.css';

// Every state has its own shape and its own colour, so that they can be told apart without seeing colours
const SHAPES = {
  new: { label: 'Not opened', d: 'M22 6a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z' }, // seed
  seen: { label: 'No answer', d: 'M22 2C29 11 37 18 37 27a15 15 0 0 1-30 0C7 18 15 11 22 2Z' }, // water drop
  answered: { label: 'Answered', d: 'M5 5H24C34 5 39 12 39 22V39H20C10 39 5 32 5 22Z' }, // leaf
  unsure: { label: 'Not sure', d: 'M22 2l5.200 5.400 7.300-1.700 2.100 7.200 7.200 2.100-1.800 7.200 1.800 7.200-7.200 2.100-2.100 7.200-7.300-1.700L22 42.400l-5.200-5.400-7.300 1.700-2.100-7.200L.200 29.400 2 22.200.200 15l7.200-2.100 2.100-7.200 7.300 1.700Z' }, // sunflower
  later: { label: 'Come back', d: 'M19.200 2.800a4 4 0 0 1 5.600 0L41.200 19.200a4 4 0 0 1 0 5.600L24.800 41.200a4 4 0 0 1-5.600 0L2.800 24.800a4 4 0 0 1 0-5.600Z' }, // diamond
  right: { label: 'Right', d: 'M5 5H24C34 5 39 12 39 22V39H20C10 39 5 32 5 22Z' },
  wrong: { label: 'Wrong', d: 'M14 5H30L39 14V30L30 39H14L5 30V14Z' }, // eight sides
  skipped: { label: 'Not answered', d: 'M22 6a16 16 0 1 0 0 32a16 16 0 1 0 0-32Z' },
};

const Shape = ({ state, children }) => (
  <span className={`al-field-shape al-field-${state}`}>
    <svg viewBox="0 0 44 44" aria-hidden="true"><path d={SHAPES[state].d} /></svg>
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

export const RUNNING_SHAPES = ['answered', 'unsure', 'later', 'seen', 'new'];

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
