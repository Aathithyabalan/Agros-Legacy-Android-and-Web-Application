import React from 'react';
import ExamRoom from './ExamRoom';
import LandingPage from './LandingPage';
import { EXAM_PAPERS } from './examPapers';
import { isLive, isTry } from '../utils/examLink';

// The page behind /?exam=... An address that names no test shows the home page.
export default function ExamPage({ id }) {
  const paper = Object.hasOwn(EXAM_PAPERS, id) ? EXAM_PAPERS[id] : null;
  return paper ? <ExamRoom paper={paper} keep={!isTry(window.location.search)} live={isLive(window.location.search)} /> : <LandingPage />;
}
