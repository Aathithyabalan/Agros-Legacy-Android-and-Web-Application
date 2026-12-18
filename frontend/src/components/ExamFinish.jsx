import React, { useEffect, useRef } from 'react';
import { countsOf } from '../utils/examSession';
import './ExamFinish.css';

const COLUMNS = [['answered', 'Answered'], ['left', 'Not answered'], ['marked', 'Marked for review'], ['unseen', 'Not visited']];

// The summary before the test is submitted (al-finish-*), section by section
export default function ExamFinish({ paper, states, time, onFinish, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => { if (!dialogRef.current.open) dialogRef.current.showModal(); }, []);

  const rows = paper.subjects.map(({ id, name }) => ({ id, name, counts: countsOf(states.filter((_, i) => paper.questions[i].subject === id)) }));
  const total = countsOf(states);

  return (
    <dialog className="al-finish" aria-labelledby="al-finish-title" ref={dialogRef} onClose={onClose}>
      <h2 id="al-finish-title">Submit the test?</h2>
      <p>You still have <b>{time}</b>. You cannot change your answers after you submit.</p>
      <div className="al-finish-body">
        <table>
          <thead><tr><th scope="col">Section</th>{COLUMNS.map(([key, label]) => <th key={key} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {rows.map(({ id, name, counts }) => <tr key={id}><th scope="row">{name}</th>{COLUMNS.map(([key]) => <td key={key}>{counts[key]}</td>)}</tr>)}
          </tbody>
          <tfoot><tr><th scope="row">Total</th>{COLUMNS.map(([key]) => <td key={key}>{total[key]}</td>)}</tr></tfoot>
        </table>
        <p>Answers that are marked for review are counted too.</p>
      </div>
      <div className="al-finish-acts">
        <button type="button" className="al-btn al-finish-back" onClick={onClose}>Go back to test</button>
        <button type="button" className="al-btn al-finish-end" onClick={onFinish}>Submit test</button>
      </div>
    </dialog>
  );
}
