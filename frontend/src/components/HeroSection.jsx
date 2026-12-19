import React, { useLayoutEffect, useRef } from 'react';
import FileLink from './FileLink';
import HeroPhone from './HeroPhone';
import Icon from './Icon';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { assetUrl } from '../utils/assetUrl';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './HeroSection.css';

// The first screen (al-hero-*): the slogan behind, the heading on the left, the phone in the middle (not on phones) and the officers on the right
export default function HeroSection() {
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  // A phone has no drawn phone on its home page: the student is already on one, and "Take a sample exam" opens the test
  const small = useMediaQuery('(max-width: 600px)');

  // The slogan is one line across the screen, unless the phone would cover it: then it splits around the phone.
  // It has to be measured joined, so the class is set here and not by React.
  useLayoutEffect(() => {
    const fit = () => {
      const name = nameRef.current;
      if (!name) return;
      name.classList.add('al-is-join');
      const line = name.getBoundingClientRect();
      if (phoneRef.current && phoneRef.current.getBoundingClientRect().top < line.top + line.height * 0.5) name.classList.remove('al-is-join');
    };
    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    return () => {
      window.removeEventListener('load', fit);
      window.removeEventListener('resize', fit);
    };
  }, [small]);

  return (
    <div className="al-hero">
      <div className="al-hero-bg" aria-hidden="true"><div className="al-hero-name" ref={nameRef}><span>SOIL TO</span><span>SERVICE</span></div></div>
      <div className="al-hero-copy">
        <h1>Prepare for your agriculture exam</h1>
        <p>Online tests for TNPSC, ICAR, IBPS AFO and NABARD.</p>
        <div className="al-hero-two"><a className="al-btn" href="#al-exams">Choose your exam</a><a className="al-btn al-hero-alt" href={examLink(SAMPLE_EXAM_ID)}>Take a sample exam</a></div>
      </div>
      <div className="al-hero-stand">
        <FileLink kind="folder" index={2} className="al-hero-thing al-hero-tfold"><em className="al-hero-tsheet" /><span>Rice<small>4 files</small></span></FileLink>
        <FileLink kind="pdf" index={0} className="al-hero-thing al-hero-tpdf"><Icon name="file-pdf" /><span>Plant nutrients<small>PDF notes</small></span></FileLink>
        <FileLink kind="video" index={0} className="al-hero-thing al-hero-tvid"><img src={assetUrl('videos/transplanter.jpg')} alt="" /><Icon name="play-circle" /><span>Planting rice</span></FileLink>
        {!small && <HeroPhone phoneRef={phoneRef} />}
      </div>
      <img className="al-hero-people" src={assetUrl('images/hero-officers.webp')} width="1870" height="841" alt="Two young agriculture officers smiling in front of a green rice field" fetchpriority="high" />
    </div>
  );
}
