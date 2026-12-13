import test from 'node:test';
import assert from 'node:assert/strict';
import { bookOrder, compareSections } from '../js/toc.js';
import { topicsIn } from '../data/guides.js';

test('section numbers sort as numbers, not text', () => {
  assert.ok(compareSections('2.9 X', '2.10 Y') < 0);
  assert.ok(compareSections('3.3 X', '3.3.1 Y') < 0);
});

test('book order keeps every topic once under a named chapter, in chapter order', () => {
  for (const g of ['adult', 'phc', 'paeds']) {
    const chapters = bookOrder(topicsIn(g));
    const ids = chapters.flatMap((c) => c.topics.map((x) => x.topic.id));
    assert.equal(ids.length, topicsIn(g).length);
    assert.equal(new Set(ids).size, ids.length);
    for (const c of chapters) assert.match(c.title, /^(\d+\. \S|Appendices$)/);
    const nos = chapters.map((c) => parseInt(c.title, 10)).filter(Number.isFinite);
    assert.deepEqual(nos, [...nos].sort((a, b) => a - b));
  }
});
