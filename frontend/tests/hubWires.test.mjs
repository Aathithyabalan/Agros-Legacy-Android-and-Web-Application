import test from 'node:test';
import assert from 'node:assert/strict';
import { hubWires } from '../src/utils/hubWires.js';

const photo = { l: 300, t: 0, r: 600, b: 400 };

test('no cards, no wires', () => assert.deepEqual(hubWires(photo, []), []));

test('cards beside the photo are joined at their inner edge', () => {
  const [left, right] = hubWires(photo, [{ l: 0, t: 20, r: 200, b: 120 }, { l: 700, t: 20, r: 900, b: 120 }]);
  assert.equal(left.x, 200);
  assert.equal(right.x, 700);
  assert.equal(left.y, 70);
  assert.ok(left.d.startsWith('M300 ') && right.d.startsWith('M600 '));
});

test('cards under the photo hang on one trunk between the columns', () => {
  const wires = hubWires(photo, [{ l: 0, t: 450, r: 400, b: 550 }, { l: 500, t: 450, r: 900, b: 550 }]);
  assert.equal(wires[0].x, 400);
  assert.equal(wires[1].x, 500);
  for (const w of wires) assert.ok(w.d.includes('L450 '), w.d);
});
