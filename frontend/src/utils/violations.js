// What is counted as a violation during a test. count is the name it has in the attempt (utils/examSession.js).
// A browser cannot stop or see every screenshot: only the Print Screen key is noticed. An app can block them.
export const VIOLATIONS = [
  { count: 'away', short: 'TS', label: 'Tab switch', text: 'You open another tab, window or app.' },
  { count: 'exits', short: 'FSE', label: 'Full screen exit', text: 'You leave full screen during the test.' },
  { count: 'shots', short: 'SS', label: 'Screenshot', text: 'You press the screenshot key.' },
  { count: 'clicks', short: 'RC', label: 'Right click', text: 'You right click on the test.' },
];
