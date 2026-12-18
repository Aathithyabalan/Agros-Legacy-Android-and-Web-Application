import React, { useState } from 'react';
import Icon from './Icon';
import { FieldKey, RUNNING_SHAPES } from './QuestionField';
import { assetUrl } from '../utils/assetUrl';
import './ExamReady.css';

// The instructions before a test (al-ready-*)
export default function ExamReady({ paper, onStart }) {
  const [agreed, setAgreed] = useState(false);
  const { title, minutes, questions, marks, subjects } = paper;
  const facts = [
    { tone: 'sun', value: questions.length, text: 'questions' },
    { tone: 'blue', value: minutes, text: 'minutes' },
    { tone: 'green', value: `+${marks.right}`, text: 'right answer' },
    { tone: 'peach', value: `−${marks.wrong}`, text: 'wrong answer' },
  ];
  return (
    <main className="al-ready">
      <a className="al-ready-back" href={assetUrl('')}><Icon name="caret-left" />Home</a>
      <h1>{title}</h1>
      <ul className="al-ready-facts">
        {facts.map(({ tone, value, text }) => <li key={text} className={`al-tone-${tone}`}><b>{value}</b>{text}</li>)}
      </ul>
      <div className="al-ready-cols">
        <section>
          <h2>Instructions</h2>
          <ol className="al-ready-rules">
            <li>The clock starts when you press Start test. It keeps running if you close or leave the page.</li>
            <li>When the time is over, the test is submitted by itself.</li>
            <li>Choose an answer, then press <b>Save &amp; Next</b>.</li>
            <li>Press <b>Mark for Review &amp; Next</b> to look at a question again later. If it has an answer, the answer is counted.</li>
            <li>Press <b>Clear Response</b> to remove your answer.</li>
            <li>You can open any section or question at any time.</li>
          </ol>
        </section>
        <section>
          <h2>Sections</h2>
          <ul className="al-ready-sections">
            {subjects.map(({ id, name }) => <li key={id}>{name}<span>{questions.filter((q) => q.subject === id).length} questions</span></li>)}
          </ul>
          <h2>Question palette</h2>
          <FieldKey show={RUNNING_SHAPES} />
        </section>
      </div>
      <div className="al-ready-go">
        <label><input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />I have read the instructions and I am ready.</label>
        <button type="button" className="al-btn al-ready-start" disabled={!agreed} onClick={onStart}>Start test</button>
      </div>
    </main>
  );
}
