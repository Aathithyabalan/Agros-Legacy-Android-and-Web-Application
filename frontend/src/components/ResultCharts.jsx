import React from 'react';
import { durationText } from '../utils/examResult';
import { marksText } from '../utils/practiceScore';
import './ResultCharts.css';

// The graphs of the result (al-graph-*), drawn as SVG

// The score in a round glass that fills with grain up to the share of the marks
export function ScoreGlass({ marks, max }) {
  const share = Math.min(1, Math.max(0, marks / max));
  // A little grain always shows, so that the glass never looks broken
  const level = 184 - Math.max(0.08, share) * 168;
  const wave = (lift) => `M-200 ${level + lift}q50-12 100 0t100 0t100 0t100 0t100 0V200H-200Z`;
  return (
    <svg className="al-graph-glass" viewBox="0 0 200 200" role="img" aria-label={`${marksText(marks)} out of ${max}`}>
      <clipPath id="al-graph-inside"><circle cx="100" cy="100" r="84" /></clipPath>
      <circle className="al-graph-rim" cx="100" cy="100" r="92" />
      <g clipPath="url(#al-graph-inside)">
        <path className="al-graph-wave al-graph-far" d={wave(-7)} />
        <path className="al-graph-wave" d={wave(0)} />
      </g>
      <text className="al-graph-score" x="100" y="104">{marksText(marks)}</text>
      <text x="100" y="128">out of {max} marks</text>
    </svg>
  );
}

// The rank inside a wreath of leaves
export function RankWreath({ rank, total }) {
  // Nine leaves up each side, from the bottom towards the top
  const leaves = [-1, 1].flatMap((side) => Array.from({ length: 9 }, (_, i) => ({ side, turn: side * (162 - i * 16) })));
  return (
    <svg className="al-graph-wreath" viewBox="0 0 200 200" role="img" aria-label={`Rank ${rank} of ${total}`}>
      {leaves.map(({ side, turn }) => (
        <g key={turn} transform={`rotate(${turn} 100 100)`}>
          <path d="M100 18c9-6 20-5 26 1-7 8-19 8-26-1Z" transform={side < 0 ? 'matrix(-1 0 0 1 200 0)' : undefined} />
          <path d="M100 18c-2-9 3-16 11-18 3 9-2 17-11 18Z" transform={side < 0 ? 'matrix(-1 0 0 1 200 0)' : undefined} />
        </g>
      ))}
      <circle cx="100" cy="100" r="66" />
      <text className="al-graph-place" x="100" y="112">{rank}</text>
      <text x="100" y="138">of {total}</text>
    </svg>
  );
}

// The three winning steps, shown only to a student who stands on one of them
export function RankPodium({ rank }) {
  const steps = [[2, 0, 44], [1, 80, 62], [3, 160, 30]];
  return (
    <svg className="al-graph-podium" viewBox="0 0 240 110" role="img" aria-label={`You are on the podium, at rank ${rank}`}>
      {steps.map(([place, x, height]) => (
        <g key={place} className={place === rank ? 'al-graph-step-mine' : 'al-graph-step-other'}>
          <path d={`M${x + 1} 108V${118 - height}q0-10 10-10h58q10 0 10 10V108Z`} />
          <text className="al-graph-value" x={x + 40} y={130 - height}>{place}</text>
          {place === rank && <text x={x + 40} y={100 - height}>You</text>}
        </g>
      ))}
      <path className="al-graph-floor" d="M0 109h240" />
    </svg>
  );
}

// Solid pills standing side by side, each with its figure above and its name on the stand
function Pills({ items }) {
  return (
    <figure className="al-graph-bars">
      <ul className="al-graph-groups">
        {items.map(({ id, name, tone, share, figure, says }) => {
          const y = 174 - share * 154;
          return (
            <li key={id} className={`al-tone-${tone}`}>
              <b>{figure}</b>
              <svg viewBox="0 0 60 174" role="img" aria-label={says}>
                <path className="al-graph-tube" d="M6 20a24 14 0 0 1 48 0V174H6Z" />
                {share > 0 && (
                  <g className="al-graph-liquid">
                    <path d={`M6 ${y}V174H54V${y}Z`} />
                    <ellipse className="al-graph-surface" cx="30" cy={y} rx="24" ry="8" />
                  </g>
                )}
                <path className="al-graph-gloss" d="M13 24q0-8 5-10v160h-5Z" />
                <path className="al-graph-shade" d="M44 11q10 3 10 9V174H44Z" />
              </svg>
              <span>{name}</span>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

// One pill for each section, filled as far as the share of right answers
export function SectionBars({ subjects }) {
  return <Pills items={subjects.map((s) => ({ ...s, share: s.right / s.count, figure: `${Math.round((s.right / s.count) * 100)}%`, says: `${s.name}: ${s.right} of ${s.count} right` }))} />;
}

// A stopwatch whose dial is shared out by the time of each section, a list of the sections and the two extremes
export function TimeBars({ paper, times, states, onPick }) {
  const answered = times.map((time, i) => ({ time, i })).filter(({ i }) => states[i] !== 'skipped');
  const slowest = answered.reduce((a, b) => (b.time > a.time ? b : a), answered[0]);
  const quickest = answered.reduce((a, b) => (b.time < a.time ? b : a), answered[0]);
  const total = times.reduce((sum, time) => sum + time, 0);
  const sections = paper.subjects.map((s) => ({ ...s, spent: paper.questions.reduce((sum, q, i) => (q.subject === s.id ? sum + times[i] : sum), 0) }));
  let start = 0;
  const parts = sections.map((s) => {
    const share = total ? (s.spent / total) * 100 : 0;
    const from = start;
    start += share;
    return { ...s, share, from };
  });
  const average = answered.length ? durationText(Math.round(answered.reduce((sum, x) => sum + x.time, 0) / answered.length)) : '–';

  return (
    <div className="al-graph-time">
      <svg className="al-graph-watch" viewBox="0 0 220 240" role="img" aria-label={`Total time ${durationText(total)}`}>
        <path className="al-graph-crown" d="M96 8h28v12h-28zM104 20h12v16h-12zM172 44l12-12 12 12-12 12z" />
        <circle className="al-graph-case" cx="110" cy="136" r="100" />
        <circle className="al-graph-ticks" cx="110" cy="136" r="88" pathLength="120" />
        <g transform="rotate(-90 110 136)">
          {parts.map((p) => p.share > 0 && <circle key={p.id} className={`al-graph-slice al-tone-${p.tone}`} cx="110" cy="136" r="66" pathLength="100" strokeDasharray={`${Math.max(p.share - 0.8, 0.5)} 100`} strokeDashoffset={-p.from} />)}
        </g>
        <text className="al-graph-total" x="110" y="138">{durationText(total)}</text>
        <text x="110" y="160">in all</text>
      </svg>
      <div>
        <ul>
          {parts.map((p) => (
            <li key={p.id} className={`al-tone-${p.tone}`}><i aria-hidden="true" />{p.name}<b>{durationText(p.spent)}</b><span>{Math.round(p.share)}%</span></li>
          ))}
        </ul>
        <dl>
          <div><dt>Average for an answer</dt><dd>{average}</dd></div>
          {[['Slowest', slowest], ['Quickest', quickest]].map(([name, x]) => (
            <div key={name}><dt>{name}</dt><dd>{x ? <button type="button" onClick={() => onPick(x.i)}>{durationText(x.time)}<small>Question {x.i + 1} →</small></button> : '–'}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
