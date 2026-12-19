import React, { Suspense, lazy } from 'react';
import IconSprite from './components/IconSprite';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import ConsentCard from './components/ConsentCard';
import Welcome from './components/Welcome';
import { ChatProvider } from './context/ChatContext';
import { ViewerProvider } from './context/ViewerContext';
import { readExamId, readPreviewId } from './utils/examLink';
import { readArticle } from './utils/articleLink';

// The test is a separate download, fetched only when a student opens one
const ExamPage = lazy(() => import('./components/ExamPage'));
const ExamPreview = lazy(() => import('./components/ExamPreview'));
const ArticlePage = lazy(() => import('./components/ArticlePage'));
const RankingPage = lazy(() => import('./components/RankingPage'));
const CheckoutPage = lazy(() => import('./components/CheckoutPage'));
const SuccessPage = lazy(() => import('./components/SuccessPage'));
const PrivacyPage = lazy(() => import('./components/PrivacyPage'));

// /?page=...
const PAGES = {
  login: <AuthPage page="login" />,
  register: <AuthPage page="register" />,
  ranking: <RankingPage />,
  checkout: <CheckoutPage />,
  success: <SuccessPage />,
  privacy: <PrivacyPage />,
};

export default function App() {
  const examId = readExamId(window.location.search);
  const previewId = readPreviewId(window.location.search);
  const article = readArticle(window.location.search);
  const name = new URLSearchParams(window.location.search).get('page');
  const page = (examId && <ExamPage id={examId} />) || (previewId && <ExamPreview id={previewId} />) || (article && <ArticlePage slug={article} />) || (Object.hasOwn(PAGES, name ?? '') && PAGES[name]);
  return (
    <ViewerProvider>
      <ChatProvider>
        <IconSprite />
        {/* not over the order page, which has its own flower, nor the admin's preview */}
        {!previewId && !article && name !== 'success' && <Welcome />}
        {page ? <Suspense fallback={article ? null : <Welcome wait />}>{page}</Suspense> : <LandingPage />}
        {/* not over a test, and not over the policy it links to */}
        {!examId && !previewId && name !== 'privacy' && <ConsentCard />}
      </ChatProvider>
    </ViewerProvider>
  );
}
