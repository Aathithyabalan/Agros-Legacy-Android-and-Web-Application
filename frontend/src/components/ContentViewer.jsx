import React, { useLayoutEffect, useRef } from 'react';
import FileRow from './FileRow';
import Icon from './Icon';
import VideoPlayer from './VideoPlayer';
import { MATERIAL, pictureOf, videoOf } from './studyContent';
import { useViewer } from '../context/ViewerContext';
import { assetUrl } from '../utils/assetUrl';
import './ContentViewer.css';

function FileView({ kind, index }) {
  const item = MATERIAL[kind][index];
  if (kind === 'video') return <VideoPlayer key={item.file} src={assetUrl(videoOf(index))} poster={assetUrl(pictureOf(kind, index))} />;
  if (kind === 'image') return <img src={assetUrl(pictureOf(kind, index))} alt={item.name} />;
  return <div className="al-view-list">{item.items.map(([k, i]) => <FileRow key={`${k} ${i}`} kind={k} index={i} />)}</div>;
}

function contentOf(view) {
  return { title: MATERIAL[view.kind][view.index].name, body: <FileView kind={view.kind} index={view.index} /> };
}

// The pop-up window (al-view-*) for files. What is in it is kept by context/ViewerContext.jsx.
export default function ContentViewer() {
  const { view, close } = useViewer();
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const { title, body } = view ? contentOf(view) : {};

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (view && !dialog.open) dialog.showModal();
    if (!view && dialog.open) dialog.close();
    bodyRef.current.scrollTop = 0;
  }, [view]);

  return (
    <dialog id="al-view" aria-labelledby="al-view-title" ref={dialogRef} onClose={close} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="al-view-head"><b id="al-view-title">{title}</b><button type="button" aria-label="Close" onClick={close}><Icon name="x" /></button></div>
      <div id="al-view-body" ref={bodyRef}>{body}</div>
    </dialog>
  );
}
