import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../data/topics.js';
import { search } from '../js/search.js';

const top = (q) => search(TOPICS, q).slice(0, 3).map((t) => t.id);
const cases = [
  ['high K', 'hyperkalaemia'], ['low sugar', 'hypoglycaemia'], ['fitting', 'status-epilepticus'],
  ['heart attack', 'chest-pain-acs'], ['UTI', 'pyelonephritis'], ['vomiting blood', 'upper-gi-bleed'],
  ['allergic', 'anaphylaxis'], ['SOB', 'acute-wheeze'],
];
for (const [q, id] of cases) test(`"${q}" finds ${id}`, () => assert.ok(top(q).includes(id), top(q).join(',')));
test('drug name finds topics that use it', () => {
  const ids = search(TOPICS, 'furosemide').map((t) => t.id);
  assert.ok(ids.includes('acute-heart-failure'));
});
