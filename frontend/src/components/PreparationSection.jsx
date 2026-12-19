import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useRevealOnce } from '../hooks/useRevealOnce';
import { hubWires } from '../utils/hubWires';
import { assetUrl } from '../utils/assetUrl';
import './PreparationSection.css';

const PARTS = [
  { icon: 'exam', title: 'New tests', text: 'Tests open on fixed dates.' },
  { icon: 'check-circle', title: 'Answers explained', text: 'Every question has an explanation.' },
  { icon: 'file-pdf', title: 'PDF notes', text: 'Notes for each subject and chapter.' },
  { icon: 'calendar-check', title: 'Exam calendar', text: 'See all your test dates.' },
  { icon: 'fire', title: 'Daily practice count', text: 'See how many days you practised.' },
  { icon: 'chart-line-up', title: 'Instant results', text: 'See your marks as soon as you finish.' },
];
const REVEAL = { waiting: ' al-is-pre', shown: ' al-is-in' };

const boxOf = (el) => ({ l: el.offsetLeft, t: el.offsetTop, r: el.offsetLeft + el.offsetWidth, b: el.offsetTop + el.offsetHeight });

// Everything that comes with a course (al-prep-*): a tablet showing the real test, joined by lines to six cards.
// The test on it is a picture, not the running app: a second copy of the app made this section stutter.
export default function PreparationSection() {
  const sectionRef = useRef(null);
  const hubRef = useRef(null);
  const [wires, setWires] = useState([]);
  const reveal = useRevealOnce(sectionRef, 0.2);

  useEffect(() => {
    const hub = hubRef.current;
    const draw = () => setWires(hubWires(boxOf(hub.querySelector('.al-prep-screen')), [...hub.querySelectorAll('li')].map(boxOf)));
    const watcher = new ResizeObserver(draw);
    watcher.observe(hub);
    return () => watcher.disconnect();
  }, []);

  return (
    <section className={`al-prep${REVEAL[reveal] ?? ''}`} ref={sectionRef}>
      <div className="al-prep-head"><h2>Complete preparation for <em>your exams</em></h2><p className="al-prep-sub">Everything you need, one stop after another, all the way to exam day.</p></div>
      <div className="al-prep-hub" ref={hubRef}>
        <svg className="al-prep-wires" aria-hidden="true">
          {wires.map(({ d, x, y }, i) => (
            <React.Fragment key={PARTS[i].title}>
              <path className="al-prep-wire" d={d} />
              <circle className="al-prep-wire-end" cx={x} cy={y} r="4" />
            </React.Fragment>
          ))}
        </svg>
        <div className="al-prep-screen">
          <div className="al-prep-lid">
            <div className="al-prep-view">
              <img className="al-prep-live" src={assetUrl('images/prep-exam.webp')} width="1024" height="768" alt="A sample test on a tablet" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
        <ul role="list">
          {PARTS.map(({ icon, title, text }) => <li key={title}><span><Icon name={icon} /></span><p><b>{title}</b>{text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}
