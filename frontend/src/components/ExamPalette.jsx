import React from 'react';
import { FieldKey, RUNNING_SHAPES, Shape, labelOf } from './QuestionField';
import './ExamPalette.css';

// The question palette (al-pal-*): the questions as numbers, what the shapes mean, and the way to submit.
//   children  the text size buttons
//   all       shows every section, for the phone; otherwise only the open one
export default function ExamPalette({ paper, states, current, all = false, onPick, onSubmit, children }) {
  const openSubject = paper.questions[current].subject;
  return (
    <div className="al-pal">
      <div className="al-pal-size">Text size{children}</div>
      <nav className="al-pal-list" aria-label="Questions">
        {paper.subjects.filter((s) => all || s.id === openSubject).map(({ id, name }) => (
          <div key={id} role="group" aria-label={name}>
            <h2>{name}</h2>
            <div className="al-pal-grid">
              {paper.questions.map((q, i) => q.subject === id && (
                <button key={q.text} type="button" aria-current={i === current ? 'true' : undefined} aria-label={`Question ${i + 1}, ${labelOf(states[i]).toLowerCase()}`} onClick={() => onPick(i)}><Shape state={states[i]}>{i + 1}</Shape></button>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <FieldKey states={states} show={RUNNING_SHAPES} />
      <button type="button" className="al-btn al-pal-submit" onClick={onSubmit}>Submit test</button>
    </div>
  );
}
