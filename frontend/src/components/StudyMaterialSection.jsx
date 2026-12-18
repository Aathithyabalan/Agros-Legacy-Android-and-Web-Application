import React, { useLayoutEffect, useRef, useState } from 'react';
import FileLink from './FileLink';
import Icon from './Icon';
import { KINDS, MATERIAL, infoOf, listOf, pictureOf } from './studyContent';
import { assetUrl } from '../utils/assetUrl';
import './StudyMaterialSection.css';

const FOLDER_TONES = ['green', 'peach', 'sun', 'blue'];

function MaterialCard({ kind, index }) {
  const hasPicture = kind === 'video' || kind === 'image';
  const look = kind === 'folder' ? ` al-study-folder-${FOLDER_TONES[index % FOLDER_TONES.length]}` : '';
  return (
    <FileLink kind={kind} index={index} className={`al-study-card al-study-${kind}${hasPicture ? ' al-study-pic' : ''}${look}`}>
      {hasPicture && <img src={assetUrl(pictureOf(kind, index))} alt="" loading="lazy" />}
      {kind !== 'image' && <Icon name={KINDS[kind].icon} />}
      {kind === 'folder' && <em className="al-study-sheet" />}
      {kind === 'pdf' && <em className="al-study-lines" />}
      <span>{MATERIAL[kind][index].name}<small>{infoOf(kind, index)}</small></span>
    </FileLink>
  );
}

// Folders, videos, PDFs and pictures in one row (al-study-*), with buttons to show one kind only
export default function StudyMaterialSection() {
  const [kind, setKind] = useState('all');
  const railRef = useRef(null);

  useLayoutEffect(() => { railRef.current.scrollLeft = 0; }, [kind]);
  const move = (direction) => railRef.current.scrollBy({ left: direction * railRef.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="al-study">
      <div className="al-section-head">
        <h2>Study material</h2>
        <div className="al-arrows">
          <button type="button" aria-label="Show previous" onClick={() => move(-1)}><Icon name="caret-left" /></button>
          <button type="button" aria-label="Show more" onClick={() => move(1)}><Icon name="caret-right" /></button>
        </div>
      </div>
      <div className="al-study-kinds" role="group" aria-label="Type of material">
        <button type="button" aria-pressed={kind === 'all'} onClick={() => setKind('all')}>All</button>
        {Object.entries(KINDS).map(([key, { label, icon }]) => (
          <button key={key} type="button" aria-pressed={kind === key} onClick={() => setKind(key)}><Icon name={icon} />{label}</button>
        ))}
      </div>
      <div className="al-study-rail" ref={railRef} tabIndex={0} aria-label="Study material">
        {listOf(kind).map(([k, i]) => <MaterialCard key={`${k} ${i}`} kind={k} index={i} />)}
      </div>
      <p className="al-note">Sample material, to show how it will look.</p>
    </section>
  );
}
