import test from 'node:test';
import assert from 'node:assert/strict';
import { examLink, examTryLink, isTry, readExamId, readPreviewId } from '../src/utils/examLink.js';

const query = (link) => link.slice(link.indexOf('?'));

test('a test link opens the test and keeps the attempt', () => {
  const search = query(examLink('a b&c'));
  assert.equal(readExamId(search), 'a b&c');
  assert.equal(isTry(search), false);
  assert.equal(readPreviewId(search), null);
});

test('the preview opens the same test without keeping the attempt', () => {
  const search = query(examTryLink('agriculture-sample'));
  assert.equal(readExamId(search), 'agriculture-sample');
  assert.equal(isTry(search), true);
  assert.equal(readPreviewId('?preview=agriculture-sample'), 'agriculture-sample');
});
