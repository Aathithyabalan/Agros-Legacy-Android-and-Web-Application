import React from 'react';
import { mathParts } from '../utils/mathText';
import './MathText.css';

// How a sign with limits is read out
const SAID = { '∫': 'integral', Σ: 'sum', lim: 'limit' };

const Said = ({ children }) => <span className="al-sr-only"> {children} </span>;

const SIGNS = {
  sub: ({ parts }) => <sub className="al-math-low"><Parts parts={parts} /></sub>,
  sup: ({ parts }) => <sup className="al-math-high"><Parts parts={parts} /></sup>,
  root: ({ parts, degree }) => (
    <span className="al-math-root">
      <Said>{degree ? `root ${degree} of` : 'square root of'}</Said>
      {degree && <span className="al-math-degree" aria-hidden="true">{degree}</span>}
      <svg className="al-math-hook" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12L2.5 10.5L5.5 19L10 .7" /></svg>
      <span className="al-math-under"><Parts parts={parts} /></span>
    </span>
  ),
  bar: ({ parts }) => <span className="al-math-bar"><Parts parts={parts} /><Said>bar</Said></span>,
  fraction: ({ top, bottom }) => <span className="al-math-fraction"><span><Parts parts={top} /></span><Said>over</Said><span><Parts parts={bottom} /></span></span>,
  limits: ({ sign, low, high }) => (
    <span className={`al-math-limits${sign === 'lim' ? ' al-math-word' : ''}`}>
      <Said>{SAID[sign]}</Said>
      {high && <span className="al-math-end"><Parts parts={high} /></span>}
      <span className="al-math-sign" aria-hidden="true">{sign}</span>
      <span className="al-math-end"><Parts parts={low} /></span>
    </span>
  ),
  matrix: ({ rows, bars }) => (
    <span className={`al-math-matrix${bars ? ' al-math-bars' : ''}`}>
      <Said>{bars ? 'determinant' : 'matrix'}</Said>
      {rows.map((row, r) => <span key={r} className="al-math-row">{row.map((cell, c) => <span key={c}><Parts parts={cell} /></span>)}</span>)}
    </span>
  ),
};

function Part({ part }) {
  if (typeof part === 'string') return part;
  const Sign = SIGNS[part.kind];
  return <Sign {...part} />;
}

// The parts of a text never move, so their position is their key
const Parts = ({ parts }) => parts.map((part, i) => <Part key={i} part={part} />);

// Text with maths and chemistry signs (al-math-*). How to write them: utils/mathText.js
export default function MathText({ children }) {
  return <Parts parts={mathParts(children)} />;
}
