import React from 'react';

// The drawings of the number cards (NumbersSection.jsx): a large picture in the corner and a small line badge.

export const ExamsArt = () => (
  <svg className="al-fact-art" viewBox="4 4 112 109" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
  <defs>
  <linearGradient id="al-fact-ly1" x1="0" y1="0" x2="1" y2="1">
  <stop stopColor="#7fd0a8" stopOpacity=".75"/>
  <stop offset="1" stopColor="#7fd0a8" stopOpacity=".3"/>
  </linearGradient>
  <linearGradient id="al-fact-ly2" x1="0" y1="0" x2="1" y2="1">
  <stop stopColor="#7fd0a8" stopOpacity=".45"/>
  <stop offset="1" stopColor="#7fd0a8" stopOpacity=".16"/>
  </linearGradient>
  <linearGradient id="al-fact-ly3" x1="0" y1="0" x2="1" y2="1">
  <stop stopColor="#7fd0a8" stopOpacity=".24"/>
  <stop offset="1" stopColor="#7fd0a8" stopOpacity=".06"/>
  </linearGradient>
  </defs>
  <path transform="translate(0 50)" fill="url(#al-fact-ly3)" d="M55.500 5.500Q60 3.200 64.500 5.500L113 30.500Q118 33.500 113 36.500L64.500 61.500Q60 63.800 55.500 61.500L7 36.500Q2 33.500 7 30.500Z"/>
  <path transform="translate(0 26)" fill="url(#al-fact-ly2)" d="M55.500 5.500Q60 3.200 64.500 5.500L113 30.500Q118 33.500 113 36.500L64.500 61.500Q60 63.800 55.500 61.500L7 36.500Q2 33.500 7 30.500Z"/>
  <path transform="translate(0 2)" fill="url(#al-fact-ly1)" d="M55.500 5.500Q60 3.200 64.500 5.500L113 30.500Q118 33.500 113 36.500L64.500 61.500Q60 63.800 55.500 61.500L7 36.500Q2 33.500 7 30.500Z"/>
  </svg>
);

export const AnswersArt = () => (
  <svg className="al-fact-art" viewBox="14 2 92 117" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
  <g fill="#fff">
  <path opacity=".42" d="M34 80L22 114L37 109L46 119L58 88ZM86 80L98 114L83 109L74 119L62 88Z"/>
  <path opacity=".55" d="M105.6,48.0L104.1,51.9L101.1,55.2L99.0,58.5L99.2,62.3L100.1,66.7L99.5,70.8L96.3,73.4L91.9,74.8L88.6,76.6L86.8,79.9L85.4,84.3L82.8,87.5L78.7,88.1L74.3,87.2L70.5,87.0L67.2,89.1L63.9,92.1L60.0,93.6L56.1,92.1L52.8,89.1L49.5,87.0L45.7,87.2L41.3,88.1L37.2,87.5L34.6,84.3L33.2,79.9L31.4,76.6L28.1,74.8L23.7,73.4L20.5,70.8L19.9,66.7L20.8,62.3L21.0,58.5L18.9,55.2L15.9,51.9L14.4,48.0L15.9,44.1L18.9,40.8L21.0,37.5L20.8,33.7L19.9,29.3L20.5,25.2L23.7,22.6L28.1,21.2L31.4,19.4L33.2,16.1L34.6,11.7L37.2,8.5L41.3,7.9L45.7,8.8L49.5,9.0L52.8,6.9L56.1,3.9L60.0,2.4L63.9,3.9L67.2,6.9L70.5,9.0L74.3,8.8L78.7,7.9L82.8,8.5L85.4,11.7L86.8,16.1L88.6,19.4L91.9,21.2L96.3,22.6L99.5,25.2L100.1,29.3L99.2,33.7L99.0,37.5L101.1,40.8L104.1,44.1Z"/>
  </g>
  <circle cx="60" cy="48" r="32" fill="#6db9de"/>
  <path d="M46 49l10 10 19-21" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const HelpArt = () => (
  <svg className="al-fact-art" viewBox="13 11 94 98" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
  <defs>
  <g id="al-fact-cyc">
  <path d="M16.700 52.400A44 44 0 0 1 96 34.800" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"/>
  <path d="M103.500 46L106 27L86 41Z" fill="#fff" stroke="#fff" strokeWidth="4" strokeLinejoin="round"/>
  </g>
  </defs>
  <g opacity=".6">
  <use href="#al-fact-cyc"/>
  <use href="#al-fact-cyc" transform="rotate(180 60 60)"/>
  </g>
  <path opacity=".8" fill="#fff" d="M46 42H74A9 9 0 0 1 83 51V65A9 9 0 0 1 74 74H59L48 83V74H46A9 9 0 0 1 37 65V51A9 9 0 0 1 46 42Z"/>
  <g fill="#5fc48b">
  <circle cx="49" cy="58" r="3.600"/>
  <circle cx="60" cy="58" r="3.600"/>
  <circle cx="71" cy="58" r="3.600"/>
  </g>
  </svg>
);

export const DailyArt = () => (
  <svg className="al-fact-art" viewBox="6 5 114 113" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
  <path fill="#f98f78" fillRule="evenodd" d="M16 16H94A10 10 0 0 1 104 26V92A10 10 0 0 1 94 102H16A10 10 0 0 1 6 92V26A10 10 0 0 1 16 16ZM20 40A5 5 0 0 0 15 45V88A5 5 0 0 0 20 93H90A5 5 0 0 0 95 88V45A5 5 0 0 0 90 40Z"/>
  <path fill="#fff" opacity=".32" d="M20 40H90A5 5 0 0 1 95 45V88A5 5 0 0 1 90 93H20A5 5 0 0 1 15 88V45A5 5 0 0 1 20 40Z"/>
  <path d="M33 9V24M77 9V24" stroke="#ffb3a0" strokeWidth="15" strokeLinecap="round"/>
  <path d="M33 9V24M77 9V24" stroke="#f98f78" strokeWidth="8" strokeLinecap="round"/>
  <circle cx="92" cy="90" r="25" fill="#f27e65" stroke="#ffb3a0" strokeWidth="5"/>
  <path d="M82 91l7 7 13-15" fill="none" stroke="#fff" strokeOpacity=".92" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ExamsBadge = () => (
  <svg viewBox="0 0 24 24">
  <path d="M12 3l9 4.500-9 4.500-9-4.500ZM3 12l9 4.500 9-4.500M3 16.500L12 21l9-4.500"/>
  </svg>
);

export const AnswersBadge = () => (
  <svg viewBox="0 0 24 24">
  <path d="M12 2.800l8 2.700v6c0 5-3.400 8.200-8 9.700-4.600-1.500-8-4.700-8-9.700v-6ZM8.500 12l2.500 2.500 4.500-5"/>
  </svg>
);

export const HelpBadge = () => (
  <svg viewBox="0 0 24 24">
  <circle cx="12" cy="12" r="9"/>
  <path d="M12 6.800V12l3.500 2"/>
  </svg>
);

export const DailyBadge = () => (
  <svg viewBox="0 0 24 24">
  <rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/>
  <path d="M3.500 10h17M8 2.800V7M16 2.800V7"/>
  </svg>
);
