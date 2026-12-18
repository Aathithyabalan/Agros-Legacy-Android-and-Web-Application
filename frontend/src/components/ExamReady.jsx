import React from 'react';
import Icon from './Icon';
import { assetUrl } from '../utils/assetUrl';
import { FieldKey, RUNNING_SHAPES } from './QuestionField';
import './ExamReady.css';

// Before the test starts (al-ready-*): what is in it and how it works, on one page
export default function ExamReady({ paper, onStart }) {
  const { title, minutes, questions, marks, subjects } = paper;
  const facts = [
    { tone: 'sun', value: questions.length, text: 'questions' },
    { tone: 'blue', value: minutes, text: 'minutes' },
    { tone: 'green', value: `+${marks.right}`, text: 'for a right answer' },
    { tone: 'peach', value: `−${marks.wrong}`, text: 'for a wrong answer' },
  ];
  return (
    <main className="al-ready">
      <div className="al-ready-photo"><img src={assetUrl('images/rice-field.jpg')} alt="" /></div>
      <div className="al-ready-text">
        <a className="al-ready-back" href={assetUrl('')}><Icon name="caret-left" />Home</a>
        <h1>{title}</h1>
        <p className="al-ready-subjects">{subjects.map((s) => s.name).join(', ')}.</p>
        <ul className="al-ready-facts">
          {facts.map(({ tone, value, text }) => <li key={text} className={`al-tone-${tone}`}><b>{value}</b>{text}</li>)}
        </ul>
        <ul className="al-ready-rules">
          <li><Icon name="timer" /><span><b>The clock does not stop.</b> It keeps running if you close or leave this page.</span></li>
          <li><Icon name="check-circle" /><span><b>Every answer is saved at once.</b> There is no save button. You can change answers until you finish.</span></li>
          <li><Icon name="flag" /><span><b>Press “Not sure” when you guess.</b> Your result will show if guessing helped you.</span></li>
        </ul>
        <div className="al-ready-shapes"><b>Each question has a shape</b><FieldKey show={RUNNING_SHAPES} /></div>
        <button type="button" className="al-btn al-ready-start" onClick={onStart}>Start test<Icon name="arrow-right" /></button>
      </div>
    </main>
  );
}
