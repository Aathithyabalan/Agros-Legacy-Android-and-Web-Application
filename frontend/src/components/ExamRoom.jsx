import React, { useCallback, useEffect, useState } from 'react';
import ExamFinish from './ExamFinish';
import ExamQuestion from './ExamQuestion';
import ExamReady from './ExamReady';
import ExamResult from './ExamResult';
import QuestionField, { FieldKey, RUNNING_SHAPES } from './QuestionField';
import { useExamSession } from '../hooks/useExamSession';
import { LAST_MINUTES, stateOf, timeText } from '../utils/examSession';
import './ExamRoom.css';

const SIZES = ['small', 'medium', 'large'];

// The way across the sky: the sun moves from left to right as the time passes
function TimeLine({ paper, left }) {
  const total = paper.minutes * 60;
  const passed = Math.min(100, Math.round(((total - left) / total) * 100));
  return <div className={`al-test-sky al-pct-${passed}`} aria-hidden="true"><i /></div>;
}

function Running({ paper, session, left, act }) {
  const [size, setSize] = useState(1);
  const [timeHidden, setTimeHidden] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [returned, setReturned] = useState(false);
  const count = paper.questions.length;
  const ending = left <= LAST_MINUTES;
  const states = paper.questions.map((_, i) => stateOf(session, i));
  const { at } = session;

  // Leaving the page is counted, and the student is told about it on coming back
  useEffect(() => {
    const onChange = () => {
      if (document.hidden) act({ type: 'away' });
      else setReturned(true);
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, [act]);
  useEffect(() => {
    if (!returned) return undefined;
    const timer = setTimeout(() => setReturned(false), 6000);
    return () => clearTimeout(timer);
  }, [returned]);

  // Keyboard: A to D (or 1 to 4) choose, N is "Not sure", the arrows move
  useEffect(() => {
    if (finishing) return undefined;
    const { type, options } = paper.questions[at];
    const onKey = (e) => {
      if (e.target.matches('input') || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
      const key = e.key.toLowerCase();
      const option = 'abcd'.includes(key) ? 'abcd'.indexOf(key) : '1234'.indexOf(key);
      if (option >= 0 && key.length === 1 && option < (options?.length ?? 0)) act({ type: 'pick', option, many: type === 'many' });
      else if (key === 'n') act({ type: 'unsure' });
      else if (key === 'arrowright') act({ type: 'go', index: at + 1, count });
      else if (key === 'arrowleft') act({ type: 'go', index: at - 1, count });
      else return;
      e.preventDefault();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [act, at, count, finishing, paper]);

  const go = (index) => act({ type: 'go', index, count });
  const closeFinish = useCallback(() => setFinishing(false), []);

  return (
    <div className={`al-test al-ask-${SIZES[size]}${ending ? ' al-test-ending' : ''}`}>
      <header className="al-test-top">
        <b className="al-test-title">{paper.title}</b>
        <div className="al-test-size" role="group" aria-label="Text size">
          <button type="button" aria-label="Smaller text" disabled={size === 0} onClick={() => setSize(size - 1)}>A</button>
          <button type="button" aria-label="Larger text" disabled={size === SIZES.length - 1} onClick={() => setSize(size + 1)}>A</button>
        </div>
        <button type="button" className="al-test-time" aria-label={timeHidden && !ending ? 'Show the time' : `${timeText(left)} left. Press to hide`} onClick={() => setTimeHidden(!timeHidden)}>
          {timeHidden && !ending ? 'Show time' : <><b>{timeText(left)}</b> left</>}
        </button>
        <button type="button" className="al-test-finish" onClick={() => setFinishing(true)}>Finish</button>
      </header>
      <TimeLine paper={paper} left={left} />
      <main className="al-test-main"><ExamQuestion paper={paper} session={session} act={act} onFinish={() => setFinishing(true)} /></main>
      <footer className="al-test-field">
        <FieldKey states={states} show={RUNNING_SHAPES} />
        <QuestionField paper={paper} states={states} current={at} onPick={go} label="All questions" />
      </footer>
      <p className={`al-test-note${returned || ending ? ' al-is-on' : ''}`} role="status">
        {returned && 'You left the test. The clock kept running.'}
        {!returned && ending && left > LAST_MINUTES - 8 && 'Five minutes left.'}
      </p>
      {finishing && <ExamFinish paper={paper} session={session} time={timeText(left)} onClose={closeFinish} onFinish={() => act({ type: 'finish' })} onGo={(i) => { go(i); closeFinish(); }} />}
    </div>
  );
}

// A test from start to result (al-test-*). The attempt is kept on this device (hooks/useExamSession.js).
export default function ExamRoom({ paper }) {
  const { session, running, left, act, start, reset } = useExamSession(paper);

  useEffect(() => {
    const before = document.title;
    document.title = `${paper.title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [paper]);
  const stage = running ? 'running' : session ? 'done' : 'ready';
  useEffect(() => { window.scrollTo(0, 0); }, [stage]);

  if (stage === 'ready') return <ExamReady paper={paper} onStart={start} />;
  if (stage === 'done') return <ExamResult paper={paper} session={session} onAgain={reset} />;
  return <Running paper={paper} session={session} left={left} act={act} />;
}
