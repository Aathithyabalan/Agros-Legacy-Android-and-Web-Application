// Everything the page points at must exist: pictures, videos, PDFs and the sections behind the links
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MATERIAL, listOf, pdfOf, pictureOf, videoOf } from '../src/components/studyContent.js';
import { ARTICLES } from '../src/components/articlesContent.js';
import { UPDATES } from '../src/components/updatesContent.js';
import { REVIEW_COLUMNS } from '../src/components/reviewsContent.js';
import { QUICK_QUESTIONS, replyTo } from '../src/components/chatContent.js';

const inPublic = (path) => assert.ok(fs.existsSync(new URL(`../public/${path}`, import.meta.url)), `public/${path} is missing`);
const componentsDir = new URL('../src/components/', import.meta.url);
const jsx = fs.readdirSync(componentsDir).filter((f) => f.endsWith('.jsx')).map((f) => fs.readFileSync(new URL(f, componentsDir), 'utf8')).join('\n');

test('study material files exist', () => {
  MATERIAL.pdf.forEach((_, i) => inPublic(pdfOf(i)));
  MATERIAL.image.forEach((_, i) => inPublic(pictureOf('image', i)));
  MATERIAL.video.forEach((_, i) => { inPublic(pictureOf('video', i)); inPublic(videoOf(i)); });
});

test('folders and the mixed list point at real files', () => {
  for (const [kind, i] of [...MATERIAL.folder.flatMap((f) => f.items), ...listOf('all')]) assert.ok(MATERIAL[kind][i], `${kind} ${i}`);
});

test('pictures named in components, articles and reviews exist', () => {
  for (const [, path] of jsx.matchAll(/'((?:images|videos|notes)\/[^']+)'/g)) inPublic(path);
  ARTICLES.forEach((a) => inPublic(a.picture));
  REVIEW_COLUMNS.flat().forEach((r) => inPublic(r.photo.src));
});

test('updates open something that exists', () => {
  for (const u of UPDATES) {
    if (u.file) inPublic(u.file);
    else if (u.video != null) assert.ok(MATERIAL.video[u.video]);
    else if (u.article != null) assert.ok(ARTICLES[u.article]);
    else assert.ok(u.href);
  }
});

test('links inside the page lead to a section', () => {
  const links = [...new Set([...`${jsx}${UPDATES.map((u) => `'${u.href}'`)}`.matchAll(/['"]#(al-(?!i-)[\w-]+)['"]/g)].map((m) => m[1]))];
  assert.ok(links.length > 8);
  for (const id of links) assert.ok(jsx.includes(`id="${id}"`), `nothing has the id ${id}`);
});

test('the chat answers its own suggested questions', () => {
  const unknown = replyTo('zzz');
  for (const q of QUICK_QUESTIONS) assert.notEqual(replyTo(q), unknown, q);
});
