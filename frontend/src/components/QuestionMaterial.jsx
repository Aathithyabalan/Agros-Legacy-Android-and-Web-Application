import React from 'react';
import MathText from './MathText';
import { assetUrl } from '../utils/assetUrl';
import './QuestionMaterial.css';

const LETTERS = 'abcd';

// What belongs to a question besides its text (al-mat-*): statements, two lists to match, a table, a picture or a formula.
// The kinds are described in examPapers.js.
export default function QuestionMaterial({ question }) {
  const { statements, match, table, picture, formula } = question;
  return (
    <>
      {formula && <p className="al-mat-formula"><MathText>{formula}</MathText></p>}
      {statements && (
        <ul className="al-mat-says">
          {statements.map(({ label, text }) => <li key={label} className={label.length > 2 ? 'al-mat-long' : undefined}><b>{label}</b><span><MathText>{text}</MathText></span></li>)}
        </ul>
      )}
      {match && (
        <div className="al-mat-match">
          {[match.left, match.right].map(([name, items], side) => (
            <div key={name}>
              <b>{name}</b>
              <ul>{items.map((item, i) => <li key={item}><i>{side ? i + 1 : LETTERS[i]}</i><span><MathText>{item}</MathText></span></li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {table && (
        <table className="al-mat-table">
          <thead><tr>{table.head.map((cell) => <th key={cell} scope="col"><MathText>{cell}</MathText></th>)}</tr></thead>
          <tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}><MathText>{cell}</MathText></td>)}</tr>)}</tbody>
        </table>
      )}
      {picture && <img className="al-mat-picture" src={assetUrl(picture.src)} alt={picture.alt} />}
    </>
  );
}

export const Passage = ({ passage }) => (passage ? <div className="al-mat-passage"><b>{passage.title}</b>{passage.text.split('\n').map((part) => <p key={part}><MathText>{part}</MathText></p>)}</div> : null);
