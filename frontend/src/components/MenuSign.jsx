import React from 'react';
import './MenuSign.css';

const KEYS = [['green', 1.2, 1], ['peach', 14.8, 1], ['yellow', 1.2, 14.6], ['blue', 14.8, 14.6]];

// The sign of the Menu button on phones (al-plate-*): four raised 3D keys, like the questions in the navigator it opens.
// Each key is a dark edge below, a face that gets darker downwards, and a shine
export default function MenuSign() {
  return (
    <svg className="al-plate" viewBox="0 0 28 28" aria-hidden="true">
      {KEYS.map(([tone, x, y]) => (
        <g key={tone} className={`al-plate-${tone}`}>
          <linearGradient id={`al-plate-${tone}`} x1="0" y1="0" x2="0" y2="1">
            <stop className="al-plate-light" offset="0" />
            <stop className="al-plate-full" offset="1" />
          </linearGradient>
          <rect className="al-plate-edge" x={x} y={y + 2.2} width="12" height="10.6" rx="3.4" />
          <rect x={x} y={y} width="12" height="10.6" rx="3.4" fill={`url(#al-plate-${tone})`} />
          <rect className="al-plate-shine" x={x + 2.4} y={y + 1.5} width="7.2" height="2.1" rx="1" />
        </g>
      ))}
    </svg>
  );
}
