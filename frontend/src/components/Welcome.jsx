import React from 'react';
import Bloom from './Bloom';
import './Welcome.css';

// The loader (al-hi-*): a sunflower grows. Over a page that opens it fades by itself once the flower is out; with "wait"
// it stands underneath for a page that is still being fetched.
export default function Welcome({ wait }) {
  return (
    <div className={wait ? 'al-hi al-hi-wait' : 'al-hi'} aria-hidden="true">
      <Bloom />
    </div>
  );
}
