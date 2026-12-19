import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
import { SAMPLE_EXAM_ID, examResultLink, examTryLink } from '../utils/examLink';
import { checkoutLink, rankingLink, successLink } from '../utils/pageLink';
import './Navbar.css';

const LOGIN = `${assetUrl('')}?page=login`;
const REGISTER = `${assetUrl('')}?page=register`;

const LINKS = [
  ['Exams', '#al-exams'],
  ['Test series', '#al-series'],
  ['Offers', '#al-offers'],
  ['Study material', '#al-study'],
  ['Reviews', '#al-reviews'],
  ['Articles', '#al-articles'],
  ['Questions', '#al-questions'],
];

// Straight to each page, to show them without going through the steps
const PAGES = [
  ['Ranking', rankingLink()],
  ['Instructions', examTryLink(SAMPLE_EXAM_ID)],
  ['Result', examResultLink(SAMPLE_EXAM_ID)],
  ['Checkout', checkoutLink(0, 'series')],
  ['Order success', `${successLink()}&demo=1`],
];

// The bar at the top (al-nav-*). On a tablet and a phone the links open from the menu button.
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [pages, setPages] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const shut = () => { setOpen(false); setPages(false); };
    const onClick = (e) => { if (!barRef.current.contains(e.target)) shut(); };
    const onKey = (e) => { if (e.key === 'Escape') shut(); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="al-nav" ref={barRef}>
      <a className="al-nav-logo" href="#al-top"><img src={assetUrl('images/logo-wide.png')} width="2033" height="438" alt="Agros Legacy" /></a>
      <nav id="al-nav-links" className={`al-nav-links${open ? ' al-is-open' : ''}`} aria-label="Main">
        {LINKS.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}</a>)}
        <div className={`al-nav-pages${pages ? ' al-is-shown' : ''}`}>
          <button type="button" aria-expanded={pages} onClick={() => setPages((v) => !v)}>Pages ▾</button>
          <div>{PAGES.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
        </div>
        <a className="al-nav-login" href={LOGIN} onClick={close}>Log in</a>
      </nav>
      <div className="al-nav-auth">
        <a className="al-btn al-nav-ghost" href={LOGIN}>Log in</a>
        <a className="al-btn" href={REGISTER}>Sign up</a>
      </div>
      <button type="button" id="al-nav-menu" aria-label="Menu" aria-expanded={open} aria-controls="al-nav-links" onClick={() => setOpen((v) => !v)}>
        <Icon name="list" />
      </button>
    </header>
  );
}
