import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALL_TOPICS, findTopic } from '../data/guides.js';
import { calcs } from '../js/calc.js';
import { kidCalcs } from '../js/kid-calc.js';
import { TOOL_TABLES } from '../data/tool-tables.js';
import { FIGURES } from '../data/figures.js';
import { RETIRED, resolveId, validatePack, localFor } from '../js/hospital.js';

const register = JSON.parse(readFileSync(new URL('./content-ids.json', import.meta.url)));
const now = {
  topic: new Set(ALL_TOPICS.map((t) => t.id)),
  calculator: new Set([...Object.keys(calcs), ...Object.keys(kidCalcs)]),
  table: new Set([...Object.keys(TOOL_TABLES), ...Object.keys(FIGURES)]),
};

test('no registered content id has disappeared without a RETIRED entry', () => {
  for (const [type, ids] of Object.entries(register)) {
    assert.deepEqual(ids.filter((id) => !now[type].has(resolveId(id))), [], type);
  }
});

test('every current content id is registered', () => {
  for (const [type, set] of Object.entries(now)) assert.deepEqual([...set].filter((id) => !register[type].includes(id)), [], `add to test/content-ids.json: ${type}`);
});

test('a retired topic id still opens its replacement', () => {
  RETIRED['old-hypertension'] = 'hypertension';
  assert.equal(findTopic('old-hypertension').id, 'hypertension');
  delete RETIRED['old-hypertension'];
});

const item = (over) => ({ id: 'p1', hospital: 'h', title: 'Placeholder', visibility: 'public', status: 'approved', approvedBy: 'x', approvedAt: '2027-01-01', reviewDue: '2027-06-01',
  links: [{ type: 'topic', id: 'hypertension', relation: 'supplements' }], ...over });
const pack = (...items) => ({ hospital: { id: 'h', name: 'Example' }, items });

test('a sound pack validates and an unsafe one does not', () => {
  assert.deepEqual(validatePack(pack(item()), now), []);
  const errors = validatePack(pack(item({ hospital: 'other' }), item({ approvedBy: '' }), item({ links: [{ type: 'topic', id: 'nope', relation: 'differs' }] })), now);
  assert.equal(errors.length, 4);
});

test('only approved items of this hospital are shown, and overdue ones are flagged', () => {
  const p = pack(item(), item({ id: 'p2', status: 'draft' }), item({ id: 'p3', status: 'withdrawn' }), item({ id: 'p4', hospital: 'other' }));
  const found = localFor(p, 'topic', 'hypertension', '2027-07-01');
  assert.deepEqual(found.map((f) => [f.item.id, f.overdue]), [['p1', true]]);
  assert.deepEqual(localFor(null, 'topic', 'hypertension', '2027-07-01'), []);
});

test('the Edenvale templates are sound and none is presented as approved', async () => {
  const { HOSPITALS } = await import('../data/hospitals.js');
  for (const pack of HOSPITALS) {
    assert.deepEqual(validatePack(pack, now), []);
    assert.ok(pack.items.every((i) => i.status === 'draft' && !i.body));
    assert.deepEqual(localFor(pack, 'topic', 'burns', '2027-01-01'), []);
  }
  assert.equal(HOSPITALS[0].items.length, 20);
});
