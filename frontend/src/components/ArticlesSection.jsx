import React from 'react';
import { useViewer } from '../context/ViewerContext';
import { assetUrl } from '../utils/assetUrl';
import { ARTICLES } from './articlesContent';
import './ArticlesSection.css';

// One large article and the rest as a list (al-article-*). They open in the pop-up.
export default function ArticlesSection() {
  const { openArticle } = useViewer();
  const [main, ...more] = ARTICLES;
  return (
    <section id="al-articles">
      <div className="al-section-head"><h2>Articles</h2><p>Short reads to help you study better.</p></div>
      <div className="al-article-list">
        <button type="button" className="al-article-main" onClick={() => openArticle(0)}>
          <img src={assetUrl(main.picture)} alt="" loading="lazy" /><span className="al-article-tag">{main.tag}</span><b>{main.title}</b><p>{main.intro}</p>
        </button>
        <div className="al-article-more">
          {more.map(({ title, tag, picture }, i) => (
            <button key={title} type="button" onClick={() => openArticle(i + 1)}>
              <span><span className="al-article-tag">{tag}</span><b>{title}</b><small>1 minute read</small></span><img src={assetUrl(picture)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
