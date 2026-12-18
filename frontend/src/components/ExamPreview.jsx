import React, { useEffect } from 'react';
import DevicePreview from './DevicePreview';
import LandingPage from './LandingPage';
import { EXAM_PAPERS } from './examPapers';
import { examTryLink } from '../utils/examLink';

// The page behind /?preview=... : a test on every device. An address that names no test shows the home page.
export default function ExamPreview({ id }) {
  const paper = Object.hasOwn(EXAM_PAPERS, id) ? EXAM_PAPERS[id] : null;
  useEffect(() => {
    if (!paper) return undefined;
    const before = document.title;
    document.title = `Preview: ${paper.title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [paper]);
  return paper ? <main><DevicePreview src={examTryLink(id)} /></main> : <LandingPage />;
}
