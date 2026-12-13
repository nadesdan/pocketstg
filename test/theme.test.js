import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getTheme, setTheme, mediaFor } from '../js/theme.js';

test('theme choice is stored and defaults to the phone setting', () => {
  const m = new Map();
  const store = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  assert.equal(getTheme(store), 'system');
  assert.equal(setTheme('dark', store), 'dark');
  assert.equal(getTheme(store), 'dark');
  assert.equal(setTheme('pink', store), 'system');
});

test('a forced theme rewrites every dark media condition in the stylesheet', () => {
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  const conditions = [...css.matchAll(/@media ([^{]*prefers-color-scheme[^{]*)\{/g)].map((m) => m[1].trim());
  assert.ok(conditions.length >= 3);
  for (const c of conditions) {
    assert.equal(mediaFor(c, 'system'), c);
    assert.equal(mediaFor(c, 'light'), 'not all');
    assert.ok(!mediaFor(c, 'dark').includes('prefers-color-scheme'), c);
  }
});
