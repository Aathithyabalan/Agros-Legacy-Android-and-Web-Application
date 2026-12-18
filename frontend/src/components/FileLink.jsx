import React from 'react';
import { useViewer } from '../context/ViewerContext';
import { assetUrl } from '../utils/assetUrl';
import { pdfOf } from './studyContent';

// One piece of study material as something to press: a PDF opens in a new tab, everything else opens in the pop-up
export default function FileLink({ kind, index, className, children }) {
  const { openFile } = useViewer();
  if (kind === 'pdf') return <a className={className} href={assetUrl(pdfOf(index))} target="_blank" rel="noopener">{children}</a>;
  return <button type="button" className={className} onClick={() => openFile(kind, index)}>{children}</button>;
}
