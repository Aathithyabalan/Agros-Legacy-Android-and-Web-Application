import React, { useState } from 'react';
import Icon from './Icon';
import { privacyLink } from '../utils/pageLink';
import './ConsentCard.css';

// 'all' or 'needed'. Nothing optional runs yet: when visit counting is added, it must start only for 'all'.
const KEY = 'al-consent';
const chosenBefore = () => {
  try { return !!localStorage.getItem(KEY); } catch { return false; }
};

// The cookie card of a first visit (al-ok-*): accept all, keep only what is needed, or choose
export default function ConsentCard() {
  const [gone, setGone] = useState(chosenBefore);
  const [managing, setManaging] = useState(false);
  const [counting, setCounting] = useState(false);
  if (gone) return null;

  const choose = (choice) => {
    try { localStorage.setItem(KEY, choice); } catch { /* the card then comes back on the next visit */ }
    setGone(true);
  };

  return (
    <aside className="al-ok" aria-label="Cookies and privacy">
      <b className="al-ok-title"><span aria-hidden="true"><Icon name="leaf" /></span>Cookies on this site</b>
      <p>We keep what is needed for tests and orders on your device. <a href={privacyLink()}>Privacy policy</a></p>
      {managing && (
        <div className="al-ok-kinds">
          <label><span>Needed<small>Tests and orders. Always on.</small></span><input type="checkbox" className="al-check" checked disabled /></label>
          <label><span>Visit counting<small>Not used yet.</small></span><input type="checkbox" className="al-check" checked={counting} onChange={() => setCounting(!counting)} /></label>
        </div>
      )}
      <button type="button" className="al-ok-all" onClick={() => choose('all')}>Accept all</button>
      <div className="al-ok-other">
        <button type="button" onClick={() => choose('needed')}>Only needed</button>
        {managing
          ? <button type="button" onClick={() => choose(counting ? 'all' : 'needed')}>Save choice</button>
          : <button type="button" onClick={() => setManaging(true)}>Manage</button>}
      </div>
    </aside>
  );
}
