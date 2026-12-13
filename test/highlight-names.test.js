import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight, markTrailingJoin, headsOwnLine } from '../js/highlight.js';
import { splitDoses } from '../js/doses.js';

test('every medicine in a line with several is marked', () => {
  const out = highlight('Atenolol 50 mg if stable, rosuvastatin; enalapril if heart failure.');
  for (const d of ['Atenolol', 'rosuvastatin', 'enalapril']) assert.ok(out.includes(`<mark class="drug">${d}</mark>`), d);
});

test('oxygen and glucose are marked as treatments, not as measurements', () => {
  assert.ok(highlight('Give oxygen. Glucose 10% IV.').includes('<mark class="drug">oxygen</mark>'));
  assert.ok(highlight('Glucose 10% IV.').includes('<mark class="drug">Glucose</mark>'));
  assert.ok(!highlight('oxygen saturation and blood glucose 3 mmol/L').includes('mark class="drug"'));
});

test('counted doses and shock energies are marked', () => {
  for (const d of ['2 tablets', '4–10 puffs', '10 drops', '1 ampoule', '4 J/kg', '200 J']) assert.ok(highlight(`Give ${d} now.`).includes(`<mark class="dose">${d}</mark>`), d);
  assert.ok(!highlight('consider 4-in-1 capsules').includes('mark'));
});

test('words joining treatments are set apart, other uses are not', () => {
  const out = highlight('1.5 mg/kg daily or 1 mg/kg, with warfarin, then 20 mg daily with food and until INR 2');
  for (const w of ['or', 'with', 'then']) assert.ok(out.includes(`<span class="join">${w}</span> <mark`), w);
  assert.equal(out.match(/class="join"/g).length, 3);
  assert.ok(markTrailingJoin('start heparin together with').endsWith('<span class="join">with</span>'));
});

test('and, plus and + are set apart between treatments, not inside formulas', () => {
  const count = (s) => (highlight(s).match(/class="join"/g) || []).length;
  assert.equal(count('antiplatelets plus anticoagulant'), 1);
  assert.equal(count('hydrocortisone 100 mg IV and nebulised adrenaline'), 1);
  assert.equal(count('TDF + 3TC + DTG'), 2);
  assert.equal(count('Osmolarity = 2(Na + K) + glucose + urea'), 0);
  assert.equal(count('increase by 25 mcg and review'), 0);
  assert.ok(!highlight('Assess ABC first').includes('mark'));
});

test('only a condition or sentence heads its own line', () => {
  for (const w of ['and', 'Oral', 'Step 2: add', 'Tetanus']) assert.ok(!headsOwnLine(w), w);
  assert.ok(headsOwnLine('Severe penicillin allergy:'));
  assert.ok(highlight('amoxicillin/clavulanate').includes('<mark class="drug">amoxicillin/clavulanate</mark>'));
});

test('combinations, brackets and joining words are not split across lines', () => {
  assert.equal(splitDoses('budesonide/formoterol 160/4.5 mcg as needed.')[0].n, 'budesonide/formoterol');
  assert.equal(splitDoses('Keep euvolaemic (saline 1 L 8-hourly).'), null);
  const rows = splitDoses('clindamycin 600 mg daily, or with dapsone 100 mg daily.');
  assert.ok(!/\b(or|with)$/.test(rows[0].m), rows[0].m);
  assert.equal(rows[1].pre, 'or with');
});

test('every joining word that leads into a row is tagged', () => {
  for (const [words, n] of [['or with', 2], ['and add', 1], ['Step 2: add', 0]]) assert.equal((markTrailingJoin(words).match(/class="join"/g) || []).length, n, words);
});
