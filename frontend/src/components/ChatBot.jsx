import React, { useId } from 'react';
import './ChatBot.css';

// The 3D robot of the chat, with a sprout for an antenna (al-bot-*): shaded drawing, glossy top, glowing eyes. Each copy gets
// its own gradient ids, so two on one page never point at each other's definitions.
export default function ChatBot({ className }) {
  const uid = useId().replace(/:/g, '');
  const id = (name) => `al-bot-${name}-${uid}`;
  const fill = (name) => `url(#${id(name)})`;
  return (
    <span className={className} aria-hidden="true">
      <svg className="al-bot" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id={id('head')} x1="10" y1="16" x2="38" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0" className="al-bot-light" />
            <stop offset=".65" className="al-bot-leaf" />
            <stop offset="1" className="al-bot-deep" />
          </linearGradient>
          <linearGradient id={id('straw')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="al-bot-cream" />
            <stop offset=".55" className="al-bot-sun" />
            <stop offset="1" className="al-bot-gold" />
          </linearGradient>
        </defs>
        <ellipse className="al-bot-ground" cx="24" cy="45.500" rx="13" ry="2" />
        <rect x="4" y="24" width="7" height="12" rx="3.500" fill={fill('straw')} />
        <rect x="37" y="24" width="7" height="12" rx="3.500" fill={fill('straw')} />
        <rect x="8.500" y="15" width="31" height="28" rx="11" fill={fill('head')} />
        <rect x="13" y="21.500" width="22" height="15" rx="7" className="al-bot-visor" />
        <g className="al-bot-eyes">
          <rect x="17" y="25" width="4.500" height="5.500" rx="2.250" />
          <rect x="26.500" y="25" width="4.500" height="5.500" rx="2.250" />
        </g>
        <path d="M20.500 32.500c2 1.600 5 1.600 7 0" className="al-bot-smile" />
        <path d="M24 15V8" className="al-bot-stem" />
        <path d="M24 9C24 4 28 1.500 34 2C33.500 7 29.500 9.500 24 9Z" className="al-bot-sprout" />
        <path d="M24 10C23.500 6 20.500 4 16 4.500C16.500 8.500 19.500 10.500 24 10Z" className="al-bot-sprout" />
      </svg>
    </span>
  );
}
