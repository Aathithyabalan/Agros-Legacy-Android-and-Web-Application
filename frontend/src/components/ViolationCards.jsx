import React from 'react';
import { VIOLATIONS } from '../utils/violations';
import './ViolationCards.css';

// One card for each violation (al-viol-*), on the instructions page.
export default function ViolationCards() {
  return (
    <section className="al-viol" aria-label="Violations">
      <h2>Violations we count</h2>
      <ul>
        {VIOLATIONS.map(({ count, short, label, text }) => (
          <li key={count} className="al-viol-card">
            <b>{short}</b>
            <span>{label}</span>
            <small>{text}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
