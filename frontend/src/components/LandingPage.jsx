import React, { useCallback, useRef, useState } from 'react';
import ArticlesSection from './ArticlesSection';
import BottomBar from './BottomBar';
import ChatSupport from './ChatSupport';
import ClosingSection from './ClosingSection';
import ContentViewer from './ContentViewer';
import ExamsSection from './ExamsSection';
import FaqSection from './FaqSection';
import Footer from './Footer';
import HeroSection from './HeroSection';
import HowToStartSection from './HowToStartSection';
import Navbar from './Navbar';
import NumbersSection from './NumbersSection';
import OffersSection from './OffersSection';
import PreparationSection from './PreparationSection';
import ProgressSection from './ProgressSection';
import ReviewsSection from './ReviewsSection';
import StudyMaterialSection from './StudyMaterialSection';
import TestSeriesSection from './TestSeriesSection';
import UpdatesBar from './UpdatesBar';
import Welcome from './Welcome';
import { useRiseIn } from '../hooks/useRiseIn';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';

// The home page, section by section in the order they are shown
export default function LandingPage() {
  const mainRef = useRef(null);
  usePauseOffscreen(mainRef);
  useRiseIn(mainRef);
  const [plan, setPlan] = useState('series');
  const showCourses = useCallback(() => setPlan('course'), []);
  return (
    <>
      <Welcome />
      <Navbar />
      <main id="al-top" className="al-main" ref={mainRef}>
        <HeroSection />
        <UpdatesBar />
        <OffersSection onShowCourses={showCourses} />
        <ExamsSection />
        <TestSeriesSection plan={plan} onPlanChange={setPlan} />
        <StudyMaterialSection />
        <HowToStartSection />
        <PreparationSection />
        <ProgressSection />
        <NumbersSection />
        <ReviewsSection />
        <ArticlesSection />
        <ClosingSection />
        <FaqSection />
      </main>
      <Footer />
      <BottomBar />
      <ChatSupport />
      <ContentViewer />
    </>
  );
}
