import React, { useCallback, useEffect, useRef, useState } from 'react';
import ExamFinish from './ExamFinish';
import ExamPalette from './ExamPalette';
import ExamQuestion from './ExamQuestion';
import ExamReady from './ExamReady';
import ExamResult from './ExamResult';
import Icon from './Icon';
import { useExamSession } from '../hooks/useExamSession';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { LAST_MINUTES, stateOf, timeText } from '../utils/examSession';
import './ExamRoom.css';

const SIZES = ['small', 'medium', 'large'];

// On a phone the question palette comes in from the side
function PaletteDrawer({ onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog className="al-test-drawer" aria-label="All questions" ref={ref} onClose={onClose}>
      <button type="button" className="al-test-close" onClick={onClose}><Icon name="x" />Close</button>
      {children}
    </dialog>
  );
}

function Running({ paper, session, left, act }) {
  const [size, setSize] = useState(1);
  const [open, setOpen] = useState(null); // 'palette' (phone) or 'submit'
  const [returned, setReturned] = useState(false);
  const narrow = useMediaQuery('(max-width: 960px)');
  const count = paper.questions.length;
  const ending = left <= LAST_MINUTES;
  const states = paper.questions.map((_, i) => stateOf(session, i));
  const { at } = session;

  // The open section's tab is always in view, also when there is no room for all of them
  const tabsRef = useRef(null);
  const openSubject = paper.questions[at].subject;
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row.querySelector('[aria-current]');
    row.scrollLeft += tab.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth - tab.offsetWidth) / 2;
  }, [openSubject]);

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

  const close = useCallback(() => setOpen(null), []);
  const submit = useCallback(() => setOpen('submit'), []);
  const go = (index) => {
    act({ type: 'go', index, count });
    close();
  };
  const textSize = (
    <div className="al-test-size" role="group" aria-label="Text size">
      <button type="button" aria-label="Smaller text" disabled={size === 0} onClick={() => setSize(size - 1)}>A−</button>
      <button type="button" aria-label="Larger text" disabled={size === SIZES.length - 1} onClick={() => setSize(size + 1)}>A+</button>
    </div>
  );
  const palette = <ExamPalette paper={paper} states={states} current={at} all={narrow} onPick={go} onSubmit={submit}>{textSize}</ExamPalette>;

  return (
    <div className={`al-test al-ask-${SIZES[size]}`}>
      <header className="al-test-top">
        <nav className="al-test-tabs" aria-label="Sections" ref={tabsRef}>
          {paper.subjects.map(({ id, name, tone }) => {
            const mine = states.filter((_, i) => paper.questions[i].subject === id);
            const answered = mine.filter((s) => s === 'answered' || s === 'both').length;
            const current = openSubject === id;
            const openFirst = () => { if (!current) go(paper.questions.findIndex((q) => q.subject === id)); };
            return <button key={id} type="button" className={`al-tone-${tone}`} aria-current={current ? 'true' : undefined} aria-label={`${name}, ${answered} of ${mine.length} answered`} onClick={openFirst}>{name}<span>{answered}/{mine.length}</span></button>;
          })}
        </nav>
        <p className={`al-test-time${ending ? ' al-test-ending' : ''}`} role="timer"><span>Time left</span><b>{timeText(left)}</b></p>
        {narrow && <button type="button" className="al-test-all" aria-label="All questions" onClick={() => setOpen('palette')}><Icon name="list" /></button>}
      </header>
      <main className="al-test-main">
        <ExamQuestion paper={paper} session={session} act={act} onEnd={submit} />
        {!narrow && <aside className="al-test-side" aria-label="Question palette">{palette}</aside>}
      </main>
      <p className="al-test-note" role="status">
        {returned && 'You left the test. The clock kept running.'}
        {!returned && ending && left > LAST_MINUTES - 8 && 'Five minutes left.'}
      </p>
      {narrow && open === 'palette' && <PaletteDrawer onClose={() => setOpen((o) => (o === 'palette' ? null : o))}>{palette}</PaletteDrawer>}
      {open === 'submit' && <ExamFinish paper={paper} states={states} time={timeText(left)} onClose={close} onFinish={() => act({ type: 'finish' })} />}
    </div>
  );
}

// A test from instructions to result (al-test-*). The attempt is kept on this device (hooks/useExamSession.js).
export default function ExamRoom({ paper }) {
  const { session, running, left, act, start, reset } = useExamSession(paper);

  useEffect(() => {
    const before = document.title;
    document.title = `${paper.title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [paper]);
  const stage = running ? 'running' : session ? 'done' : 'ready';
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [stage]);

  if (stage === 'ready') return <ExamReady paper={paper} onStart={start} />;
  if (stage === 'done') return <ExamResult paper={paper} session={session} onAgain={reset} />;
  return <Running paper={paper} session={session} left={left} act={act} />;
}
