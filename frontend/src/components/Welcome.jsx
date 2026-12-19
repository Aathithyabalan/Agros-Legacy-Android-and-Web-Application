import React from 'react';
import './Welcome.css';

const PETALS = 12;

// The sunflower loader (al-hi-*), all in CSS. On the home page it opens and lifts away by itself; with "wait" it stands
// for a page that is still being fetched, and shows only when that takes a moment.
export default function Welcome({ wait }) {
  return (
    <div className={wait ? 'al-hi al-hi-wait' : 'al-hi'} aria-hidden="true">
      <svg viewBox="-50 -50 100 100">
        {Array.from({ length: PETALS }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / PETALS})`}><path d="M0-17C10-24 10-39 0-48C-10-39-10-24 0-17Z" /></g>
        ))}
        <circle className="al-hi-head" r="21" />
        {[6, 11, 16].map((r) => <circle key={r} className="al-hi-seeds" r={r} />)}
      </svg>
    </div>
  );
}
