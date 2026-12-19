import React from 'react';
import { EXAM_PLANS, PLANS } from './planContent';
import { inr } from '../utils/money';
import './ArticlePromo.css';

const lowest = (plan) => Math.min(...EXAM_PLANS.map((exam) => exam[plan].price));

// Small pointers to our test series and courses, in and beside an article (al-promo-*). They lead to the
// price cards further down the same page.
export function PromoStrip() {
  return (
    <div className="al-promo-strip">
      <div>
        <b>Read it. Now test yourself.</b>
        <p>Full tests with every answer explained, from {inr(lowest('series'))} for {PLANS.series.months} months.</p>
      </div>
      <a className="al-btn" href="#al-series">See test series</a>
    </div>
  );
}

export function PromoSide() {
  return (
    <a className="al-promo-side" href="#al-series">
      <small>Full courses</small>
      <b>Video classes, PDF notes and doubt chat</b>
      <span>From {inr(lowest('course'))} →</span>
    </a>
  );
}
