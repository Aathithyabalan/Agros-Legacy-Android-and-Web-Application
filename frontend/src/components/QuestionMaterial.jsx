import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import './QuestionMaterial.css';

const LETTERS = 'abcd';

// What belongs to a question besides its text (al-mat-*): statements, two lists to match, a table or a picture.
// The kinds are described in examPapers.js.
export default function QuestionMaterial({ question }) {
  const { statements, match, table, picture } = question;
  return (
    <>
      {statements && (
        <ul className="al-mat-says">
          {statements.map(({ label, text }) => <li key={label} className={label.length > 2 ? 'al-mat-long' : undefined}><b>{label}</b>{text}</li>)}
        </ul>
      )}
      {match && (
        <div className="al-mat-match">
          {[match.left, match.right].map(([name, items], side) => (
            <div key={name}>
              <b>{name}</b>
              <ul>{items.map((item, i) => <li key={item}><i>{side ? i + 1 : LETTERS[i]}</i>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {table && (
        <table className="al-mat-table">
          <thead><tr>{table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>
      )}
      {picture && <img className="al-mat-picture" src={assetUrl(picture.src)} alt={picture.alt} />}
    </>
  );
}

export const Passage = ({ passage }) => (passage ? <div className="al-mat-passage"><b>{passage.title}</b><p>{passage.text}</p></div> : null);
