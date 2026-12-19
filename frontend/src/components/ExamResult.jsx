import React, { useMemo, useState } from 'react';
import Icon from './Icon';
import MathText from './MathText';
import QuestionField, { FieldKey } from './QuestionField';
import QuestionMaterial, { Passage } from './QuestionMaterial';
import { assetUrl } from '../utils/assetUrl';
import { marksText } from '../utils/practiceScore';
import { durationText, guessAdvice, outcomeOf, resultOf } from '../utils/examResult';
import { rankOf, sampleMarks } from '../utils/examRank';
import './ExamResult.css';

const FILTERS = {
  all: { label: 'All', has: () => true },
  wrong: { label: 'Wrong', has: (x) => x.outcome === 'wrong' },
  skipped: { label: 'Not answered', has: (x) => x.outcome === 'skipped' },
  marked: { label: 'Marked for review', has: (x) => x.marked },
};

function directText({ right, wrong }) {
  if (wrong) return 'Read the wrong ones again.';
  return right ? 'You know these well.' : 'You did not answer any.';
}

const GuessCard = ({ tone, title, group, text }) => (
  <div className={`al-result-guess al-tone-${tone}`}>
    <h3>{title}</h3>
    <p className="al-result-big">{marksText(group.marks)}<small>{Math.abs(group.marks) === 1 ? 'mark' : 'marks'}</small></p>
    <p>{group.right} right, {group.wrong} wrong</p>
    <p>{text}</p>
  </div>
);

// An answer in words: an option, several options, a number with its unit, or a picture
function AnswerText({ question, value }) {
  if (value == null) return 'Not answered';
  if (question.type === 'number') return <MathText>{`${value}${question.unit === '%' ? '%' : ` ${question.unit ?? ''}`}`}</MathText>;
  const chosen = [].concat(value).map((i) => question.options[i]);
  return chosen[0].picture ? <img src={assetUrl(chosen[0].picture)} alt={chosen[0].alt} /> : chosen.map((option, i) => <React.Fragment key={option}>{i > 0 && ', '}<MathText>{option}</MathText></React.Fragment>);
}

function Answer({ item, question, subject }) {
  const { index, outcome, pick, marked } = item;
  return (
    <li id={`al-result-q${index + 1}`} tabIndex={-1} className={`al-result-answer al-tone-${subject.tone}`}>
      <p className="al-result-place"><b>{index + 1}</b>{subject.name}{marked && <span>Marked for review</span>}</p>
      <Passage passage={question.passage} />
      <h3><MathText>{question.text}</MathText></h3>
      <QuestionMaterial question={question} />
      <dl>
        {outcome !== 'right' && <div className={`al-result-line-${outcome}`}><dt>Your answer</dt><dd><AnswerText question={question} value={pick} /></dd></div>}
        <div className="al-result-line-right"><dt>{outcome === 'right' ? 'Your answer is right' : 'Right answer'}</dt><dd><AnswerText question={question} value={question.answer} /></dd></div>
      </dl>
      <p><MathText>{question.why}</MathText></p>
    </li>
  );
}

// The result (al-result-*): marks, what the answers marked for review were worth, subjects, and every answer explained
export default function ExamResult({ paper, session, onAgain }) {
  const [filter, setFilter] = useState('all');
  const result = useMemo(() => resultOf(paper, session), [paper, session]);
  const place = useMemo(() => rankOf(result.marks, sampleMarks(result.max)), [result]);
  const items = paper.questions.map((_, index) => ({ index, outcome: outcomeOf(paper, session, index), pick: session.picks[index], marked: !!session.marked[index] }));
  const states = items.map((x) => x.outcome);

  const show = (index) => {
    setFilter('all');
    // After the full list is back on the page
    requestAnimationFrame(() => {
      const el = document.getElementById(`al-result-q${index + 1}`);
      el.scrollIntoView({ block: 'center' });
      el.focus({ preventScroll: true });
    });
  };

  return (
    <main className="al-result">
      <header className="al-result-top"><a href={assetUrl('')} target="_top"><img src={assetUrl('images/logo-wide.png')} width="2033" height="438" alt="Agros Legacy home" /></a></header>

      <div className="al-result-hero">
        <div>
          <p>{paper.title}</p>
          <h1>You scored <em>{marksText(result.marks)}</em> of {result.max}</h1>
          <p>{result.right} right, {result.wrong} wrong, {result.skipped} not answered. You took {durationText(result.seconds)}.{session.away > 0 && ` Tab switches: ${session.away}.`}{session.exits > 0 && ` Full screen exits: ${session.exits}.`}</p>
        </div>
        <div className="al-result-rank">
          <Icon name="trophy" />
          <div>
            <p>Your rank</p>
            <p className="al-result-place-big"><b>{place.rank}</b> of {place.total}</p>
            <p>{place.betterThan > 0 ? `Better than ${place.betterThan}% of students` : 'Try again to move up'}</p>
            <small>Sample rank</small>
          </div>
        </div>
        <div className="al-result-acts"><a className="al-btn" href="#al-result-answers">See answers</a><button type="button" className="al-btn al-result-again" onClick={onAgain}><Icon name="arrow-counter-clockwise" />Try again</button></div>
      </div>

      <div className="al-result-field"><QuestionField paper={paper} states={states} onPick={show} label="Go to an answer" /><FieldKey states={states} show={['right', 'wrong', 'skipped']} /></div>

      <div className="al-result-cards">
        <GuessCard tone="green" title="Not marked for review" group={result.direct} text={directText(result.direct)} />
        <GuessCard tone="sun" title="Marked for review" group={result.marked} text={guessAdvice(result.marked)} />
        <div className="al-result-subjects">
          <h3>Your subjects</h3>
          <dl>
            {result.subjects.map((s) => (
              <div key={s.id} className={`al-tone-${s.tone}`}>
                <dt>{s.name}</dt><dd>{s.right} of {s.count}<small>{durationText(s.seconds)}</small></dd><i className={`al-pct-${Math.round((s.right / s.count) * 100)}`} />
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="al-result-head" id="al-result-answers">
        <h2>Answers</h2>
        <div role="group" aria-label="Show">
          {Object.entries(FILTERS).map(([key, { label, has }]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}<b>{items.filter(has).length}</b></button>)}
        </div>
      </div>
      <ol className="al-result-list">
        {items.filter(FILTERS[filter].has).map((item) => {
          const question = paper.questions[item.index];
          return <Answer key={item.index} item={item} question={question} subject={paper.subjects.find((s) => s.id === question.subject)} />;
        })}
      </ol>
      {!items.some(FILTERS[filter].has) && <p className="al-result-none">Nothing here.</p>}
    </main>
  );
}
