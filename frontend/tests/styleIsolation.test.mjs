// The rules of DESIGN.md that keep one stylesheet from changing another part of the application:
// no inline styles, every name starts with al-, and a component's names belong to that component only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src', import.meta.url));
const files = fs.readdirSync(src, { recursive: true }).map(String).map((f) => path.join(src, f));
const read = (f) => fs.readFileSync(f, 'utf8');
const css = files.filter((f) => f.endsWith('.css')).map((f) => ({ name: path.basename(f), text: read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, 'url()') }));
const jsx = files.filter((f) => /\.jsx?$/.test(f)).map((f) => ({ name: path.basename(f), text: read(f) }));

// Everything before a { that is not an at-rule or a keyframe step
const selectors = (text) => [...text.matchAll(/([^{};]+)\{/g)].map((m) => m[1].trim()).filter((s) => s && !s.startsWith('@') && !/^(from|to|[\d.]+%)(\s*,|$)/.test(s));
const names = (text) => selectors(text).flatMap((s) => [...s.matchAll(/([.#])([a-zA-Z_][\w-]*)/g)].map((m) => m[2]));

// Shared names: the base look in index.css, states and colour tones, and whole percentages
const SHARED = /^al-(root|main|btn|icon|avatar|clock|arrows|note|section-head|underline|check|tip|twin|sr-only|is-[a-z]+|tone-[a-z]+|pct-\d+)$/;

test('no inline styles', () => {
  for (const { name, text } of jsx) assert.doesNotMatch(text, /\bstyle=|\.style\b|cssText|<style/, name);
});

test('nothing in the look of the browser: no native lists, pickers, pop-ups, players, tooltips or scrollbars', () => {
  for (const { name, text } of jsx) {
    assert.doesNotMatch(text, /<(select|datalist|progress|meter)\b|type="(date|time|datetime-local|month|week|color|file|number)"|\b(alert|confirm|prompt)\(/, name);
    assert.doesNotMatch(text, /<video\b[^>]*\scontrols\b/, name);
    assert.doesNotMatch(text, /<[a-z][a-z0-9]*\s[^>]*\stitle=/, `${name}: use al-tip and data-tip`);
  }
  for (const { name, text } of css) {
    assert.doesNotMatch(text, /accent-color/, name);
    if (name !== 'index.css') assert.doesNotMatch(text, /scrollbar-color|scrollbar-width:\s*(thin|auto)/, name);
  }
});

test('every class, id, variable and animation starts with al-', () => {
  for (const { name, text } of css) {
    for (const n of names(text)) assert.match(n, /^al-/, `${name}: ${n}`);
    for (const [, v] of text.matchAll(/(--[\w-]+)/g)) assert.match(v, /^--al-/, `${name}: ${v}`);
    for (const [, k] of text.matchAll(/@keyframes\s+([\w-]+)/g)) assert.match(k, /^al-/, `${name}: ${k}`);
  }
});

test('no rule starts from a bare element', () => {
  for (const { name, text } of css) {
    for (const part of selectors(text).filter((s) => s !== ':root').flatMap((s) => s.split(/,(?![^(]*\))/))) assert.match(part, /al-/, `${name}: ${part}`);
  }
});

test('a class name belongs to one stylesheet', () => {
  const owner = new Map();
  for (const { name, text } of css) {
    for (const n of new Set(names(text))) {
      if (SHARED.test(n)) continue;
      assert.ok(!owner.has(n) || owner.get(n) === name, `${n} is in ${owner.get(n)} and ${name}`);
      owner.set(n, name);
    }
  }
});

test('every component stylesheet uses its own prefix', () => {
  const prefixes = new Map();
  for (const { name, text } of css.filter((f) => !['index.css', 'theme.css', 'utilities.css'].includes(f.name))) {
    for (const n of new Set(names(text))) {
      if (SHARED.test(n)) continue;
      const prefix = n.split('-')[1];
      assert.ok(!prefixes.has(prefix) || prefixes.get(prefix) === name || n.startsWith('al-icon-'), `al-${prefix}-* is used by ${prefixes.get(prefix)} and ${name}`);
      prefixes.set(prefix, name);
    }
  }
});

test('an animation name is used once', () => {
  const all = css.flatMap(({ text }) => [...text.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]));
  assert.equal(new Set(all).size, all.length);
});
