import React, { useMemo, useState } from 'react';
import Icon from './Icon';
import PageTop from './PageTop';
import ExamPalette from './ExamPalette';
import NavigatorSign from './NavigatorSign';
import { ExamSolution } from './ExamQuestion';
import { ScoreGlass, RankPodium, RankWreath, SectionBars, TimeBars } from './ResultCharts';
import QuestionField, { FieldKey, RUNNING_SHAPES, Shape, labelOf } from './QuestionField';
import { marksText } from '../utils/practiceScore';
import { durationText, guessAdvice, outcomeOf, resultOf } from '../utils/examResult';
import { stateOf } from '../utils/examSession';
import { rankOf, sampleMarks } from '../utils/examRank';
import { rankingLink } from '../utils/pageLink';
import { VIOLATIONS } from '../utils/violations';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './ExamResult.css';

const FILTERS = {
  all: { label: 'All', has: () => true },
  right: { label: 'Right', has: (x) => x.outcome === 'right' },
  wrong: { label: 'Wrong', has: (x) => x.outcome === 'wrong' },
  skipped: { label: 'Not answered', has: (x) => x.outcome === 'skipped' },
  marked: { label: 'Marked for review', has: (x) => x.marked },
};

// A figure in the table: coloured when it counts for something, faint when it is nothing
const Tag = ({ kind, value, sign }) => <span className={value ? `al-result-tag al-is-${kind}` : 'al-result-tag'}>{sign && value > 0 ? '+' : ''}{marksText(value)}</span>;

// The places a student climbs through, one after another
const MILESTONES = [150, 100, 50, 10, 3];

// A small drawing for each violation
const DRAWINGS = {
  away: 'M4 9h10v11H4zM10 4h10v11h-3',
  exits: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
  shots: 'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z',
  clicks: 'M12 3a6 6 0 0 0-6 6v6a6 6 0 0 0 12 0V9a6 6 0 0 0-6-6zM12 3v8M6 11h12',
};
const TONES = ['sun', 'blue', 'green', 'peach'];

