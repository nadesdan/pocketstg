import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { kidCalcs, bandFor } from '../js/kid-calc.js';
import { calcs } from '../js/calc.js';
import { KID_DOSES, PEF } from '../data/kid-doses.js';
import { KID_TOOL_LINKS } from '../data/tool-links.js';
import { PAEDS_TOPICS } from '../data/paeds.js';
import { PHC_TOOL_LINKS } from '../data/tool-links.js';
import { ALL_TOPICS } from '../data/guides.js';
import { TOOL_TABLES } from '../data/tool-tables.js';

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

test('burns fluids match the worked example on page 1.26', () => {
  const out = kidCalcs.kidBurns.run({ kg: 24, age: 6, pct: 10 });
  assert.match(out, /480 mL \+ dextrose saline 527 mL/);
  assert.match(out, /480 mL \+ 1053 mL/);
  assert.equal(kidCalcs.kidMaintenance.run({ kg: 24, age: 6 }), '1580 mL in 24 hours (66 mL/hour)');
  assert.match(kidCalcs.kidMaintenance.run({ kg: 8, age: 1 }), /^960 mL/);
});

test('primary care child calculators', () => {
  assert.equal(kidCalcs.phcBurns.run({ kg: 12, pct: 25 }), 'First 8 hours: 105 mL/hour\nNext 16 hours: 76 mL/hour');
  assert.match(kidCalcs.phcBurns.run({ kg: 40, pct: 25 }), /up to 35 kg/);
  assert.match(kidCalcs.phcArrest.run({ age: 4 }), /Estimated weight 16 kg\nArrest: adrenaline 1:10 000 1\.6 mL/);
  assert.match(kidCalcs.phcSeizure.run({ kg: 40, age: 11 }), /Midazolam buccal 10 mg = 2 mL/);
  assert.match(kidCalcs.phcSeizure.run({ kg: 6, age: 0.3 }), /no buccal midazolam/);
  assert.match(kidCalcs.phcAnaphylaxis.run({ kg: 60, age: 11 }), /0\.5 mL IM/);
  assert.match(kidCalcs.phcShock.run({ kg: 20 }), /1600 mg IM once, split/);
});

test('primary care links and child tables are complete', () => {
  const ids = new Set(ALL_TOPICS.map((t) => t.id));
  for (const [key, list] of Object.entries(PHC_TOOL_LINKS)) {
    assert.ok(kidCalcs[key], key);
    for (const id of list) assert.ok(ids.has(id), `${key}: ${id}`);
  }
  for (const t of Object.values(TOOL_TABLES)) {
    assert.match(t.caption, /STG/);
    assert.match(t.caption, /page/);
    for (const r of t.rows) assert.equal(r.length, t.head.length, t.title);
  }
});

test('every chapter dose matches a line on its topic page', async () => {
  const { PAEDS_DOSES, PHC_DOSES } = await import('../data/child-doses.js');
  const { findTopic } = await import('../data/guides.js');
  for (const d of [...PAEDS_DOSES, ...PHC_DOSES]) {
    const t = findTopic(d.topic);
    const text = JSON.stringify(t.sections).replace(/(\d) (?=000)/g, '$1');
    assert.ok(text.includes(String(d.lo)), `${d.topic} ${d.label}: ${d.lo}`);
    if (d.hi) assert.ok(text.includes(String(d.hi)), `${d.topic} ${d.label}: ${d.hi}`);
    assert.ok(Object.values(t.sources).some((s) => s.page === d.page && s.section.startsWith(d.sec)), `${d.topic} ${d.label}: page`);
  }
});

test('chapter doses work out and stop at the printed maximum', async () => {
  const { doseText, DOSE_LINKS } = await import('../js/kid-calc.js');
  const { PAEDS_DOSES } = await import('../data/child-doses.js');
  const cholera = PAEDS_DOSES.find((d) => d.topic === 'paed-cholera');
  assert.match(doseText(cholera, 10, 'Paediatric STG'), /200 mg by mouth, once \(20 mg\/kg\)/);
  assert.match(doseText(cholera, 50, 'Paediatric STG'), /750 mg by mouth, once[\s\S]*maximum, 750 mg/);
  for (const key of Object.keys(DOSE_LINKS)) assert.ok(kidCalcs[key].run({ drug: '0', kg: 12 }), key);
  assert.equal(kidCalcs.pd2.run({ drug: '', kg: 12 }), null);
});
