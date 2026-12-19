import React from 'react';
import { assetUrl } from '../utils/assetUrl';
import './PageTop.css';

// The top of a page that is not the home page: the logo, and what the page adds beside it (al-top-*)
export default function PageTop({ children }) {
  return (
    <header className="al-top">
      <a href={assetUrl('')} target="_top"><img src={assetUrl('images/logo-wide.png')} width="2033" height="438" alt="Agros Legacy home" /></a>
      <nav aria-label="Page links">{children}</nav>
    </header>
  );
}