// The result (al-result-*): marks, what the answers marked for review were worth, subjects, and every answer explained
export default function ExamResult({ paper, session, onAgain }) {
  const [filter, setFilter] = useState('all');
  const [picking, setPicking] = useState(false); // the list of filters on a phone
  const phone = useMediaQuery('(max-width: 720px)');
  const [tab, setTab] = useState('result');
  const [at, setAt] = useState(0); // the question open in the solutions
  const [view, setView] = useState('one'); // solutions one at a time, or 'all' of them down the page
  const [navOpen, setNavigator] = useState(true); // the question navigator beside the solutions, open or closed
  const [only, setOnly] = useState(null); // the navigator shows only the questions in this state
  const result = useMemo(() => resultOf(paper, session), [paper, session]);
  const others = useMemo(() => sampleMarks(result.max), [result.max]);
  const place = rankOf(result.marks, others);
  // Outside the top three the card shows the next place to reach, and the marks it takes
  const goal = MILESTONES.find((g) => g < place.rank);
  const target = goal && [...others].sort((x, y) => y - x)[goal - 1];
  const items = paper.questions.map((_, index) => ({ index, outcome: outcomeOf(paper, session, index), pick: session.picks[index], marked: !!session.marked[index] }));
  const states = items.map((x) => x.outcome);
  const times = items.map((x) => Math.round((session.spent[x.index] ?? 0) / 1000));
  const tried = result.right + result.wrong;
  const accuracy = tried ? Math.round((result.right / tried) * 100) : 0;
  const weakest = result.subjects.reduce((low, x) => (x.right / x.count < low.right / low.count ? x : low));
  const [stats, setStats] = useState(false);
  // The same shapes as the question navigator of the test
  const shapes = items.map((x) => stateOf(session, x.index));
  const rows = RUNNING_SHAPES.map((shape) => {
    const mine = states.filter((_, i) => shapes[i] === shape);
    const right = mine.filter((x) => x === 'right').length;
    const wrong = mine.filter((x) => x === 'wrong').length;
    return { shape, count: mine.length, right, wrong, marks: right * paper.marks.right - wrong * paper.marks.wrong };
  });

  const open = (name) => (event) => {
    event?.preventDefault();
    setTab(name);
    window.scrollTo(0, 0);
  };

  const show = (index) => {
    setFilter('all');
    setAt(index);
    setTab('solutions');
    if (view === 'one') window.scrollTo(0, 0);
    // In the full list, go down to the question once it is on the page
    else requestAnimationFrame(() => {
      const el = document.getElementById(`al-result-q${index + 1}`);
      el.scrollIntoView({ block: 'start' });
      el.focus({ preventScroll: true });
    });
  };
  // Previous and Next go through the questions that the filter keeps
  const list = items.filter(FILTERS[filter].has).map((x) => x.index);
  const current = list.includes(at) ? at : list[0];
  const spot = list.indexOf(current);
  const goTo = (index) => {
    if (!list.includes(index)) setFilter('all');
    setAt(index);
  };

  return (
    <main className="al-result">
      <PageTop><a href={rankingLink(paper.id)} target="_top">Ranking</a></PageTop>

      <div className="al-result-tabs" role="group" aria-label="Page">
        {[
          ['result', 'Result', 'chart-line-up', `${marksText(result.marks)} of ${result.max} marks`],
          ['solutions', 'Solutions', 'check-circle', `${items.length} questions explained`],
        ].map(([name, label, icon, detail]) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={open(name)}>
            <Icon name={icon} />
            <span><b>{label}</b><small>{detail}</small></span>
          </button>
        ))}
      </div>

      {tab === 'result' && (
        <>
          <div className="al-result-top">
            <section className="al-result-score">
              <h1 className="al-sr-only">Your score: {marksText(result.marks)} out of {result.max}</h1>
              <ScoreGlass marks={result.marks} max={result.max} />
              <div>
                <h2>{paper.title}</h2>
                <p>{durationText(result.seconds)} · {accuracy}% accuracy</p>
                <dl>
                  <div className="al-result-won"><dt>{result.right} right</dt><dd>+{marksText(result.right * paper.marks.right)} <small>marks</small></dd></div>
                  <div className="al-result-lost"><dt>{result.wrong} wrong</dt><dd>−{marksText(result.wrong * paper.marks.wrong)} <small>marks</small></dd></div>
                  <div><dt>{result.skipped} not answered</dt><dd>0 <small>marks</small></dd></div>
                </dl>
                <div className="al-result-acts">
                  <a className="al-btn al-result-main" href="#al-result-answers" onClick={open('solutions')}>See answers</a>
                  <button type="button" className="al-btn al-result-again" onClick={onAgain}><Icon name="arrow-counter-clockwise" />Try again</button>
                </div>
              </div>
            </section>
            <a className="al-result-rank" href={rankingLink(paper.id)} target="_top">
              <h2>Your rank <small>sample</small></h2>
              <div className="al-result-standing">
                <RankWreath rank={place.rank} total={place.total} />
                {place.rank <= 3 ? <><RankPodium rank={place.rank} /><em>Full ranking →</em></> : (
                  <div className="al-result-goal">
                    <span>Next stop</span>
                    <strong>Rank {goal}</strong>
                    <span><b>{marksText(Math.max(0.25, target - result.marks))}</b> more marks</span>
                    <em>Full ranking →</em>
                  </div>
                )}
              </div>
              <ol className="al-result-trail" aria-label="Milestones">
                {MILESTONES.map((step) => <li key={step} className={`al-result-step${place.rank <= step ? ' al-is-done' : step === goal ? ' al-is-next' : ''}`}><i aria-hidden="true" />{step === 3 ? 'Top 3' : `Top ${step}`}</li>)}
              </ol>
            </a>
          </div>

          <section className="al-result-part">
            <h2>Section by section</h2>
            <div className="al-result-sections">
              <SectionBars subjects={result.subjects} />
              <div>
            <table className="al-result-table al-result-symbols">
              <thead>
                <tr><th scope="col">Section</th><th scope="col">Right</th><th scope="col">Wrong</th><th scope="col">Not answered</th><th scope="col">Marks</th><th scope="col" className="al-result-wide">Time</th></tr>
              </thead>
              <tbody>
                {result.subjects.map((s) => (
                  <tr key={s.id}>
                    <th scope="row"><span><i aria-hidden="true" className={`al-tone-${s.tone}`} />{s.name}</span></th>
                    <td><Tag kind="right" value={s.right} /></td>
                    <td><Tag kind="wrong" value={s.wrong} /></td>
                    <td>{s.skipped}</td>
                    <td><b>{marksText(s.marks)} <small>/ {s.count * paper.marks.right}</small></b><i aria-hidden="true" className={`al-result-share al-pct-${Math.max(0, Math.round((s.marks / (s.count * paper.marks.right)) * 100))}`} /></td>
                    <td className="al-result-wide">{durationText(s.seconds)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><th scope="row">Total</th><td>{result.right}</td><td>{result.wrong}</td><td>{result.skipped}</td><td>{marksText(result.marks)} / {result.max}</td><td className="al-result-wide">{durationText(result.seconds)}</td></tr>
              </tfoot>
            </table>
            <p className="al-result-advice">Study next: {weakest.name} ({weakest.right} of {weakest.count} right).</p>
              </div>
            </div>
          </section>

          <div className="al-result-field">
            <h2>Your questions</h2>
            <div className="al-result-keys">
              <FieldKey states={shapes} show={RUNNING_SHAPES} />
              <p><i aria-hidden="true" className="al-result-line-key al-is-right" />Right<i aria-hidden="true" className="al-result-line-key al-is-wrong" />Wrong</p>
            </div>
            <QuestionField paper={paper} states={shapes} outcomes={states} onPick={show} label="Go to an answer" cards />
            <button type="button" className="al-result-toggle" aria-expanded={stats} aria-controls="al-result-stats" onClick={() => setStats(!stats)}>
              {stats ? 'Hide the table' : 'Show the table'}<span aria-hidden="true" />
            </button>
            {stats && (
              <div id="al-result-stats" className="al-result-stats">
                <table className="al-result-table al-result-symbols">
                  <thead><tr><th scope="col">Symbol</th><th scope="col">Questions</th><th scope="col">Right</th><th scope="col">Wrong</th><th scope="col">Marks</th></tr></thead>
                  <tbody>
                    {rows.map(({ shape, count, right, wrong, marks }) => (
                      <tr key={shape}>
                        <th scope="row"><span><Shape state={shape} />{labelOf(shape)}</span></th>
                        <td><b>{count}</b><i aria-hidden="true" className={`al-result-share al-pct-${Math.round((count / paper.questions.length) * 100)}`} /></td>
                        <td><Tag kind="right" value={right} /></td>
                        <td><Tag kind="wrong" value={wrong} /></td>
                        <td><Tag kind={marks > 0 ? 'right' : 'wrong'} value={marks} sign /></td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot><tr><th scope="row">Total</th><td>{paper.questions.length}</td><td>{result.right}</td><td>{result.wrong}</td><td>{marksText(result.marks)}</td></tr></tfoot>
                </table>
                <p className="al-result-advice">{guessAdvice(result.marked)}</p>
              </div>
            )}
          </div>

          <section className="al-result-part al-result-time">
            <h2>Time on each question</h2>
            <TimeBars paper={paper} times={times} states={states} onPick={show} />
          </section>

          <section className="al-result-part">
            <h2>Violations</h2>
            <ul className="al-result-violations">
              {VIOLATIONS.map(({ count, label }, i) => {
                const times = session[count] ?? 0;
                return (
                  <li key={count} className={`al-tone-${TONES[i]}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={DRAWINGS[count]} /></svg>
                    <b>{times}</b>
                    <span>{label}</span>
                    <small>{times ? 'Counted' : 'None, well done'}</small>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}

      {tab === 'solutions' && (
        <div className={`al-result-solutions${navOpen ? '' : ' al-is-wide'}`}>
          <div>
            <div className="al-result-head" id="al-result-answers">
              <h2>Solutions</h2>
              <p className="al-result-views">
                <button type="button" aria-pressed={view === 'one'} onClick={() => setView('one')}>One by one</button>
                <button type="button" aria-pressed={view === 'all'} onClick={() => setView('all')}>All questions</button>
              </p>
              {!navOpen && <button type="button" className="al-result-reopen" onClick={() => setNavigator(true)}><NavigatorSign />Question navigator</button>}
              {phone ? (
                <div className="al-result-drop" onKeyDown={(e) => { if (e.key === 'Escape') setPicking(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPicking(false); }}>
                  <button type="button" aria-expanded={picking} onClick={() => setPicking(!picking)}><span>Show: {FILTERS[filter].label}<b>{items.filter(FILTERS[filter].has).length}</b></span><Icon name="caret-right" /></button>
                  {picking && <div role="group" aria-label="Show">{Object.entries(FILTERS).map(([key, { label, has }]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => { setFilter(key); setPicking(false); }}>{label}<b>{items.filter(has).length}</b></button>)}</div>}
                </div>
              ) : (
                <div role="group" aria-label="Show">
                  {Object.entries(FILTERS).map(([key, { label, has }]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}<b>{items.filter(has).length}</b></button>)}
                </div>
              )}
            </div>
            {current == null && <p className="al-result-none">Nothing here.</p>}
            {(view === 'all' ? list : current == null ? [] : [current]).map((i) => (
              <ExamSolution key={i} full={view === 'all'} paper={paper} index={i} pick={session.picks[i]} outcome={states[i]} marked={!!session.marked[i]} seconds={times[i]} before={list[spot - 1]} after={list[spot + 1]} onGo={goTo} />
            ))}
          </div>
          {navOpen && (
            <aside aria-label="Question navigator">
              <ExamPalette paper={paper} states={shapes} current={current} canPick={() => true} only={only} onOnly={setOnly} onPick={show} onClose={() => setNavigator(false)} />
            </aside>
          )}
        </div>
      )}
    </main>
  );
}
