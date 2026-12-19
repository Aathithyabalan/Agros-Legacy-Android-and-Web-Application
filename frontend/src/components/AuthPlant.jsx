import React from 'react';
import FarmScene from './FarmScene';
import './AuthPlant.css';

const PETALS = 14;
const turn = (i) => `rotate(${(360 / PETALS) * i})`;

// The plant beside the form (al-grow-*). Its leaves are the things to choose, the first one lowest,
// and its sunflower opens petal by petal as the form is filled. "grown" goes from 0 to 1.
export default function AuthPlant({ label, leaves, grown }) {
  const open = Math.round(grown * PETALS);
  const petal = (i, kind) => `al-grow-petal al-grow-${kind}${i < open ? ' al-is-open' : ''}`;
  return (
    <div className="al-grow">
      <FarmScene grown={grown} />
      <svg className={open === PETALS ? 'al-grow-flower al-is-full' : 'al-grow-flower'} viewBox="0 0 140 140" aria-hidden="true">
        <g transform="translate(70 70)">
          {Array.from({ length: PETALS }, (_, i) => (
            <g key={i} transform={turn(i + 0.5)}><path className={petal(i, 'back')} d="M0-20C13-32 12-54 0-68C-12-54-13-32 0-20Z" /></g>
          ))}
          {Array.from({ length: PETALS }, (_, i) => (
            <g key={i} transform={turn(i)}><path className={petal(i, 'front')} d="M0-20C12-30 11-48 0-60C-11-48-12-30 0-20Z" /></g>
          ))}
          <circle className="al-grow-heart" r="27" />
          {[7, 14, 21].map((r) => <circle key={r} className="al-grow-seeds" r={r} />)}
        </g>
      </svg>
      <ol className="al-grow-stem" aria-label={label}>
        {leaves.map(({ name, state, pick }, i) => (
          <li key={name} className={`al-grow-row al-is-${state}`}>
            <button type="button" className={`al-grow-leaf al-is-${state}`} aria-current={state === 'now' ? 'step' : undefined} disabled={!pick} onClick={pick}>
              <svg viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true">
                <path className="al-grow-stalk" d="M220 56Q208 40 187 42" />
                <path className="al-grow-upper" d="M188 42C196 22 182 6 158 6L152 11C134 1 112 3 96 12L87 10C60 17 36 32 2 48C60 36 130 35 188 42Z" />
                <path className="al-grow-lower" d="M188 42C130 35 60 36 2 48C36 50 60 68 90 69L99 75C120 80 144 77 157 68L168 70C184 65 193 54 188 42Z" />
                <path className="al-grow-veins" d="M188 42C130 35 62 37 12 46M160 39Q142 30 130 14M124 37Q106 29 92 18M88 38Q72 33 58 27M152 39Q138 52 122 67M114 37Q98 50 80 61M78 39Q64 47 46 53" />
              </svg>
              <i aria-hidden="true">{state === 'done' ? '✓' : i + 1}</i>
              <span>{name}</span>
            </button>
          </li>
        ))}
      </ol>
      <svg className="al-grow-base" viewBox="0 0 240 60" aria-hidden="true">
        <path className="al-grow-blade" d="M70 52C66 38 56 30 44 28C54 38 58 46 60 54ZM82 50C84 36 80 24 72 16C72 30 72 40 74 52ZM168 52C172 38 184 30 196 30C186 38 182 46 180 54ZM156 50C154 36 160 22 170 16C168 30 166 40 164 52Z" />
        <path className="al-grow-sprout" d="M116 48C100 48 88 40 84 28C100 26 112 34 116 48ZM124 48C140 48 154 38 158 24C140 24 128 34 124 48Z" />
        <path className="al-grow-soil" d="M16 60C40 46 78 42 120 42S200 46 224 60Z" />
      </svg>
    </div>
  );
}
