import React, { useState } from 'react';
import Icon from './Icon';
import { useViewer } from '../context/ViewerContext';
import { assetUrl } from '../utils/assetUrl';
import { UPDATES } from './updatesContent';
import './UpdatesBar.css';

function UpdateItem({ item, twin }) {
  const { openFile, openArticle } = useViewer();
  const tabIndex = twin ? -1 : undefined;
  if (item.video != null) return <button type="button" tabIndex={tabIndex} onClick={() => openFile('video', item.video)}>{item.text}</button>;
  if (item.article != null) return <button type="button" tabIndex={tabIndex} onClick={() => openArticle(item.article)}>{item.text}</button>;
  if (item.href?.startsWith('#')) return <a href={item.href} tabIndex={tabIndex}>{item.text}</a>;
  return (
    <a href={item.href ?? assetUrl(item.file)} target="_blank" rel="noopener" tabIndex={tabIndex}>
      {item.text}{item.href && <Icon name="arrow-square-out" />}
    </a>
  );
}

// The line of updates that rolls under the hero (al-news-*). The list is there twice, so that it can roll without a gap.
export default function UpdatesBar() {
  const [still, setStill] = useState(false);
  return (
    <div className={`al-news${still ? ' al-is-still' : ''}`} role="region" aria-label="Important updates">
      <b><Icon name="megaphone" />Updates</b>
      <div className="al-news-roll">
        <ul>
          {UPDATES.map((item) => <li key={item.text}><UpdateItem item={item} /></li>)}
          {UPDATES.map((item) => <li key={`twin ${item.text}`} className="al-twin" aria-hidden="true"><UpdateItem item={item} twin /></li>)}
        </ul>
      </div>
      <button type="button" id="al-news-hold" aria-label={still ? 'Play updates' : 'Pause updates'} onClick={() => setStill(!still)}><Icon name={still ? 'play' : 'pause'} /></button>
    </div>
  );
}
