import React, { useEffect, useState } from 'react';
import { SAMPLE_EXAM_ID, examLiveLink } from '../utils/examLink';
import './HeroPhone.css';

// The phone in the hero (al-phone-*). It shows the real test, full screen as an exam is: a small window of its own,
// as wide as a phone and scaled into this one. Phones do not get it (see HeroSection).
export default function HeroPhone({ phoneRef }) {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="al-phone" id="al-try" role="group" aria-label="Try the app" ref={phoneRef}>
      <div className="al-phone-screen">
        <div className="al-phone-stat" aria-hidden="true">
          <span>9:41</span><i />
          <svg viewBox="0 0 24 12">
            <rect x=".7" y=".7" width="20" height="10.600" rx="3" fill="none" stroke="#0b2e23" strokeWidth="1.400" />
            <rect x="3" y="3" width="13" height="6" rx="1.200" fill="#0b2e23" />
            <path d="M22.500 4v4" stroke="#0b2e23" strokeWidth="1.600" />
          </svg>
        </div>
        <div className="al-phone-exam">
          {settled && <iframe className="al-phone-live" aria-label="Sample test" src={examLiveLink(SAMPLE_EXAM_ID)} allow="fullscreen 'none'" />}
        </div>
      </div>
    </div>
  );
}
