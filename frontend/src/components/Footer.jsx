import React from 'react';
import Icon from './Icon';
import PhotoCredits from './PhotoCredits';
import { useChat } from '../context/ChatContext';
import './Footer.css';

const COLUMNS = [
  { title: 'Exams', links: [['TNPSC', '#al-exams'], ['ICAR', '#al-exams'], ['IBPS AFO', '#al-exams'], ['NABARD', '#al-exams']] },
  { title: 'Learn', links: [['Test series and courses', '#al-series'], ['Practice test', '#al-try'], ['Study material', '#al-study'], ['Articles', '#al-articles'], ['Progress', '#al-progress']] },
  { title: 'Help', links: [['How to start', '#al-how'], ['Questions', '#al-questions'], ['Reviews', '#al-reviews']] },
  { title: 'Official exam websites', links: [['TNPSC', 'https://www.tnpsc.gov.in'], ['ICAR', 'https://icar.org.in'], ['IBPS', 'https://www.ibps.in'], ['NABARD', 'https://www.nabard.org']] },
];

const FooterLink = ({ label, href }) => (href.startsWith('#')
  ? <a href={href}>{label}</a>
  : <a href={href} target="_blank" rel="noopener">{label}<Icon name="arrow-square-out" /></a>);

// The footer (al-foot-*)
export default function Footer() {
  const { openChat } = useChat();
  return (
    <footer className="al-foot">
      <div className="al-foot-top"><p>Study a little every day. We will help you reach your agriculture job.</p><button type="button" className="al-btn" onClick={openChat}><Icon name="chat-circle-dots" />Chat with us</button></div>
      <div className="al-foot-cols">
        {COLUMNS.map(({ title, links }) => <div key={title}><b>{title}</b>{links.map(([label, href]) => <FooterLink key={label} label={label} href={href} />)}</div>)}
      </div>
      <div className="al-foot-base"><span>© 2026 Agros Legacy</span><PhotoCredits /><a href="#al-top">Back to top<Icon name="arrow-up" /></a></div>
    </footer>
  );
}
