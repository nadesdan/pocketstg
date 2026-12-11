import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getRecents, pushRecent } from '../js/recents.js';

const mem = () => { const d = {}; return { getItem: (k) => d[k] ?? null, setItem: (k, v) => { d[k] = v; } }; };
test('newest first, no duplicates, capped', () => {
  const s = mem();
  for (const id of ['a', 'b', 'c', 'a', 'd', 'e', 'f']) pushRecent(id, s, 5);
  assert.deepEqual(getRecents(s), ['f', 'e', 'd', 'a', 'c']);
});
test('corrupt storage returns empty', () => assert.deepEqual(getRecents({ getItem: () => '{bad' }), []));
