import React, { useEffect, useRef, useState } from 'react';
import FileLink from './FileLink';
import FileRow from './FileRow';
import Icon from './Icon';
import PracticeTest from './PracticeTest';
import { KINDS, MATERIAL, infoOf, pictureOf } from './studyContent';
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery';
import { assetUrl } from '../utils/assetUrl';
import { SAMPLE_EXAM_ID, examLiveLink } from '../utils/examLink';
import './HeroPhone.css';

const TABS = [{ label: 'Test', icon: 'exam' }, ...Object.values(KINDS)];

const PhoneTitle = ({ children }) => <div className="al-phone-title">{children}</div>;

const FolderPane = () => (
  <>
    <PhoneTitle>Folders</PhoneTitle>
    <div className="al-phone-fold">
      {MATERIAL.folder.map((folder, i) => (
        <FileLink key={folder.name} kind="folder" index={i} className={`al-phone-fold-${folder.tone}`}>
          <Icon name="folder-simple" />{folder.name}<small>{infoOf('folder', i)}</small>
        </FileLink>
      ))}
    </div>
  </>
);

const ListPane = ({ title, kind }) => (
  <>
    <PhoneTitle>{title}</PhoneTitle>
    {MATERIAL[kind].map((item, i) => <FileRow key={item.name} kind={kind} index={i} />)}
  </>
);

const ImagePane = () => (
  <>
    <PhoneTitle>Images</PhoneTitle>
    <div className="al-phone-shots">
      {MATERIAL.image.map((image, i) => (
        <FileLink key={image.name} kind="image" index={i}>
          <img src={assetUrl(pictureOf('image', i))} alt="" loading="lazy" /><span>{image.name}</span>
        </FileLink>
      ))}
    </div>
  </>
);

const PANES = [
  { label: 'Test', content: <PracticeTest /> },
  { label: 'Folders', content: <FolderPane /> },
  { label: 'PDFs', content: <ListPane title="PDF notes" kind="pdf" /> },
  { label: 'Videos', content: <ListPane title="Videos" kind="video" /> },
  { label: 'Images', content: <ImagePane /> },
];

// The phone in the hero (al-phone-*). On a desktop it shows only the real test, full screen as an exam is: a small window
// of its own, as wide as a phone and scaled into this one. Below that, five screens to swipe or pick from the tabs.
export default function HeroPhone({ phoneRef }) {
  const trackRef = useRef(null);
  const [pane, setPane] = useState(0);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery('(min-width: 861px)');
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    setPane(Math.round(track.scrollLeft / track.clientWidth));
  };
  const show = (index) => trackRef.current.scrollTo({ left: index * trackRef.current.clientWidth, behavior: reduced ? 'auto' : 'smooth' });

  return (
    <div className="al-phone" id="al-try" role="group" aria-label="Try the app" ref={phoneRef}>
      <div className={`al-phone-screen${desktop ? ' al-phone-full' : ''}`}>
        <div className="al-phone-stat" aria-hidden="true">
          <span>9:41</span><i />
          <svg viewBox="0 0 24 12">
            <rect x=".7" y=".7" width="20" height="10.600" rx="3" fill="none" stroke="#0b2e23" strokeWidth="1.400" />
            <rect x="3" y="3" width="13" height="6" rx="1.200" fill="#0b2e23" />
            <path d="M22.500 4v4" stroke="#0b2e23" strokeWidth="1.600" />
          </svg>
        </div>
        {desktop ? (
          <div className="al-phone-exam">
            {settled && <iframe className="al-phone-live" aria-label="Sample test" src={examLiveLink(SAMPLE_EXAM_ID)} allow="fullscreen 'none'" />}
          </div>
        ) : (
          <>
          <div className="al-phone-track" ref={trackRef} onScroll={onScroll}>
            {PANES.map(({ label, content }, i) => (
              <div key={label} className="al-phone-pane" aria-label={label} inert={i === pane ? undefined : ''}>{content}</div>
            ))}
          </div>
          <div className="al-phone-tabs">
            {TABS.map(({ label, icon }, i) => (
              <button key={label} type="button" aria-pressed={i === pane} onClick={() => show(i)}><Icon name={icon} />{label}</button>
            ))}
          </div>
          </>
        )}
      </div>
    </div>
  );
}
