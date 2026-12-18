import React from 'react';
import FileLink from './FileLink';
import Icon from './Icon';
import { KINDS, MATERIAL, infoOf, pictureOf } from './studyContent';
import { assetUrl } from '../utils/assetUrl';
import './FileRow.css';

// A file as a line: its picture or icon, its name and a small line about it (phone lists and the pop-up)
export default function FileRow({ kind, index }) {
  const hasPicture = kind === 'video' || kind === 'image';
  return (
    <FileLink kind={kind} index={index} className="al-file-row">
      {hasPicture ? <img src={assetUrl(pictureOf(kind, index))} alt="" loading="lazy" /> : <Icon name={KINDS[kind].icon} className={kind === 'folder' ? 'al-file-folder' : undefined} />}
      <span>{MATERIAL[kind][index].name}<small>{infoOf(kind, index)}</small></span>
    </FileLink>
  );
}
