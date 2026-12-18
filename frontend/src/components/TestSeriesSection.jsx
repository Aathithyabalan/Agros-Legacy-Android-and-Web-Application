import React from 'react';
import Icon from './Icon';
import { useViewer } from '../context/ViewerContext';
import { discountOf, inr } from '../utils/money';
import { EXAM_PLANS, PLANS } from './planContent';
import './TestSeriesSection.css';

function PlanCard({ exam, index, plan }) {
  const { openBuy } = useViewer();
  const { noun, months, features } = PLANS[plan];
  const { price, oldPrice } = exam[plan];
  const discount = discountOf(price, oldPrice);
  return (
    <article className={`al-plan-card al-plan-${exam.tone}`}>
      <div>
        <header>
          <h3>{exam.name}</h3><small>{exam.detail}</small>
          {discount && <span className="al-plan-badge">{discount.percent}% off</span>}
        </header>
        <ul>{[`${exam.tests} full tests`, ...features].map((text) => <li key={text}><Icon name="check-circle" />{text}</li>)}</ul>
      </div>
      <footer>
        <div className="al-plan-cost">
          <b>{inr(price)}</b>
          {discount && <s><span className="al-sr-only">Old price </span>{inr(oldPrice)}</s>}
          <span className="al-plan-per">for {months} months{discount && <em>Save {inr(discount.saved)}</em>}</span>
        </div>
        <button type="button" className="al-btn" aria-label={`Buy ${exam.name} ${noun}`} onClick={() => openBuy(index, plan)}>Buy {noun}</button>
      </footer>
    </article>
  );
}

// Prices (al-plan-*): test series or full courses. Which one is open is kept by the page, because an offer can switch it.
export default function TestSeriesSection({ plan, onPlanChange }) {
  return (
    <section id="al-series">
      <div className="al-section-head">
        <h2>Test series and courses</h2>
        <div className="al-plan-pick" role="group" aria-label="Show">
          {Object.entries(PLANS).map(([key, { tab }]) => <button key={key} type="button" aria-pressed={key === plan} onClick={() => onPlanChange(key)}>{tab}</button>)}
        </div>
      </div>
      <div className="al-plan-list">{EXAM_PLANS.map((exam, i) => <PlanCard key={exam.name} exam={exam} index={i} plan={plan} />)}</div>
      <p className="al-note">Sample prices and test numbers. Put your real ones before launch.</p>
    </section>
  );
}
