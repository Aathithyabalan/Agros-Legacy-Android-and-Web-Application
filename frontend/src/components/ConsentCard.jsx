import React, { useState } from 'react';
import { privacyLink } from '../utils/pageLink';
import './ConsentCard.css';

const KEY = 'al-consent';
const agreedBefore = () => {
  try { return localStorage.getItem(KEY) === 'yes'; } catch { return false; }
};

// The privacy card at the foot of a first visit (al-ok-*). It goes once the box is ticked and Accept is pressed.
export default function ConsentCard() {
  const [gone, setGone] = useState(agreedBefore);
  const [ticked, setTicked] = useState(false);
  const [missed, setMissed] = useState(false);
  if (gone) return null;

  const accept = () => {
    if (!ticked) {
      setMissed(true);
      document.getElementById('al-ok-tick').focus();
      return;
    }
    try { localStorage.setItem(KEY, 'yes'); } catch { /* the card then comes back on the next visit */ }
    setGone(true);
  };

  return (
    <aside className="al-ok" aria-label="Privacy and cookies">
      <b>Your privacy</b>
      <p>We keep a few things on your device so that tests and orders work. No advertising cookies. <a href={privacyLink()}>Privacy policy</a></p>
      <label>
        <input id="al-ok-tick" type="checkbox" className="al-check" checked={ticked} aria-invalid={missed} onChange={() => { setTicked(!ticked); setMissed(false); }} />
        I agree to the privacy policy.
      </label>
      {missed && <p className="al-ok-missed" role="alert">Tick the box to continue.</p>}
      <button type="button" className="al-btn" onClick={accept}>Accept</button>
    </aside>
  );
}
