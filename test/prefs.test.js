import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSize, setSize, stepSize } from '../js/prefs.js';

const mem = () => { const d = {}; return { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }; };
test('default, set, reject invalid', () => {
  const s = mem(); assert.equal(getSize(s), 100);
  assert.equal(setSize(130, s), 130); assert.equal(getSize(s), 130);
  assert.equal(setSize(77, s), 100);
});
test('step clamps at both ends', () => { assert.equal(stepSize(100, -1), 100); assert.equal(stepSize(150, 1), 150); assert.equal(stepSize(100, 1), 115); });
