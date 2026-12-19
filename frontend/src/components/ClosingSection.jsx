import React from 'react';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './ClosingSection.css';

// The last word before the questions (al-end-*)
export default function ClosingSection() {
  return (
    <section className="al-end">
      <div>
        <h2>Sow a little every day.{' '}<br />Harvest the job <em>you dream of.</em></h2>
        <p className="al-end-sub">No field turns green in one day. Neither does a rank. Start with one test today.</p>
        <div className="al-end-two"><a className="al-btn" href={examLink(SAMPLE_EXAM_ID)}>Take a sample exam</a><a className="al-btn al-end-buy" href="#al-series">Buy test series</a></div>
      </div>
    </section>
  );
}
