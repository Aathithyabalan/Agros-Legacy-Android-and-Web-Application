import React, { Suspense, lazy } from 'react';
import IconSprite from './components/IconSprite';
import LandingPage from './components/LandingPage';
import { ChatProvider } from './context/ChatContext';
import { ViewerProvider } from './context/ViewerContext';
import { readExamId } from './utils/examLink';

// The test is a separate download, fetched only when a student opens one
const ExamPage = lazy(() => import('./components/ExamPage'));

export default function App() {
  const examId = readExamId(window.location.search);
  return (
    <ViewerProvider>
      <ChatProvider>
        <IconSprite />
        {examId ? <Suspense fallback={null}><ExamPage id={examId} /></Suspense> : <LandingPage />}
      </ChatProvider>
    </ViewerProvider>
  );
}
