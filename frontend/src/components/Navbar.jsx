import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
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

// The bar at the top (al-nav-*). On a tablet and a phone the links open from the menu button.
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (!barRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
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
