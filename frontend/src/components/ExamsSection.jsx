import React, { useState } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { assetUrl } from '../utils/assetUrl';
import './ExamsSection.css';

const EXAMS = [
  { name: 'TNPSC', text: 'Agricultural Officer, Horticultural Officer and Assistant Agricultural Officer', picture: 'images/exam-tnpsc.webp' },
  { name: 'ICAR', text: 'JRF, SRF and NET for postgraduate study and research', picture: 'images/exam-icar.webp' },
  { name: 'IBPS AFO', text: 'Agriculture Field Officer in public sector banks', picture: 'images/exam-ibps.webp' },
  { name: 'NABARD', text: 'Agriculture and rural development papers', picture: 'images/exam-nabard.webp', wide: true },
];

// The four exams (al-exam-*). One card is open; pointing at another, or moving to it with the keyboard, opens that one.
export default function ExamsSection() {
  const [active, setActive] = useState(3);
  const canHover = useMediaQuery('(hover: hover)');
  return (
    <section id="al-exams">
      <div className="al-section-head"><h2 className="al-underline">Choose your exam</h2><p>Our tests follow the same pattern, time and marks as the real exam.</p></div>
      <div className="al-exam-list">
        {EXAMS.map(({ name, text, picture, wide }, i) => (
          <a
            key={name}
            className={`al-exam-card${wide ? ' al-exam-wide' : ''}`}
            href="#al-series"
            data-on={i === active}
            aria-label={`${name}: ${text}. See test series`}
            onMouseEnter={canHover ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
          >
            <img className="al-exam-blur" src={assetUrl(picture.replace('.webp', '-blur.webp'))} alt="" loading="lazy" />
            <img className="al-exam-core" src={assetUrl(picture)} alt="" loading="lazy" />
            <b aria-hidden="true">{name}</b>
            <em aria-hidden="true">{text}</em>
          </a>
        ))}
      </div>
    </section>
  );
}
