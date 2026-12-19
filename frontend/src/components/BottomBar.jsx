import React from 'react';
import ChatBot from './ChatBot';
import Icon from './Icon';
import { useChat } from '../context/ChatContext';
import { SAMPLE_EXAM_ID, examTryLink } from '../utils/examLink';
import { rankingLink } from '../utils/pageLink';
import './BottomBar.css';

// The bar at the foot of the home page on a phone (al-dock-*): two links, the chat robot in the middle, two links
export default function BottomBar() {
  const { openChat } = useChat();
  return (
    <>
      <div className="al-dock-space" />
      <nav className="al-dock" aria-label="Quick links">
        <a href="#al-exams"><Icon name="leaf" />Exams</a>
        <a href="#al-series"><Icon name="calendar-check" />Series</a>
        <button type="button" className="al-dock-chat" onClick={openChat}><span><ChatBot className="al-dock-face" /></span>Ask</button>
        <a href={examTryLink(SAMPLE_EXAM_ID)}><Icon name="exam" />Free test</a>
        <a href={rankingLink()}><Icon name="trophy" />Ranking</a>
      </nav>
    </>
  );
}
