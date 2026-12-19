import React from 'react';
import './SectionCards.css';

// One card for each section of an exam (al-sect-*), on the instructions page.
export default function SectionCards({ paper }) {
  return (
    <section className="al-sect" aria-label="Sections">
      <h2>Sections of this exam</h2>
      <ul>
        {paper.subjects.map((s, i) => {
          const count = paper.questions.filter((q) => q.subject === s.id).length;
          return (
            <li key={s.id} className={`al-sect-card al-tone-${s.tone}`}>
              <p className="al-sect-head"><small>Section {i + 1}</small><b>{s.name}</b></p>
              <dl>
                <div><dt>Questions</dt><dd>{count}</dd></div>
                <div><dt>Marks</dt><dd>{count * paper.marks.right}</dd></div>
                <div><dt>Time</dt><dd>{s.minutes ? `${s.minutes} min` : 'Shared'}</dd></div>
              </dl>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
