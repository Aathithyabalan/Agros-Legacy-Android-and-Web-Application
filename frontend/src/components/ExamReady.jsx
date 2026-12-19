import React, { useState } from 'react';
import Icon from './Icon';
import { useMediaQuery } from '../hooks/useMediaQuery';
import PageTop from './PageTop';
import SectionCards from './SectionCards';
import ViolationCards from './ViolationCards';
import { RUNNING_SHAPES, Shape, labelOf } from './QuestionField';
import { isTimedBySection } from '../utils/examSession';
import { marksText } from '../utils/practiceScore';
import { rankingLink } from '../utils/pageLink';
import { assetUrl } from '../utils/assetUrl';
import './ExamReady.css';

// What a student does, told as the three stages of a crop. look is a small copy of the button or clock the rule is about.
const stagesOf = (timed) => [
  {
    key: 'sow',
    name: 'Sow',
    title: 'Before you start',
    rules: [
      { look: <span className="al-ready-key al-ready-key-start">Start test</span>, head: 'The clock starts', text: 'It keeps running if you close or leave the page.' },
      { look: <span className="al-ready-key"><Icon name="corners-out" />Full screen</span>, head: 'The test fills the screen', text: 'The violations above are counted and shown at the top.' },
      { look: <span className="al-ready-key al-ready-key-time"><Icon name="timer" />00:40:00</span>, head: timed ? 'Each section has its own time' : 'One clock for the whole test', text: timed ? 'It runs only while you are in that section.' : 'Spend it on the sections as you like.' },
    ],
  },
  {
    key: 'grow',
    name: 'Grow',
    title: 'While you answer',
    rules: [
      { look: <span className="al-ready-key al-ready-key-save">Save &amp; Next ›</span>, head: 'Choose, then save', text: 'Your answer is kept and the next question opens.' },
      { look: <span className="al-ready-key al-ready-key-mark"><Icon name="flag" />Mark for Review</span>, head: 'Come back later', text: 'You stay on the question. A marked answer is still counted.' },
      { look: <span className="al-ready-key">Clear Response</span>, head: 'Change your mind', text: 'It removes your answer to this question.' },
      { look: <span className="al-ready-key al-ready-key-tab">Soil science 3/13</span>, head: 'Move freely', text: `Open any section or question at any time${timed ? ', while its section has time' : ''}.` },
    ],
  },
  {
    key: 'harvest',
    name: 'Harvest',
    title: 'At the end',
    rules: [
      { look: <span className="al-ready-key">Finish section</span>, head: 'Next section', text: 'It takes you on to the next section.' },
      { look: <span className="al-ready-key al-ready-key-submit">Submit test</span>, head: 'Hand it in', text: timed ? 'When all times are over, it is submitted by itself.' : 'When the time is over, it is submitted by itself.' },
      { look: <span className="al-ready-key al-ready-key-rank"><Icon name="trophy" />Rank</span>, head: 'See your crop', text: 'Marks, rank and every answer explained.' },
    ],
  },
];

// A seed in the soil, a young plant and a ripe one
const Stage = ({ stage }) => (
  <svg viewBox="0 0 80 80" aria-hidden="true">
    <path className="al-ready-ground" d="M6 66C24 58 56 58 74 66V72H6Z" />
    {stage === 'sow' && <ellipse className="al-ready-seed" cx="40" cy="54" rx="9" ry="7" />}
    {stage === 'grow' && <><path className="al-ready-stem" d="M40 62V34" /><path className="al-ready-leaf" d="M40 46C26 46 20 38 20 30c14 0 20 6 20 16ZM40 38c14 0 20-8 20-16-14 0-20 6-20 16Z" /></>}
    {stage === 'harvest' && <><path className="al-ready-stem" d="M40 62V24M26 62V36M54 62V36" /><g className="al-ready-seed"><ellipse cx="40" cy="18" rx="7" ry="12" /><ellipse cx="26" cy="30" rx="5" ry="9" /><ellipse cx="54" cy="30" rx="5" ry="9" /></g></>}
  </svg>
);

// The instructions before a test (al-ready-*)
export default function ExamReady({ paper, onStart }) {
  const [agreed, setAgreed] = useState(false);
  const { title, minutes, questions, marks, picture } = paper;
  const timed = isTimedBySection(paper);
  const small = useMediaQuery('(max-width: 720px)'); // no full screen there, so no rule about it
  const facts = [
    { value: questions.length, text: 'Questions' },
    { value: minutes, text: 'Minutes' },
    { value: questions.length * marks.right, text: 'Total marks' },
    { value: `+${marks.right} / −${marks.wrong}`, text: 'Right / wrong' },
  ];
  const example = { right: 10, wrong: 4 };
  return (
    <div className="al-ready">
      <PageTop><a href={assetUrl('')}>← Home</a><a href={rankingLink(paper.id)}>Ranking</a></PageTop>
      <main>
        <div className="al-ready-hero">
          {picture && <img src={assetUrl(picture)} alt="" />}
          <div>
            <p>Read this before you start</p>
            <h1>{title}</h1>
            <dl>
              {facts.map(({ value, text }) => <div key={text}><dt>{text}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>

        <SectionCards paper={paper} />
        <ViolationCards />

        <ol className="al-ready-stages">
          {stagesOf(timed).map(({ key, name, title: head, rules }, i) => (
            <li key={key} className={`al-ready-stage al-ready-${key}`}>
              <div className="al-ready-art"><Stage stage={key} /><small>Step {i + 1}</small><b>{name}</b></div>
              <div>
                <h2>{head}</h2>
                <ul>
                  {rules.filter((rule) => !(small && rule.head === 'The test fills the screen')).map((rule) => <li key={rule.head}><span aria-hidden="true">{rule.look}</span><b>{rule.head}</b><p>{rule.text}</p></li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="al-ready-duo">
          <section className="al-ready-marks">
            <h2>How marks work</h2>
            <div>
              <p><b>+{marks.right}</b>right answer</p>
              <p><b>−{marks.wrong}</b>wrong answer</p>
              <p><b>0</b>left empty</p>
            </div>
            <p>So {example.right} right and {example.wrong} wrong gives <strong>{marksText(example.right * marks.right - example.wrong * marks.wrong)} marks</strong>.</p>
          </section>
          <section className="al-ready-shapes">
            <h2>Question navigator</h2>
            <ul>{RUNNING_SHAPES.map((state) => <li key={state}><Shape state={state}>{state === 'new' ? '' : 7}</Shape>{labelOf(state)}</li>)}</ul>
          </section>
        </div>

        <div className="al-ready-go">
          <label><input type="checkbox" className="al-check" checked={agreed} onChange={() => setAgreed(!agreed)} />I have read the instructions and I am ready.</label>
          <button type="button" className="al-btn al-ready-start" disabled={!agreed} onClick={onStart}>Start test</button>
        </div>
      </main>
    </div>
  );
}
