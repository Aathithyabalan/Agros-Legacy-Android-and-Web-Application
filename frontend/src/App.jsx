import React, { Suspense, lazy } from 'react';
import IconSprite from './components/IconSprite';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import { ChatProvider } from './context/ChatContext';
import { ViewerProvider } from './context/ViewerContext';
import { readExamId, readPreviewId } from './utils/examLink';

// The test is a separate download, fetched only when a student opens one
const ExamPage = lazy(() => import('./components/ExamPage'));
const ExamPreview = lazy(() => import('./components/ExamPreview'));

export default function App() {
  const examId = readExamId(window.location.search);
  const previewId = readPreviewId(window.location.search);
  const account = new URLSearchParams(window.location.search).get('page');
  const page = (examId && <ExamPage id={examId} />) || (previewId && <ExamPreview id={previewId} />) || ((account === 'login' || account === 'register') && <AuthPage page={account} />);
  return (
    <ViewerProvider>
      <ChatProvider>
        <IconSprite />
        {page ? <Suspense fallback={null}>{page}</Suspense> : <LandingPage />}
      </ChatProvider>
    </ViewerProvider>
  );
}
