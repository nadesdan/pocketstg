import { test } from 'node:test';
import assert from 'node:assert/strict';
import { highlight } from '../js/highlight.js';

test('highlights medicines and doses', () => {
  const h = highlight('Adrenaline 1:1000, 0.5 mL IM. Furosemide 40–80 mg IV; GTN 5–200 mcg/minute; 15–20 mL/kg sodium chloride 0.9%.');
  for (const s of ['drug">Adrenaline', 'dose">1:1000', 'dose">0.5 mL', 'drug">Furosemide', 'dose">40–80 mg', 'drug">GTN', 'dose">5–200 mcg/minute', 'dose">15–20 mL/kg', 'drug">sodium chloride', 'dose">0.9%']) assert.ok(h.includes(s), s);
});
test('does not mark lab values or ordinary words', () => {
  const h = highlight('K⁺ >6.0 mmol/L and pH 7.3; aspiration of gas; 6 breaths');
  assert.ok(!h.includes('dose'));
  assert.ok(!h.includes('drug'));
});
test('mmol as a dose is marked', () => assert.ok(highlight('add 40 mmol potassium').includes('dose">40 mmol')));

test('thousands written with a space stay one dose', () => {
  const h = highlight('fluconazole 1 200 mg; heparin 5 000 units; 1 500–2 000 mL; adrenaline 1:10 000');
  for (const s of ['dose">1 200 mg', 'dose">5 000 units', 'dose">1 500–2 000 mL', 'dose">1:10 000']) assert.ok(h.includes(s), s);
});
