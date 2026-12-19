import React, { useState } from 'react';
import { articleLink } from '../utils/articleLink';
import { assetUrl } from '../utils/assetUrl';
import { ARTICLES } from './articlesContent';
import './ArticlesSection.css';

// Numbered headlines beside one leaf-shaped photo (al-article-*). The photo follows the headline
// pointed at, and each one opens on its own page.
export default function ArticlesSection() {
  const [chosen, setChosen] = useState(0);
  return (
    <section id="al-articles">
      <div className="al-section-head"><h2>Articles</h2><p>Short reads to help you study better.</p></div>
      <div className="al-article-wrap" data-rows>
        <div className="al-article-leaf" aria-hidden="true">
          {ARTICLES.map(({ title, picture }, i) => <img key={title} className={i === chosen ? 'al-article-photo al-is-shown' : 'al-article-photo'} src={assetUrl(picture)} alt="" loading="lazy" />)}
        </div>
        <ol className="al-article-list">
          {ARTICLES.map(({ title, tag, picture, intro }, i) => (
            <li key={title}>
              <a href={articleLink(title)} className={i === chosen ? 'al-article-row al-is-chosen' : 'al-article-row'} onMouseEnter={() => setChosen(i)} onFocus={() => setChosen(i)}>
                <em aria-hidden="true">{String(i + 1).padStart(2, '0')}</em>
                <span>
                  <small>{tag} · 1 minute read</small>
                  <b>{title}</b>
                  <span className="al-article-intro">{intro}</span>
                </span>
                <img src={assetUrl(picture)} alt="" loading="lazy" />
                <i aria-hidden="true">→</i>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
