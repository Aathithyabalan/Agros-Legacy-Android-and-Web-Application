import React, { useState } from 'react';
import { FIELDS, STATES } from './authContent';
import './AuthField.css';

// Our own list of states, in place of the browser's
function StatePicker({ id, value, invalid, onPick }) {
  const [open, setOpen] = useState(false);
  const pick = (state) => {
    onPick(state);
    setOpen(false);
    document.getElementById(id).focus();
  };
  return (
    <div className="al-inp-pick" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" id={id} className="al-inp-box al-inp-chosen" aria-expanded={open} data-invalid={invalid || undefined} onClick={() => setOpen(!open)}>{value || 'Choose your state'}</button>
      {open && (
        <ul className="al-inp-list">
          {STATES.map((state) => <li key={state}><button type="button" aria-pressed={state === value} onClick={() => pick(state)}>{state}</button></li>)}
        </ul>
      )}
    </div>
  );
}

// Digits only, ten at most. A number pasted with +91 in front loses the 91.
const tenDigits = (text) => {
  const digits = text.replace(/\D/g, '');
  return (digits.length > 10 && digits.startsWith('91') ? digits.slice(2) : digits).slice(0, 10);
};

// A number typed into one box for each digit. One real input lies over the boxes, so typing,
// pasting, deleting and the phone's own code filling all work as in any field.
function DigitCells({ count, value = '', onDigits, ...input }) {
  const type = (text) => onDigits(text.replace(/\D/g, '').slice(0, count));
  const toEnd = (e) => e.target.setSelectionRange(e.target.value.length, e.target.value.length);
  return (
    <div className={`al-inp-cells al-inp-cells-${count}`}>
      <input inputMode="numeric" {...input} type="text" value={value} onChange={(e) => type(e.target.value)} onSelect={toEnd} />
      {Array.from({ length: count }, (_, i) => <span key={i} aria-hidden="true" className={i === Math.min(value.length, count - 1) ? 'al-inp-cell al-is-next' : 'al-inp-cell'}>{value[i]}</span>)}
    </div>
  );
}

// One labelled field with its message (al-inp-*)
export default function AuthField({ name, value, error, onChange, onBlur }) {
  const [shown, setShown] = useState(false);
  const { label, type = 'text', cells, ...rest } = FIELDS[name];
  const id = `al-inp-${name}`;
  const secret = type === 'password';
  return (
    <div className={`al-inp al-inp-${name}`}>
      <label htmlFor={id}>{label}</label>
      {name === 'state' ? <StatePicker id={id} value={value} invalid={!!error} onPick={(state) => onChange(name, state)} /> : cells ? (
        <div className="al-inp-row">
          <DigitCells {...rest} count={cells} id={id} name={name} value={value} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onDigits={(digits) => onChange(name, digits)} onBlur={() => onBlur(name)} />
        </div>
      ) : (
        <div className="al-inp-box">
          {name === 'mobile' && <b aria-hidden="true">+91</b>}
          <input {...rest} id={id} name={name} type={secret && shown ? 'text' : type} value={value} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onChange={(e) => onChange(name, name === 'mobile' ? tenDigits(e.target.value) : e.target.value)} onBlur={() => onBlur(name)} />
          {secret && <button type="button" aria-pressed={shown} aria-label="Show password" onClick={() => setShown(!shown)}>{shown ? 'Hide' : 'Show'}</button>}
        </div>
      )}
      {error && <p className="al-inp-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}
