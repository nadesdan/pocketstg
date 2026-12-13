import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight, markTrailingJoin, isBareJoin } from '../js/highlight.js';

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

test('a bare joining word stays on the medicine line, a condition does not', () => {
  for (const w of ['or', 'With', '(or', 'followed by']) assert.ok(isBareJoin(w), w);
  assert.ok(!isBareJoin('Severe penicillin allergy:'));
  assert.ok(highlight('amoxicillin/clavulanate').includes('<mark class="drug">amoxicillin/clavulanate</mark>'));
});
