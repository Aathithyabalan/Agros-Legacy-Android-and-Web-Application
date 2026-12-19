import React, { useRef } from 'react';
import Icon from './Icon';
import SunflowerTile from './SunflowerTile';
import { useRevealOnce } from '../hooks/useRevealOnce';
import './ProgressSection.css';

// Sample ranks and marks: real ones come from the server
const PODIUM = [
  { place: 1, look: 'first', label: '1st', initials: 'KR', name: 'Karthik R.', marks: '98.2%' },
  { place: 2, look: 'second', label: '2nd', initials: 'MS', name: 'Meera S.', marks: '97.8%' },
  { place: 3, look: 'third', label: '3rd', initials: 'AK', name: 'Aravind K.', marks: '97.5%' },
];
const NEXT_RANKS = [
  { place: 4, initials: 'NP', name: 'Nithya P.', marks: '96.9%' },
  { place: 5, initials: 'DM', name: 'Dinesh M.', marks: '96.4%' },
  { place: 6, initials: 'HV', name: 'Harini V.', marks: '95.8%' },
  { place: 7, initials: 'SG', name: 'Saravanan G.', marks: '95.6%' },
];
const SUBJECTS = [
  { name: 'Agronomy', percent: 82, icon: 'leaf' },
  { name: 'Soil science', percent: 75, icon: 'flask' },
  { name: 'Genetics', percent: 70, icon: 'dna' },
  { name: 'Entomology', percent: 64, icon: 'bug' },
];
const NUMBERS = [
  { icon: 'check-circle', value: '32', label: 'Tests taken' },
  { icon: 'timer', value: '48 h', label: 'Practice time' },
  { icon: 'trophy', value: '82%', label: 'Average marks' },
];

const RankTile = () => (
  <div className="al-prog-tile al-prog-rank">
    <div className="al-prog-rank-head"><Icon name="trophy" /><div><h3>Top students</h3><p>Best marks across all students</p></div><span className="al-prog-pill">This month</span></div>
    <div className="al-prog-podium">
      {PODIUM.map(({ place, look, label, initials, name, marks }) => (
        <div key={place} className={`al-prog-place al-prog-${look}`}>
          <span className="al-prog-face">
            {place === 1 && <svg className="al-prog-crown" aria-hidden="true"><use href="#al-i-crown" /></svg>}
            <span className="al-avatar">{initials}</span>
          </span>
          <div><i>{label}</i><b>{name}</b></div>
          <em>{marks}</em>
        </div>
      ))}
    </div>
    <ol className="al-prog-rank-list" start={4}>
      {NEXT_RANKS.map(({ place, initials, name, marks }) => <li key={place}><span>{place}</span><span className="al-avatar">{initials}</span><b>{name}</b><em>{marks}</em></li>)}
    </ol>
    <small>Sample ranks</small>
  </div>
);

const SubjectsTile = () => (
  <div className="al-prog-tile al-prog-bars">
    <h3>Know your weak subjects</h3>
    <dl>
      {SUBJECTS.map(({ name, percent, icon }) => <div key={name}><Icon name={icon} /><dt>{name}</dt><dd>{percent}%</dd><i className={`al-pct-${percent}`} /></div>)}
    </dl>
    <small>Example marks of one student</small>
  </div>
);

const AnalyticsTile = () => (
  <div className="al-prog-tile al-prog-stats">
    <h3>Your analytics</h3>
    <div className="al-prog-numbers">
      {NUMBERS.map(({ icon, value, label }) => <div key={label}><Icon name={icon} /><strong>{value}</strong><small>{label}</small></div>)}
    </div>
    <svg className="al-prog-chart" viewBox="0 0 320 130" role="img" aria-label="Marks went up from 62% to 82% over the last 30 days">
      <defs><linearGradient id="al-prog-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a7d52" stopOpacity=".28" /><stop offset="1" stopColor="#0a7d52" stopOpacity="0" /></linearGradient></defs>
      <g className="al-prog-chart-grid"><path d="M0 20H320M0 55H320M0 90H320M0 125H320" /></g>
      <path className="al-prog-chart-area" d="M8 113L58 103L108 80L158 89L208 66L258 72L304 50V125H8Z" fill="url(#al-prog-chart-fill)" />
      <path className="al-prog-chart-line" pathLength="1" d="M8 113L58 103L108 80L158 89L208 66L258 72L304 50" />
      <g className="al-prog-chart-points"><circle cx="8" cy="113" r="4" /><circle cx="58" cy="103" r="4" /><circle cx="108" cy="80" r="4" /><circle cx="158" cy="89" r="4" /><circle cx="208" cy="66" r="4" /><circle cx="258" cy="72" r="4" /></g>
      <circle className="al-prog-chart-ping" cx="304" cy="50" r="6" /><circle className="al-prog-chart-last" cx="304" cy="50" r="6" />
      <g className="al-prog-chart-badge"><rect x="270" y="14" width="44" height="24" rx="8" /><text x="292" y="31">82%</text></g>
    </svg>
    <small>Last 30 days, example</small>
  </div>
);

// "See your progress" (al-prog-*): four tiles. The top three, bars and chart rise in when the section scrolls into view.
export default function ProgressSection() {
  const sectionRef = useRef(null);
  const reveal = useRevealOnce(sectionRef, 0.15);
  return (
    <section id="al-progress" className={reveal === 'waiting' ? 'al-is-pre' : undefined} ref={sectionRef}>
      <div className="al-section-head"><h2>See your progress</h2></div>
      <div className="al-prog-bento"><SunflowerTile /><RankTile /><SubjectsTile /><AnalyticsTile /></div>
    </section>
  );
}
