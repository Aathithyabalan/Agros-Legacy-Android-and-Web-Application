import React, { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import PageTop from './PageTop';
import { EXAM_PAPERS } from './examPapers';
import { EXAM_PLANS } from './planContent';
import { savedSession } from '../hooks/useExamSession';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import { PERIODS, overallBoard, spreadOf, testBoard } from '../utils/leaderboard';
import { resultOf } from '../utils/examResult';
import { marksText } from '../utils/practiceScore';
import { assetUrl } from '../utils/assetUrl';
import './RankingPage.css';

const TONES = ['sun', 'green', 'blue', 'peach'];
const toneOf = (row) => TONES[(row.key === 'you' ? 0 : row.key) % TONES.length];

const Pills = ({ label, options, value, onPick }) => (
  <div className="al-rank-pills" role="group" aria-label={label}>
    {options.map(([key, text]) => <button key={key} type="button" aria-pressed={key === value} onClick={() => onPick(key)}>{text}</button>)}
  </div>
);

const Crown = () => (
  <svg className="al-rank-crown" viewBox="0 0 48 32" aria-hidden="true"><path d="M4 28L2 6l13 10L24 2l9 14L46 6l-2 22Z" /></svg>
);

// The hills the podium stands on
const Hills = () => (
  <svg className="al-rank-hills" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
    <path className="al-rank-hill-back" d="M0 90C180 20 340 40 520 80S900 130 1200 40V160H0Z" />
    <path className="al-rank-hill-front" d="M0 130C220 70 420 110 640 120S1000 70 1200 110V160H0Z" />
  </svg>
);

// First, second and third on three steps of a field, the first in the middle
function Podium({ rows }) {
  return (
    <ol className="al-rank-podium">
      {rows.map((row, i) => (
        <li key={row.key} className={`al-rank-winner al-rank-winner-${i + 1}`}>
          {i === 0 && <Crown />}
          <span className={`al-rank-face al-tone-${['sun', 'blue', 'peach'][i]}`} aria-hidden="true">{row.name[0]}<i>{i + 1}</i></span>
          <b>{row.name}</b>
          <small>{row.town}</small>
          <span className="al-rank-score">{marksText(row.points)}</span>
          <span className="al-rank-block"><em>{row.rank}</em></span>
        </li>
      ))}
    </ol>
  );
}

// Every student has a lane: the longer the bar, the closer to the first
function Lanes({ rows, best, overall }) {
  return (
    <ol className="al-rank-lanes">
      {rows.map((row) => (
        <li key={row.key} className={row.you ? 'al-rank-lane al-is-you' : 'al-rank-lane'}>
          <span className="al-rank-no"><span className="al-sr-only">Rank </span>{row.rank}</span>
          <span className={`al-rank-dot al-tone-${toneOf(row)}`} aria-hidden="true">{row.name[0]}</span>
          <span className="al-rank-who"><b>{row.name}</b><small>{row.town}{overall && ` · ${row.tests} tests · ${row.average}% average`}</small></span>
          <i aria-hidden="true" className={`al-rank-track al-tone-${toneOf(row)} al-pct-${Math.max(0, Math.round((row.points / best) * 100))}`} />
          <span className="al-rank-points"><b>{marksText(row.points)}</b><small>{overall ? 'points' : 'marks'}</small></span>
        </li>
      ))}
    </ol>
  );
}

// Rankings (al-rank-*): all tests together, or one test. Sample students until there is a server.
export default function RankingPage() {
  const asked = new URLSearchParams(window.location.search).get('test');
  const paper = EXAM_PAPERS[asked && Object.hasOwn(EXAM_PAPERS, asked) ? asked : SAMPLE_EXAM_ID];
  const [tab, setTab] = useState(asked ? 'test' : 'overall');
  const [period, setPeriod] = useState('month');
  const [exam, setExam] = useState(-1);
  const [all, setAll] = useState(false);

  useEffect(() => { document.title = 'Ranking | Agros Legacy'; }, []);

  const mine = useMemo(() => {
    const session = savedSession(paper);
    return session?.finishedAt ? resultOf(paper, session) : null;
  }, [paper]);
  const max = paper.questions.length * paper.marks.right;
  const overall = tab === 'overall';
  const board = overall ? overallBoard(period, exam) : testBoard(max, mine);
  const you = board.find((row) => row.you);
  // The places after the podium, and the students around you when you are further down
  const shown = all ? 50 : 10;
  const at = you ? board.indexOf(you) : -1;
  const rows = [...board.slice(3, shown), ...(at >= shown ? board.slice(Math.max(shown, at - 1), at + 2) : [])];
  const spread = overall ? null : spreadOf(board, max);
  const myBand = you ? Math.min(4, Math.max(0, Math.floor((you.points / max) * 5))) : -1;

  return (
    <div className="al-rank">
      <PageTop><a href={assetUrl('')}>← Home</a></PageTop>
      <main>
        <div className="al-rank-scene">
          <div className="al-rank-sunrise" aria-hidden="true" />
          <div className="al-rank-title">
            <h1>Toppers of the field</h1>
            <p>{overall ? 'All tests together. Write more tests and score well to move up.' : paper.title}</p>
            <Pills label="Which ranking" options={[['overall', 'Overall'], ['test', 'This test']]} value={tab} onPick={(key) => { setTab(key); setAll(false); }} />
          </div>
          <Podium rows={board.slice(0, 3)} />
          <Hills />
        </div>

        {overall && (
          <div className="al-rank-filters">
            <Pills label="Exam" options={[[-1, 'All exams'], ...EXAM_PLANS.map(({ name }, i) => [i, name])]} value={exam} onPick={setExam} />
            <Pills label="Period" options={Object.entries(PERIODS).map(([key, { label }]) => [key, label])} value={period} onPick={setPeriod} />
          </div>
        )}

        <div className="al-rank-you">
          <span className="al-rank-cup" aria-hidden="true"><Icon name="trophy" /></span>
          {you ? (
            <>
              <p><small>Your rank</small><b>{you.rank}</b> of {board.length}</p>
              <p><small>Your marks</small><b>{marksText(mine.marks)}</b> of {max}</p>
              <div className="al-rank-goal">
                <small>{you.rank <= 10 ? 'You are in the top 10' : `${marksText(board[9].points - you.points)} more marks to reach the top 10`}</small>
                <i aria-hidden="true" className={`al-pct-${you.rank <= 10 ? 100 : Math.max(0, Math.round((you.points / board[9].points) * 100))}`} />
              </div>
            </>
          ) : (
            <>
              <p>{overall ? 'Your overall rank will show here after you sign in and write tests.' : 'Write this test to see your own rank.'}</p>
              <a className="al-btn" href={examLink(paper.id)}>Write the test</a>
            </>
          )}
        </div>

        <div className={spread ? 'al-rank-cols' : undefined}>
          <div>
            <Lanes rows={rows} best={board[0].points} overall={overall} />
            <button type="button" className="al-rank-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : 'Show more students'}</button>
          </div>
          {spread && (
            <section className="al-rank-spread">
              <h2>How students scored</h2>
              <ul>
                {spread.map((count, i) => (
                  <li key={i} className={i === myBand ? 'al-rank-bar al-is-mine' : 'al-rank-bar'}>
                    <b>{count}</b>
                    <i className={`al-pct-${Math.round((count / Math.max(...spread)) * 100)}`} />
                    <span>{(max / 5) * i}–{(max / 5) * (i + 1)}</span>
                  </li>
                ))}
              </ul>
              <p>{myBand >= 0 ? 'The yellow bar is where you stand. Marks are shown below each bar.' : 'Marks are shown below each bar.'}</p>
            </section>
          )}
        </div>
        <p className="al-note">Sample students and marks. Real rankings come when accounts are connected.</p>
      </main>
    </div>
  );
}
