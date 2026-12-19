import React, { useEffect, useState } from 'react';
import { PromoSide, PromoStrip } from './ArticlePromo';
import ArticleTools from './ArticleTools';
import LandingPage from './LandingPage';
import TestSeriesSection from './TestSeriesSection';
import { ARTICLES } from './articlesContent';
import { articleLink, slugOf } from '../utils/articleLink';
import { assetUrl } from '../utils/assetUrl';
import { SAMPLE_EXAM_ID, examLink } from '../utils/examLink';
import './ArticlePage.css';

// The body as sections: the words before the first heading, then each heading with its words
const sectionsOf = (body) => body.reduce((all, part) => {
  if (part.h) all.push({ h: part.h, text: [] });
  else all[all.length - 1].text.push(part.p);
  return all;
}, [{ h: '', text: [] }]);

const idOf = (heading) => `al-read-${slugOf(heading)}`;

// One question to check what was read. The answer shows as soon as one is pressed.
function QuickCheck({ check: { question, options, right } }) {
  const [picked, setPicked] = useState(null);
  return (
    <div className="al-read-check">
      <h2>Quick check</h2>
      <p>{question}</p>
      <div>
        {options.map((option, i) => {
          const mark = picked === null ? '' : i === right ? ' al-is-right' : i === picked ? ' al-is-wrong' : '';
          return <button key={option} type="button" className={`al-read-option${mark}`} aria-pressed={i === picked} onClick={() => setPicked(i)}>{option}</button>;
        })}
      </div>
      <p className="al-read-verdict" role="status">{picked !== null && (picked === right ? 'Correct. Well done.' : `Not quite. The answer is: ${options[right]}.`)}</p>
    </div>
  );
}

// One article on a page of its own (al-read-*). An address that names no article shows the home page.
export default function ArticlePage({ slug }) {
  const article = ARTICLES.find(({ title }) => slugOf(title) === slug);
  useEffect(() => {
    if (!article) return undefined;
    const before = document.title;
    document.title = `${article.title} | Agros Legacy`;
    return () => { document.title = before; };
  }, [article]);
  const [big, setBig] = useState(false);
  const [plan, setPlan] = useState('series');
  if (!article) return <LandingPage />;
  const { title, tag, picture, intro, body, check, points, table } = article;
  const sections = sectionsOf(body);
  const headings = sections.filter(({ h }) => h);
  const next = ARTICLES[(ARTICLES.indexOf(article) + 1) % ARTICLES.length];
  const words = [title, intro, ...body.map((part) => part.h ?? part.p)].join('. ');

  return (
    <div className="al-read" id="al-read-top">
      <div className="al-read-progress" aria-hidden="true" />
      <header className="al-read-bar">
        <a href={assetUrl('')}><img src={assetUrl('images/logo-wide.png')} width="2033" height="438" alt="Agros Legacy home" /></a>
        <a className="al-read-back" href={`${assetUrl('')}#al-articles`}>← All articles</a>
      </header>
      <main>
        <nav className="al-read-crumbs" aria-label="You are here"><a href={assetUrl('')}>Home</a><span aria-hidden="true">›</span><a href={`${assetUrl('')}#al-articles`}>Articles</a><span aria-hidden="true">›</span>{tag}</nav>
        <div className="al-read-head">
          <div>
            <p className="al-read-tag">{tag} · 1 minute read</p>
            <h1>{title}</h1>
            <p className="al-read-intro">{intro}</p>
            <p className="al-read-by"><img src={assetUrl('images/logo.png')} alt="" />By Nithilan</p>
          </div>
          <img src={assetUrl(picture)} alt="" />
        </div>
        <div className="al-read-body">
          <article className={big ? 'al-read-big' : undefined}>
            <ArticleTools title={title} words={words} big={big} onBig={setBig} />
            <div className="al-read-points">
              <h2>Key points</h2>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
            {sections.map(({ h, text }, i) => (
              <section key={h || 'start'} className={h && i === sections.length - 1 ? 'al-read-keep' : undefined}>
                {h && <h2 id={idOf(h)}>{h}</h2>}
                {text.map((p) => <p key={p}>{p}</p>)}
              </section>
            ))}
            <figure className="al-read-table">
              <figcaption>{table.caption}</figcaption>
              <div>
                <table>
                  <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th key={table.head[i]} scope="row">{cell}</th> : <td key={table.head[i]}>{cell}</td>))}</tr>)}</tbody>
                </table>
              </div>
            </figure>
            <PromoStrip />
            <QuickCheck check={check} />
            <a className="al-btn al-read-try" href={examLink(SAMPLE_EXAM_ID)}>Try a free test</a>
          </article>
          <aside aria-label="About this article">
            <nav aria-label="In this article">
              <b>In this article</b>
              <ol>{headings.map(({ h }) => <li key={h}><a href={`#${idOf(h)}`}>{h}</a></li>)}</ol>
            </nav>
            <PromoSide />
            <b>Read next</b>
            {ARTICLES.filter((other) => other !== article).map((other) => (
              <a key={other.title} href={articleLink(other.title)}>
                <img src={assetUrl(other.picture)} alt="" loading="lazy" />
                <span><small>{other.tag}</small>{other.title}</span>
              </a>
            ))}
          </aside>
        </div>
        <TestSeriesSection plan={plan} onPlanChange={setPlan} />
        <a className="al-read-next" href={articleLink(next.title)}>
          <img src={assetUrl(next.picture)} alt="" loading="lazy" />
          <span><small>Next article</small>{next.title}</span>
          <i aria-hidden="true">→</i>
        </a>
      </main>
      <footer className="al-read-foot">
        <a href="#al-read-top">Back to top ↑</a>
        <span>© 2026 Agros Legacy</span>
      </footer>
    </div>
  );
}
