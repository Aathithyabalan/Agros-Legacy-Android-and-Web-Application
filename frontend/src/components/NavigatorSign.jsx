import React from 'react';
import './NavigatorSign.css';

// The sign of the question navigator: four of its own shapes (answered, not answered, not visited, marked for review)
export default function NavigatorSign() {
  return (
    <svg className="al-sign" viewBox="0 0 28 28" aria-hidden="true">
      <path className="al-sign-answered" d="M2 2H8C11 2 13 4 13 7V13H7C4 13 2 11 2 8Z" />
      <path className="al-sign-seen" d="M21 1L27.5 7.5L21 14L14.5 7.5Z" />
      <rect className="al-sign-new" x="3" y="16" width="9.5" height="9.5" rx="2.5" />
      <path className="al-sign-marked" d="M16.5 15.5H25.5V26.5L21 23.3L16.5 26.5Z" />
    </svg>
  );
}
