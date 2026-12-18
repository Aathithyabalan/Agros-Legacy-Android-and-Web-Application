import React from 'react';
import IconSprite from './components/IconSprite';
import LandingPage from './components/LandingPage';
import { ChatProvider } from './context/ChatContext';
import { ViewerProvider } from './context/ViewerContext';

export default function App() {
  return (
    <ViewerProvider>
      <ChatProvider>
        <IconSprite />
        <LandingPage />
      </ChatProvider>
    </ViewerProvider>
  );
}
