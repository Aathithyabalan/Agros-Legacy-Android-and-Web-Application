import React from 'react';
import ExamResult from './ExamResult';
import ExamRoom from './ExamRoom';
import LandingPage from './LandingPage';
import { EXAM_PAPERS } from './examPapers';
import { examTryLink, isLive, isSampleResult, isTry } from '../utils/examLink';
import { sampleAttempt } from '../utils/sampleAttempt';

// The page behind /?exam=... An address that names no test shows the home page.
export default function ExamPage({ id }) {
  const paper = Object.hasOwn(EXAM_PAPERS, id) ? EXAM_PAPERS[id] : null;
  if (paper && isSampleResult(window.location.search)) return <ExamResult paper={paper} session={sampleAttempt(paper)} onAgain={() => window.location.assign(examTryLink(id))} />;
  return paper ? <ExamRoom paper={paper} keep={!isTry(window.location.search)} live={isLive(window.location.search)} /> : <LandingPage />;
}
