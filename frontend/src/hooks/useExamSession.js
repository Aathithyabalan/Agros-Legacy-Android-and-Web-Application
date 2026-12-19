import { useCallback, useEffect, useState } from 'react';
import { examReducer, readSession, secondsLeft, sectionSeconds, startSession, totalSecondsLeft } from '../utils/examSession';

const keyOf = (paper) => `al-exam-${paper.id}`;

// Private windows and full devices can refuse storage: the test then still works, but a reload starts it again
const load = (paper) => {
  try { return readSession(localStorage.getItem(keyOf(paper)), paper); } catch { return null; }
};
// For pages that only look at an attempt, such as the ranking
export const savedSession = load;
const save = (paper, session) => {
  try {
    if (session) localStorage.setItem(keyOf(paper), JSON.stringify(session));
    else localStorage.removeItem(keyOf(paper));
  } catch { /* see above */ }
};

// An attempt at a test, kept on this device: a reload carries on where it stopped and the clock keeps running meanwhile.
// When the server exists, it must keep the clock and the answers; this hook is the place to connect it.
// With keep = false (a preview) nothing is read or written, so it never touches the attempt of a student on this device.
// With live = true the attempt is running from the first moment (only used together with keep = false).
export function useExamSession(paper, keep = true, live = false) {
  const [session, setSession] = useState(() => {
    if (live) return startSession(paper, Date.now());
    const saved = keep ? load(paper) : null;
    return saved && examReducer(saved, { type: 'tick' }, Date.now());
  });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => { if (keep) save(paper, session); }, [paper, session, keep]);

  const act = useCallback((action) => setSession((s) => s && examReducer(s, action, Date.now())), []);
  const running = !!session && !session.finishedAt;

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      setNow(Date.now());
      act({ type: 'tick' });
    };
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [running, act]);

  const start = useCallback(() => {
    const time = Date.now();
    setNow(time);
    setSession(startSession(paper, time));
  }, [paper]);
  const reset = useCallback(() => setSession(null), []);

  return { session, running, left: running ? secondsLeft(session, now) : 0, total: running ? totalSecondsLeft(session, now) : 0, each: running ? sectionSeconds(session, now) : null, act, start, reset };
}
