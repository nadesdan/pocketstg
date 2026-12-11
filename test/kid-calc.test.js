import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { kidCalcs, bandFor } from '../js/kid-calc.js';
import { calcs } from '../js/calc.js';
import { KID_DOSES, PEF } from '../data/kid-doses.js';
import { KID_TOOL_LINKS } from '../data/tool-links.js';
import { PAEDS_TOPICS } from '../data/paeds.js';

const table = (id) => KID_DOSES.find((t) => t.id === id);

test('child and adult calculators never share a name', () => {
  for (const key of Object.keys(kidCalcs)) assert.ok(!calcs[key], key);
});

test('every child calculator link is a real calculator and paediatric topic', () => {
  const ids = new Set(PAEDS_TOPICS.map((t) => t.id));
  for (const [key, list] of Object.entries(KID_TOOL_LINKS)) {
    assert.ok(kidCalcs[key], key);
    for (const id of list) assert.ok(ids.has(id), `${key}: ${id}`);
  }
});

test('dose bands match the printed rows at their edges', () => {
  assert.equal(bandFor(table('paracetamol'), 5).dose, '48 mg');
  assert.equal(bandFor(table('paracetamol'), 5.1).dose, '72 mg');
  assert.equal(bandFor(table('amoxicillin'), 11).dose, '375 mg');
  assert.equal(bandFor(table('cotrimoxazole'), 5.95).dose, '100/20 mg');
  assert.equal(bandFor(table('cotrimoxazole'), 6).dose, '200/40 mg');
  assert.equal(bandFor(table('arv-abc'), 10).band, '10–13.9 kg');
});

test('a weight in a gap or below the table gets no dose', () => {
  assert.equal(bandFor(table('paracetamol'), 3), undefined);
  assert.equal(bandFor(table('morphine'), 4.7), undefined);
  assert.match(kidCalcs.kidDose.run({ drug: 'paracetamol', kg: 3 }), /No band/);
});

test('every dose row has a page and the original is on disk', () => {
  for (const t of KID_DOSES) for (const r of t.rows) assert.ok(r.page && r.dose, `${t.id} ${r.band}`);
  assert.ok(existsSync('excerpts/dosing/appendix-4.pdf'));
});

test('emergency numbers, caps and peak flow', () => {
  assert.match(kidCalcs.kidEmergency.run({ age: 4 }), /Estimated weight 19 kg\nET tube 5 mm/);
  assert.match(kidCalcs.kidAnaphylaxis.run({ kg: 70 }), /^0\.5 mL/);
  assert.match(kidCalcs.kidAsthma.run({ kg: 50, age: 5 }), /Prednisone 30 mg/);
  assert.equal(Object.keys(PEF).length, 81);
  assert.equal(kidCalcs.kidPef.run({ cm: 120, sex: 'm', ref: 'a' }), 'Predicted 205 L/min. 80% = 164 L/min');
  assert.equal(kidCalcs.kidMaturity.run({ score: 35 }), '38 weeks');
  assert.equal(kidCalcs.kidEmergency.run({ kg: 200 }), null);
});
