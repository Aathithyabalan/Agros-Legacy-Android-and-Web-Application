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
import { LAST_MINUTES, LAST_SECTION_MINUTE, canOpen, openSection, shortTimeText, stateOf, timeText } from '../utils/examSession';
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

// A phone must stay in full screen: while it is out of it the test is covered. Browsers allow full screen only straight
// after a press, so the student presses to go back. The clock keeps running.
function FullscreenGate() {
  const ref = useRef(null);
  const show = () => { if (ref.current && !ref.current.open) ref.current.showModal(); };
  useEffect(show, []);
  return (
    <dialog className="al-test-gate" aria-labelledby="al-test-gate-title" ref={ref} onCancel={(e) => e.preventDefault()} onClose={show}>
      <Icon name="corners-out" />
      <h2 id="al-test-gate-title">Full screen is needed</h2>
      <p>The test is written in full screen. The clock is still running.</p>
      <button type="button" onClick={enterFullscreen}>Go back to the test</button>
    </dialog>
  );
}

// left: the seconds of the open section, or of the whole test when it has one time for all; total: of the whole test
// each: the seconds that every section has left, when they have their own time
function Running({ paper, session, left, total, each, act, live }) {
  const [size, setSize] = useState(1);
  const [open, setOpen] = useState(null); // 'palette' (phone) or 'submit'
  const [notice, setNotice] = useState(null); // { text, ms }: what the student just did, told for a few seconds
  const narrow = useMediaQuery('(max-width: 960px)');
  const phone = useMediaQuery('(max-width: 720px)');
  const [side, setSide] = useState('start'); // the palette on a wide screen: 'start' (open), 'closed' or 'opened' again
  const [only, setOnly] = useState(null); // the navigator shows only the questions in this state
  const sideOpen = !narrow && side !== 'closed';
  const timed = openSection(session); // null when the test has one time for all sections
  const lastSeconds = timed ? LAST_SECTION_MINUTE : LAST_MINUTES;
  const ending = left <= lastSeconds;
  const states = paper.questions.map((_, i) => stateOf(session, i));
  const { at } = session;

  const openSubject = paper.questions[at].subject;

  // Switching tabs and leaving full screen are counted, and the student is told about it
  useEffect(() => {
    if (live) return undefined; // the phone on the home page: looking at another tab is nothing to report there
    const onChange = () => {
      if (document.hidden) act({ type: 'away' });
      else setNotice({ text: 'You left the test. This was counted, and the clock kept running.', ms: 6000 });
    };
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, [act, live]);
  // The right button and the Print Screen key are counted too. A long press with a finger is stopped but not counted.
  useEffect(() => {
    if (live) return undefined;
    const onMenu = (e) => {
      e.preventDefault();
      if (e.pointerType === 'touch') return;
      act({ type: 'rightclick' });
      setNotice({ text: 'Right click is not allowed. This was counted.', ms: 6000 });
    };
    const onKey = (e) => {
      if (e.key !== 'PrintScreen') return;
      act({ type: 'shot' });
      setNotice({ text: 'Screenshots are not allowed. This was counted.', ms: 6000 });
    };
    document.addEventListener('contextmenu', onMenu);
    document.addEventListener('keyup', onKey);
    return () => {
      document.removeEventListener('contextmenu', onMenu);
      document.removeEventListener('keyup', onKey);
    };
  }, [act, live]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(null), notice.ms);
    return () => clearTimeout(timer);
  }, [notice]);
  // The time of a section was used up, and another one opened by itself: say so, and show all questions
  const overCount = each ? each.filter((n) => n === 0).length : 0;
  const toldCount = useRef(overCount);
  const lastName = useRef('');
  const openName = paper.subjects.find((x) => x.id === openSubject).name;
  useEffect(() => {
    const closed = lastName.current;
    lastName.current = openName;
    if (toldCount.current === overCount) return;
    toldCount.current = overCount;
    setOpen(null);
    setOnly(null);
    setNotice({ text: `The time for ${closed} is over. ${openName} is open now.`, ms: 7000 });
  }, [overCount, openName]);
  const onExit = useCallback(() => {
    act({ type: 'exit' });
    setNotice({ text: 'You left full screen. This was counted.', ms: 6000 });
  }, [act]);
  const full = useFullscreen(onExit);

  const close = useCallback(() => setOpen(null), []);
  const submit = useCallback(() => setOpen('submit'), []);
  const go = (index) => {
    act({ type: 'go', index });
    close();
  };
  // Goes to the first question of the next section; after the last section, to the summary before submitting
  const finishSection = () => {
    const next = paper.questions.findIndex((q, i) => i > at && q.subject !== openSubject && canOpen(session, i));
    if (next < 0) submit();
    else go(next);
  };
  const textSize = (
    <div className="al-test-size" role="group" aria-label="Text size">
      <button type="button" aria-label="Smaller text" disabled={size === 0} onClick={() => setSize(size - 1)}>A−</button>
      <button type="button" aria-label="Larger text" disabled={size === SIZES.length - 1} onClick={() => setSize(size + 1)}>A+</button>
    </div>
  );
  const palette = <ExamPalette paper={paper} states={states} current={at} canPick={(i) => canOpen(session, i)} only={only} onOnly={setOnly} onPick={go} onClose={narrow ? close : () => setSide('closed')} focusClose={side === 'opened'}>{narrow && textSize}</ExamPalette>;

  const openNavigator = !sideOpen && <button type="button" className="al-ask-nav" aria-label={narrow ? 'Menu: open question navigator' : 'Open question navigator'} autoFocus={!narrow} onClick={() => (narrow ? setOpen('palette') : setSide('opened'))}>{narrow ? <><MenuSign />Menu</> : <><NavigatorSign />Question navigator</>}</button>;
  const sections = paper.subjects.map(({ id, name, tone }, i) => {
    const mine = states.filter((_, i) => paper.questions[i].subject === id);
    return { id, name, tone, over: each?.[i] === 0, time: each && shortTimeText(each[i]), count: mine.length, answered: mine.filter((s) => s === 'answered' || s === 'both').length };
  });
  const toSection = (id) => { if (id !== openSubject) go(paper.questions.findIndex((q) => q.subject === id)); };
  // All sections are in view; on a phone, which has no room for that, they are in a list
  const tabs = phone ? <SectionMenu sections={sections} current={openSubject} onPick={toSection} ending={ending} /> : (
    <nav className="al-test-tabs" aria-label="Sections">
      {sections.map(({ id, name, tone, answered, count: all, over, time }) => (
        <button key={id} type="button" className={`al-tone-${tone}`} disabled={over} aria-current={id === openSubject ? 'true' : undefined} aria-label={`${name}, ${answered} of ${all} answered${over ? ', time over' : ''}`} onClick={() => toSection(id)}>
          <b>{name}</b> <span>{answered}/{all}</span>
          {time && <span className={`al-test-own${ending && id === openSubject ? ' al-test-ending' : ''}`}><Icon name={over ? 'check-circle' : 'timer'} />{over ? 'Time over' : time}</span>}
        </button>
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
        {!live && <dl className="al-test-log">
          <div className={`al-tip${session.away > 0 ? ' al-test-counted' : ''}`} data-tip="Tab switches"><dt><span aria-hidden="true">TS:</span><span className="al-sr-only">Tab switches</span></dt><dd>{session.away}</dd></div>
          {canFullscreen() && <div className={`al-tip${session.exits > 0 ? ' al-test-counted' : ''}`} data-tip="Full screen exits"><dt><span aria-hidden="true">FSE:</span><span className="al-sr-only">Full screen exits</span></dt><dd>{session.exits ?? 0}</dd></div>}
          <div className={`al-tip al-test-desk${session.shots > 0 ? ' al-test-counted' : ''}`} data-tip="Screenshots"><dt><span aria-hidden="true">SS:</span><span className="al-sr-only">Screenshots</span></dt><dd>{session.shots ?? 0}</dd></div>
          <div className={`al-tip al-test-desk${session.clicks > 0 ? ' al-test-counted' : ''}`} data-tip="Right clicks"><dt><span aria-hidden="true">RC:</span><span className="al-sr-only">Right clicks</span></dt><dd>{session.clicks ?? 0}</dd></div>
        </dl>}
        {!phone && canFullscreen() && !full && <button type="button" className="al-test-full al-tip" aria-label="Go to full screen" data-tip="Go to full screen" onClick={enterFullscreen}><Icon name="corners-out" /></button>}
        <p className={`al-test-time${total <= LAST_MINUTES ? ' al-test-ending' : ''}`} role="timer"><span>{timed ? 'Total time' : 'Time left'}</span><b>{timeText(total)}</b></p>
        {phone && <button type="button" className="al-test-end" aria-label="Finish section" onClick={finishSection}>Finish</button>}
        <button type="button" className="al-test-submit" onClick={submit}>Submit<span> test</span></button>
      </header>
      <main className="al-test-main">
        <ExamQuestion paper={paper} session={session} act={act} onEnd={submit} onFinishSection={phone ? null : finishSection} navigator={openNavigator} textSize={!narrow && textSize}>{tabs}</ExamQuestion>
      </main>
      {sideOpen && <aside className="al-test-side" aria-label="Question navigator">{palette}</aside>}
      <p className="al-test-note" role="status">
        {notice?.text}
        {!notice && ending && left > lastSeconds - 8 && (timed ? 'One minute left in this section.' : 'Five minutes left.')}
      </p>
      {narrow && open === 'palette' && <PaletteDrawer onClose={() => setOpen((o) => (o === 'palette' ? null : o))}>{palette}</PaletteDrawer>}
      {phone && !live && !full && canFullscreen() && <FullscreenGate />}
      {open === 'submit' && <ExamFinish paper={paper} states={states} time={timeText(total)} onClose={close} onFinish={() => act({ type: 'finish' })} />}
    </div>
  );
}

// A test from instructions to result (al-test-*). The attempt is kept on this device (hooks/useExamSession.js),
// but not with keep={false}, for a preview.
// With live it opens at the first question, and Try again starts over at once.
export default function ExamRoom({ paper, keep = true, live = false }) {
  const { session, running, left, total, each, act, start, reset } = useExamSession(paper, keep, live);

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
  if (stage === 'done') return <ExamResult paper={paper} session={session} onAgain={live ? start : reset} />;
  return <Running paper={paper} session={session} left={left} total={total} each={each} act={act} live={live} />;
}
