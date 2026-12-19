import React, { useEffect } from 'react';
import PageTop from './PageTop';
import { assetUrl } from '../utils/assetUrl';
import './PrivacyPage.css';

// Says what the site does today. It must be read again when a server, payments or messages are connected.
const PARTS = [
  ['What we keep on your device', 'Your test attempt, so that reloading the page does not lose it. Your order in this tab, to show the receipt. Your choice on the cookie card. We set no advertising or tracking cookies, and do not count visits yet.'],
  ['What you type', 'This is a preview. Names, numbers, email addresses and passwords typed into the forms are not sent to us or saved in an account. No money is taken.'],
  ['Outside services', 'The letters of the site are loaded from Google Fonts, and the site is hosted on GitHub Pages. Both see your internet address when the page loads.'],
  ['Removing it', 'Clear the site data in your browser settings to remove everything kept on your device.'],
  ['Changes', 'When accounts, payments or WhatsApp messages are connected, this page will say what is collected, why, and how to ask for it to be deleted.'],
];

// /?page=privacy (al-priv-*)
export default function PrivacyPage() {
  useEffect(() => { document.title = 'Privacy policy | Agros Legacy'; }, []);
  return (
    <div className="al-priv">
      <PageTop><a href={assetUrl('')}>← Home</a></PageTop>
      <main>
        <h1>Privacy policy</h1>
        {PARTS.map(([title, text]) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}
      </main>
    </div>
  );
}
