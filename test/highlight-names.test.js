import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight } from '../js/highlight.js';

test('every medicine in a line with several is marked', () => {
  const out = highlight('Atenolol 50 mg if stable, rosuvastatin; enalapril if heart failure.');
  for (const d of ['Atenolol', 'rosuvastatin', 'enalapril']) assert.ok(out.includes(`<mark class="drug">${d}</mark>`), d);
});

test('oxygen and glucose are marked as treatments, not as measurements', () => {
  assert.ok(highlight('Give oxygen. Glucose 10% IV.').includes('<mark class="drug">oxygen</mark>'));
  assert.ok(highlight('Glucose 10% IV.').includes('<mark class="drug">Glucose</mark>'));
  assert.ok(!highlight('oxygen saturation and blood glucose 3 mmol/L').includes('mark class="drug"'));
});
