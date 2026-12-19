import React, { useEffect, useState } from 'react';
import AuthField from './AuthField';
import AuthPlant from './AuthPlant';
import { STEPS, WAYS } from './authContent';
import { assetUrl } from '../utils/assetUrl';
import { CHECKS } from '../utils/authForm';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './AuthPage.css';

const GoogleSign = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285f4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.900h5.600a4.800 4.800 0 0 1-2.100 3.100v2.600h3.400c2-1.800 3.100-4.500 3.100-7.600z" />
    <path fill="#34a853" d="M12 22.500c2.800 0 5.200-.9 6.900-2.500l-3.400-2.600c-.9.600-2.100 1-3.500 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10.500 10.500 0 0 0 12 22.500z" />
    <path fill="#fbbc05" d="M6.200 14.100a6.300 6.300 0 0 1 0-4V7.400H2.700a10.500 10.500 0 0 0 0 9.400z" />
    <path fill="#ea4335" d="M12 5.800c1.500 0 2.900.5 4 1.500l3-3A10.400 10.400 0 0 0 2.700 7.400l3.500 2.700c.8-2.500 3.100-4.300 5.800-4.300z" />
  </svg>
);

// Log in and sign up (al-auth-*). There is no server yet: no message is sent and no account is saved, and the page says so.
export default function AuthPage({ page }) {
  const [shown, setShown] = useState(page); // 'login' or 'register', switched without loading again
  const signup = shown === 'register';
  const [way, setWay] = useState('password');
  const [step, setStep] = useState(0); // sign up: the step. Log in: 1 once a code was asked for
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState('');

  const login = WAYS[way];
  const coding = !signup && step === 1;
  const now = signup ? STEPS[step] : { fields: coding ? ['code'] : login.first, button: coding ? 'Log in' : login.send, to: coding ? login.to : undefined };
  const title = signup ? 'Sign up' : 'Log in';

  useEffect(() => {
    const before = document.title;
    document.title = `${title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [title]);

  // Temporary, until WhatsApp messages are really sent: any WhatsApp code is accepted
  const check = (name, value) => (name === 'code' && now.to === 'mobile' && value.trim() ? '' : CHECKS[name](value));

  const change = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setDone('');
    if (errors[name]) setErrors((e) => ({ ...e, [name]: check(name, value) }));
  };
  // A field is checked when it is left, but not while it is still empty
  const blur = (name) => { if (values[name]) setErrors((e) => ({ ...e, [name]: check(name, values[name]) })); };
  const go = (next) => {
    setStep(next);
    setErrors({});
    setDone('');
    setValues((v) => ({ ...v, code: '' }));
  };
  const show = (next) => {
    setShown(next);
    setWay('password');
    go(0);
    window.history.replaceState(null, '', `${assetUrl('')}?page=${next}`);
  };
  const submit = (e) => {
    e.preventDefault();
    const found = Object.fromEntries(now.fields.map((name) => [name, check(name, values[name] ?? '')]).filter(([, text]) => text));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`al-inp-${first}`).focus();
    else if (signup && step < STEPS.length - 1) go(step + 1);
    else if (!signup && !coding && login.to) go(1);
    else setDone('demo');
  };

  // The flower opens with every field filled in correctly, the finished steps included
  const all = signup ? STEPS.flatMap((s) => s.fields) : [...login.first, ...(login.to ? ['code'] : [])];
  const before = signup ? STEPS.slice(0, step).flatMap((s) => s.fields).length : coding ? login.first.length : 0;
  const filled = before + now.fields.filter((name) => values[name] && !check(name, values[name])).length;
  const grown = done === 'demo' ? 1 : filled / all.length;

  // Sign up: a leaf for each step, and a finished one leads back. Log in: a leaf for each way
  const leaves = signup
    ? STEPS.map((s, i) => ({ name: s.title, state: i < step ? 'done' : i === step ? 'now' : 'next', pick: i < step ? () => go(i) : undefined }))
    : Object.entries(WAYS).map(([key, { tab }]) => ({ name: tab, state: key === way ? 'now' : 'next', pick: () => { setWay(key); go(0); } }));

  return (
    <main className="al-auth">
      <div className="al-auth-main">
        <div className="al-auth-left">
          <div className="al-auth-head">
            <a className="al-auth-home" href={assetUrl('')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" /></svg>Home</a>
            <h1 className="al-sr-only">{title}</h1>
          </div>
          <p className="al-auth-motto">Small seeds. <span>Big dreams.</span></p>
          <AuthPlant label={signup ? 'Sign up steps' : 'Log in with'} leaves={leaves} grown={grown} />
        </div>
        <div className="al-auth-right">
          <form className="al-auth-form" noValidate onSubmit={submit}>
            <a className="al-auth-logo" href={assetUrl('')}><img src={assetUrl('images/logo-wide-clear.png')} width="2033" height="438" alt="Agros Legacy home" /></a>
            <div className={signup ? 'al-auth-switch al-is-signup' : 'al-auth-switch'} role="group" aria-label="Log in or sign up">
              <button type="button" aria-pressed={!signup} onClick={() => show('login')}>Log in</button>
              <button type="button" aria-pressed={signup} onClick={() => show('register')}>Sign up</button>
            </div>
            {(!signup || step === 0) && <button type="button" className="al-auth-google" onClick={() => setDone('google')}><GoogleSign />Continue with Google</button>}
            {!signup && (
              <div className={`al-auth-switch al-auth-ways al-is-${way}`} role="group" aria-label="Log in with">
                {Object.entries(WAYS).map(([key, { tab }]) => <button key={key} type="button" aria-pressed={key === way} onClick={() => { setWay(key); go(0); }}>{tab}</button>)}
              </div>
            )}
            {signup && <p className="al-auth-step">Step {step + 1} of {STEPS.length}: <b>{now.title}</b></p>}
            {now.to && <p className="al-auth-told">Code for {now.to === 'mobile' ? `+91 ${values.mobile}` : values.email}. This is a demo: nothing is sent, so type {now.to === 'mobile' ? 'any digits' : 'any 6 digits'}. <button type="button" onClick={() => go(step - 1)}>Change</button></p>}
            {now.fields.map((name) => <AuthField key={`${way}-${step}-${name}`} name={name} value={values[name] ?? ''} error={errors[name]} onChange={change} onBlur={blur} />)}
            <button type="submit" className="al-btn al-auth-go">{now.button}</button>
            <p className="al-auth-note" role="status">{done && <>{done === 'google' ? 'Google is not connected yet.' : 'This is a demo, so nothing was saved.'} <a href={examLink(SAMPLE_EXAM_ID)}>Try a free test</a></>}</p>
          </form>
        </div>
      </div>
    </main>
  );
}
