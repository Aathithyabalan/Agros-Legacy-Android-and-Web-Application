import React from 'react';
import { AnswersArt, AnswersBadge, DailyArt, DailyBadge, ExamsArt, ExamsBadge, HelpArt, HelpBadge } from './numberArt';
import './NumbersSection.css';

const FACTS = [
  { Art: ExamsArt, Badge: ExamsBadge, value: '8', title: 'Exams covered', text: 'TNPSC to NABARD' },
  { Art: AnswersArt, Badge: AnswersBadge, value: '100', unit: '%', title: 'Answers explained', text: 'After every question' },
  { Art: HelpArt, Badge: HelpBadge, value: '24', unit: 'hr', title: 'Chat help', text: 'Ask at any time' },
  { Art: DailyArt, Badge: DailyBadge, value: '1', title: 'Test a day', text: 'Small daily practice' },
];

// Four big numbers (al-fact-*)
export default function NumbersSection() {
  return (
    <section className="al-fact-section">
      <div className="al-fact-head"><h2>Agros Legacy in numbers</h2><p>What you get when you practise with us.</p></div>
      <div className="al-fact-list">
        {FACTS.map(({ Art, Badge, value, unit, title, text }) => (
          <div key={title}>
            <Art />
            <div className="al-fact-num"><span className="al-fact-badge" aria-hidden="true"><Badge /></span><strong>{value}{unit && <small>{unit}</small>}</strong></div>
            <p><b>{title}</b>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
