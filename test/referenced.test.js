import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../data/topics.js';
import { FLOWS } from '../data/flows.js';

test('every topic and flow step cites a guideline page', () => {
  for (const t of TOPICS) {
    const flow = Object.values(FLOWS).filter((f) => f.topic === t.id);
    const steps = [...Object.values(t.sections).flat(), ...flow.flatMap((f) => Object.values(f.nodes).flatMap((n) => (n.type === 'outcome' ? n.blocks.flatMap((b) => b.steps) : [])))];
    for (const s of steps) assert.ok(t.sources[s.src || 'main']?.pdfPage, `${t.id}: no reference for "${s.t}"`);
  }
});
