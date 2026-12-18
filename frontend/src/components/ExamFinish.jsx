import React, { useEffect, useRef } from 'react';
import { countsOf } from '../utils/examSession';
import './ExamFinish.css';

// The last look before the test ends (al-finish-*): what is still open, with a way straight to it
export default function ExamFinish({ paper, session, time, onGo, onFinish, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => { if (!dialogRef.current.open) dialogRef.current.showModal(); }, []);

  const counts = countsOf(session, paper.questions.length);
  const all = paper.questions.map((_, i) => i);
  const groups = [
    { key: 'left', tone: 'blue', title: 'Not answered', items: all.filter((i) => session.picks[i] == null) },
    { key: 'unsure', tone: 'sun', title: 'Not sure', items: all.filter((i) => session.unsure[i] && session.picks[i] != null) },
  ].filter((g) => g.items.length);

  return (
    <dialog className="al-finish" aria-labelledby="al-finish-title" ref={dialogRef} onClose={onClose}>
      <h2 id="al-finish-title">{groups.length ? 'Finish the test?' : 'All questions are answered'}</h2>
      <p>You answered {counts.answered} of {paper.questions.length}. You still have {time}.</p>
      {groups.map(({ key, tone, title, items }) => (
        <div key={key} className={`al-finish-group al-tone-${tone}`}>
          <h3>{title}<b>{items.length}</b></h3>
          <div>{items.map((i) => <button key={i} type="button" aria-label={`Go to question ${i + 1}`} onClick={() => onGo(i)}>{i + 1}</button>)}</div>
        </div>
      ))}
      <div className="al-finish-acts">
        <button type="button" className="al-btn al-finish-back" onClick={onClose}>Keep writing</button>
        <button type="button" className="al-btn al-finish-end" onClick={onFinish}>Finish test</button>
      </div>
    </dialog>
  );
}
