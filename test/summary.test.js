import { test } from 'node:test';
import assert from 'node:assert/strict';
import { caseSummary } from '../js/summary.js';

test('summary lists answers, outcome, steps and draft notice', () => {
  const t = caseSummary({ topic: 'AF', edition: 'STG 2024', path: [{ q: 'Stable?', a: 'No' }], outcome: { title: 'Cardiovert', lead: 'Urgent.' }, blocks: [{ title: 'Do', steps: ['Sedate', 'Shock'] }, { steps: ['Monitor'] }] });
  for (const s of ['AF (guided flow)', '- Stable?: No', 'Outcome: Cardiovert', 'Do:', '- Sedate', '- Monitor', 'DRAFT']) assert.ok(t.includes(s), s);
});
