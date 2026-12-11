import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CAUTIONS } from '../data/cautions.js';
import { byId } from '../data/topics.js';

test('every caution has a real topic, a page and any table images', () => {
  for (const [id, list] of Object.entries(CAUTIONS)) {
    assert.ok(byId(id), id);
    for (const c of list) {
      assert.ok(c.text && c.page, id);
      for (const img of c.detail?.images || []) assert.ok(existsSync(img), img);
    }
  }
});

test('the morphine warning is on acute heart failure', () => {
  assert.ok(CAUTIONS['acute-heart-failure'].some((c) => /Do not use morphine/.test(c.text)));
});
