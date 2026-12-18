import React, { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import { OFFER_CODE } from '../utils/money';
import './OffersSection.css';

const COPY = 'Copy code';
const COUNT = 3;

function CodeButton() {
  const [label, setLabel] = useState(COPY);

  useEffect(() => {
    if (label === COPY) return undefined;
    const timer = setTimeout(() => setLabel(COPY), 2200);
    return () => clearTimeout(timer);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(OFFER_CODE);
      setLabel('Copied');
    } catch {
      setLabel('Type this code');
    }
  };
  return <button type="button" className="al-offer-code" onClick={copy}><b>{OFFER_CODE}</b><em>{label}</em></button>;
}

// The offers (al-offer-*): a row that moves only when the student moves it
export default function OffersSection({ onShowCourses }) {
  const rowRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const leftOf = (i) => {
    const cards = rowRef.current.children;
    return cards[i].offsetLeft - cards[0].offsetLeft;
  };
  // The card nearest to the left edge; at the very end of the row it is the last one
  const nearest = useCallback(() => {
    const row = rowRef.current;
    if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) return COUNT - 1;
    let best = 0;
    for (let i = 1; i < COUNT; i += 1) if (Math.abs(leftOf(i) - row.scrollLeft) < Math.abs(leftOf(best) - row.scrollLeft)) best = i;
    return best;
  }, []);
  useEffect(() => setCurrent(nearest()), [nearest]);

  const slideTo = (i) => rowRef.current.scrollTo({ left: leftOf((i + COUNT) % COUNT) });

  return (
    <section id="al-offers" aria-label="Offers">
      <div className="al-offer-slides" ref={rowRef} tabIndex={0} aria-label="Offers" onScroll={() => setCurrent(nearest())}>
        <article className="al-offer al-offer-first">
          <div><span>New students</span><h2>Write your first test free</h2><p>No payment and no sign in. See how it feels.</p><a className="al-btn" href={examLink(SAMPLE_EXAM_ID)}>Try free test</a></div>
          <img className="al-offer-img-write" src={assetUrl('images/write.jpg')} alt="Student writing a test at a desk" />
        </article>
        <article className="al-offer al-offer-code-card">
          <div><span>Sample offer</span><h2>20% off every test series</h2><p>Use this code when you buy.</p><CodeButton /></div>
          <div className="al-offer-shots"><img src={assetUrl('images/app-test.webp')} alt="Test screen in the Agros Legacy app" /><img src={assetUrl('images/app-test.webp')} alt="" /></div>
        </article>
        <article className="al-offer al-offer-course">
          <div><span>Full course</span><h2>Tests, notes and videos together</h2><p>Everything for your exam in one course.</p><a className="al-btn" href="#al-series" onClick={onShowCourses}>See full courses</a></div>
          <img className="al-offer-img-study" src={assetUrl('images/study.jpg')} alt="Student learning with a laptop and notebook" />
        </article>
      </div>
      <div className="al-offer-ctl">
        <div id="al-offer-pips">
          {Array.from({ length: COUNT }, (_, i) => (
            <button key={i} type="button" aria-label={`Show offer ${i + 1}`} aria-current={i === current ? 'true' : undefined} onClick={() => slideTo(i)} />
          ))}
        </div>
        <div className="al-arrows">
          <button type="button" aria-label="Previous offer" onClick={() => slideTo(nearest() - 1)}><Icon name="caret-left" /></button>
          <button type="button" aria-label="Next offer" onClick={() => slideTo(nearest() + 1)}><Icon name="caret-right" /></button>
        </div>
      </div>
    </section>
  );
}
