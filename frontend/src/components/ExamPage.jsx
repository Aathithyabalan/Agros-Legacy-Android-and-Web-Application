import React from 'react';
import ExamRoom from './ExamRoom';
import LandingPage from './LandingPage';
import { EXAM_PAPERS } from './examPapers';

// The page behind /?exam=... An address that names no test shows the home page.
export default function ExamPage({ id }) {
  const paper = Object.hasOwn(EXAM_PAPERS, id) ? EXAM_PAPERS[id] : null;
  return paper ? <ExamRoom paper={paper} /> : <LandingPage />;
}
