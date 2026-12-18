import React, { useCallback, useEffect, useRef, useState } from 'react';
import ExamFinish from './ExamFinish';
import ExamPalette from './ExamPalette';
import ExamQuestion from './ExamQuestion';
import ExamReady from './ExamReady';
import ExamResult from './ExamResult';
import Icon from './Icon';
import MenuSign from './MenuSign';
import NavigatorSign from './NavigatorSign';
import SectionMenu from './SectionMenu';
import { useExamSession } from '../hooks/useExamSession';
import { canFullscreen, enterFullscreen, leaveFullscreen, useFullscreen } from '../hooks/useFullscreen';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { assetUrl } from '../utils/assetUrl';
import { LAST_MINUTES, stateOf, timeText } from '../utils/examSession';
import './ExamRoom.css';

const SIZES = ['small', 'medium', 'large'];

// On a phone the question palette comes up from the bottom. A press above it closes it
function PaletteDrawer({ onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog className="al-test-drawer" aria-label="Question navigator" ref={ref} onClose={onClose} onPointerDown={(e) => { if (e.clientY < ref.current.getBoundingClientRect().top) onClose(); }}>
      {children}
    </dialog>
  );
}

function Running({ paper, session, left, act }) {
  const [size, setSize] = useState(1);
  const [open, setOpen] = useState(null); // 'palette' (phone) or 'submit'
  const [notice, setNotice] = useState(null); // { text, ms }: what the student just did, told for a few seconds
  const narrow = useMediaQuery('(max-width: 960px)');
  const phone = useMediaQuery('(max-width: 720px)');
  const [side, setSide] = useState('start'); // the palette on a wide screen: 'start' (open), 'closed' or 'opened' again
  const [only, setOnly] = useState(null); // the navigator shows only the questions in this state
  const sideOpen = !narrow && side !== 'closed';
  const count = paper.questions.length;
  const ending = left <= LAST_MINUTES;
  const states = paper.questions.map((_, i) => stateOf(session, i));
  const { at } = session;

  const openSubject = paper.questions[at].subject;

  // Switching tabs and leaving full screen are counted, and the student is told about it
  useEffect(() => {
    const onChange = () => {
      if (document.hidden) act({ type: 'away' });
      else setNotice({ text: 'You left the test. This was counted, and the clock kept running.', ms: 6000 });
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, [act]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), notice.ms);
    return () => clearTimeout(timer);
  }, [notice]);
  const onExit = useCallback(() => {
    act({ type: 'exit' });
    setNotice({ text: 'You left full screen. This was counted.', ms: 6000 });
  }, [act]);
  const full = useFullscreen(onExit);

  const close = useCallback(() => setOpen(null), []);
  const submit = useCallback(() => setOpen('submit'), []);
  const go = (index) => {
    act({ type: 'go', index, count });
    close();
  };
  // Goes to the first question of the next section; after the last section, to the summary before submitting
  const finishSection = () => {
    const next = paper.questions.findIndex((q, i) => i > at && q.subject !== openSubject);
    if (next < 0) submit();
    else go(next);
  };
  const textSize = (
    <div className="al-test-size" role="group" aria-label="Text size">
      <button type="button" aria-label="Smaller text" disabled={size === 0} onClick={() => setSize(size - 1)}>A−</button>
      <button type="button" aria-label="Larger text" disabled={size === SIZES.length - 1} onClick={() => setSize(size + 1)}>A+</button>
    </div>
  );
  const palette = <ExamPalette paper={paper} states={states} current={at} only={only} onOnly={setOnly} onPick={go} onClose={narrow ? close : () => setSide('closed')} focusClose={side === 'opened'}>{narrow && textSize}</ExamPalette>;

  const openNavigator = !sideOpen && <button type="button" className="al-ask-nav" aria-label={narrow ? 'Menu: open question navigator' : 'Open question navigator'} autoFocus={!narrow} onClick={() => (narrow ? setOpen('palette') : setSide('opened'))}>{narrow ? <><MenuSign />Menu</> : <><NavigatorSign />Question navigator</>}</button>;
  const sections = paper.subjects.map(({ id, name, tone }) => {
    const mine = states.filter((_, i) => paper.questions[i].subject === id);
    return { id, name, tone, count: mine.length, answered: mine.filter((s) => s === 'answered' || s === 'both').length };
  });
  const openSection = (id) => { if (id !== openSubject) go(paper.questions.findIndex((q) => q.subject === id)); };
  // All sections are in view; on a phone, which has no room for that, they are in a list
  const tabs = phone ? <SectionMenu sections={sections} current={openSubject} onPick={openSection} /> : (
    <nav className="al-test-tabs" aria-label="Sections">
      {sections.map(({ id, name, tone, answered, count: all }) => (
        <button key={id} type="button" className={`al-tone-${tone}`} aria-current={id === openSubject ? 'true' : undefined} aria-label={`${name}, ${answered} of ${all} answered`} onClick={() => openSection(id)}><b>{name}</b> <span>{answered}/{all}</span></button>
      ))}
    </nav>
  );

  return (
    <div className={`al-test al-ask-${SIZES[size]}${sideOpen ? '' : ' al-test-wide'}`}>
      <header className="al-test-top">
        <div className="al-test-name">
          {paper.picture && <img src={assetUrl(paper.picture)} alt="" />}
          <p>{paper.title}</p>
        </div>
        <dl className="al-test-log">
          <div className={`al-tip${session.away > 0 ? ' al-test-counted' : ''}`} data-tip="Tab switches"><dt><span aria-hidden="true">TS:</span><span className="al-sr-only">Tab switches</span></dt><dd>{session.away}</dd></div>
          {canFullscreen() && <div className={`al-tip${session.exits > 0 ? ' al-test-counted' : ''}`} data-tip="Full screen exits"><dt><span aria-hidden="true">FSE:</span><span className="al-sr-only">Full screen exits</span></dt><dd>{session.exits ?? 0}</dd></div>}
        </dl>
        {canFullscreen() && !full && <button type="button" className="al-test-full al-tip" aria-label="Go to full screen" data-tip="Go to full screen" onClick={enterFullscreen}><Icon name="corners-out" /></button>}
        <p className={`al-test-time${ending ? ' al-test-ending' : ''}`} role="timer"><span>Time left</span><b>{timeText(left)}</b></p>
        <button type="button" className="al-test-submit" onClick={submit}>Submit<span> test</span></button>
      </header>
      <main className="al-test-main">
        <ExamQuestion paper={paper} session={session} act={act} onEnd={submit} onMark={(i) => setNotice({ text: `Question ${i + 1} is marked for review.`, ms: 2500 })} onFinishSection={finishSection} navigator={openNavigator} textSize={!narrow && textSize}>{tabs}</ExamQuestion>
      </main>
      {sideOpen && <aside className="al-test-side" aria-label="Question navigator">{palette}</aside>}
      <p className="al-test-note" role="status">
        {notice?.text}
        {!notice && ending && left > LAST_MINUTES - 8 && 'Five minutes left.'}
      </p>
      {narrow && open === 'palette' && <PaletteDrawer onClose={() => setOpen((o) => (o === 'palette' ? null : o))}>{palette}</PaletteDrawer>}
      {open === 'submit' && <ExamFinish paper={paper} states={states} time={timeText(left)} onClose={close} onFinish={() => act({ type: 'finish' })} />}
    </div>
  );
}

// A test from instructions to result (al-test-*). The attempt is kept on this device (hooks/useExamSession.js),
// but not with keep={false}, for a preview.
export default function ExamRoom({ paper, keep = true }) {
  const { session, running, left, act, start, reset } = useExamSession(paper, keep);

  useEffect(() => {
    const before = document.title;
    document.title = `${paper.title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [paper]);
  const stage = running ? 'running' : session ? 'done' : 'ready';
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [stage]);
  useEffect(() => { if (stage !== 'running') leaveFullscreen(); }, [stage]);
  const begin = () => {
    enterFullscreen();
    start();
  };

  if (stage === 'ready') return <ExamReady paper={paper} onStart={begin} />;
  if (stage === 'done') return <ExamResult paper={paper} session={session} onAgain={reset} />;
  return <Running paper={paper} session={session} left={left} act={act} />;
}
