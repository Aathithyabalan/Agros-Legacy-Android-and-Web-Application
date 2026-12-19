import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useChat } from '../context/ChatContext';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';
import { FAQS } from './faqContent';
import './FaqSection.css';

const two = (n) => String(n + 1).padStart(2, '0');
const PANEL_COLOURS = 5; // data-c="0" to "4" in FaqSection.css

// Questions (al-faq-*): the list on the right, and the open answer in the coloured card on the left. The answers move on by
// themselves while the section is on screen, until the student picks one.
export default function FaqSection() {
  const { openChat } = useChat();
  const reduced = useReducedMotion();
  const narrow = useMediaQuery('(max-width: 860px)');
  const [current, setCurrent] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [live, setLive] = useState(false);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const halted = stopped || reduced;

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => setLive(entries[0].isIntersecting), { threshold: 0.35 });
    watcher.observe(sectionRef.current);
    return () => watcher.disconnect();
  }, []);

  const show = (index) => setCurrent((index + FAQS.length) % FAQS.length);
  const pick = (index) => {
    setStopped(true);
    if (narrow && panelRef.current.getBoundingClientRect().top < 0) panelRef.current.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
    show(index);
  };
  const barClass = (i) => {
    if (i === current) return 'al-is-on';
    return i < current ? 'al-is-done' : undefined;
  };

  return (
    <section className={`al-faq${halted ? ' al-is-stop' : ''}${live ? ' al-is-live' : ''}`} id="al-questions" ref={sectionRef}>
      <div className="al-faq-panel" data-c={current % PANEL_COLOURS} ref={panelRef}>
        <p className="al-faq-eyebrow">Common questions</p>
        <div className="al-faq-num" aria-hidden="true"><span key={current} className="al-faq-num-roll">{two(current)}</span><small>/ {two(FAQS.length - 1)}</small></div>
        {/* all the answers lie on one another: the card keeps one height, and one answer fades into the next */}
        <div className="al-faq-answer" id="al-faq-answer" aria-live="polite">
          {FAQS.map(({ question, answer }, i) => <p key={question} className={i === current ? 'al-is-shown' : undefined}>{answer}</p>)}
        </div>
        <div className="al-faq-controls">
          <div className="al-faq-bars" aria-hidden="true" onAnimationEnd={() => { if (!halted) show(current + 1); }}>
            {FAQS.map(({ question }, i) => <i key={question} className={barClass(i)} />)}
          </div>
          <button type="button" aria-label="Previous question" onClick={() => pick(current - 1)}><Icon name="caret-left" /></button>
          <button type="button" aria-label="Next question" onClick={() => pick(current + 1)}><Icon name="caret-right" /></button>
        </div>
      </div>
      <div className="al-faq-side">
        <h2>Questions students ask us</h2>
        <ol id="al-faq-list">
          {FAQS.map(({ question }, i) => (
            <li key={question}>
              <button type="button" aria-controls="al-faq-answer" aria-current={i === current} onClick={() => pick(i)}><small>{two(i)}</small><b>{question}</b><Icon name="arrow-right" /></button>
            </li>
          ))}
        </ol>
        <button type="button" className="al-faq-ask" onClick={openChat}><Icon name="chat-circle-dots" />Ask your own question</button>
      </div>
    </section>
  );
}
