import test from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, SECTION_LABELS, SPECIALTIES, orderedSteps, urgentSteps } from '../data/topics.js';
import { search } from '../js/search.js';
import { hospitalLink, parseHandover, safeReturn } from '../js/handover.js';
import { APC_PATHWAYS } from '../apc/data.js';

test('library has at least 20 unique topics with valid specialties', () => {
  assert.ok(TOPICS.length >= 20);
  assert.equal(new Set(TOPICS.map((t) => t.id)).size, TOPICS.length);
  for (const t of TOPICS) assert.ok(SPECIALTIES.includes(t.specialty), t.id);
});

test('every topic has all four sections, urgent actions and a source', () => {
  for (const t of TOPICS) {
    // reference topics (appendix tables and one-paragraph sections) hold only the sections the guideline gives
    if (t.reference) assert.ok(Object.values(t.sections).flat().length, `${t.id} has no steps`);
    else for (const k of Object.keys(SECTION_LABELS)) assert.ok(t.sections[k]?.length, `${t.id}/${k}`);
    if (!t.routine) assert.ok(urgentSteps(t).length, `${t.id} urgent`);
    assert.ok(t.sources.main, `${t.id} source`);
    for (const st of Object.values(t.sections).flat()) assert.ok(t.sources[st.src || 'main']);
  }
});

test('urgent steps are ordered first within a section', () => {
  for (const t of TOPICS) for (const steps of Object.values(t.sections)) {
    const o = orderedSteps(steps).map((s) => !!s.urgent);
    assert.deepEqual(o, [...o].sort((a, b) => b - a), t.id);
  }
});

test('unverified citations are not presented as verified', () => {
  for (const t of TOPICS) for (const s of Object.values(t.sources)) if (s.verified) assert.ok(s.page);
});

const top = (q, opt) => search(TOPICS, q, opt)[0]?.id;
test('search by abbreviation, symptom, diagnosis, alias and typo', () => {
  assert.equal(top('AF'), 'atrial-fibrillation');
  assert.equal(top('palpitations'), 'atrial-fibrillation');
  assert.equal(top('asthma'), 'acute-wheeze');
  assert.equal(top('wheeze'), 'acute-wheeze');
  assert.equal(top('STEMI'), 'chest-pain-acs');
  assert.equal(top('chest pain'), 'chest-pain-acs');
  assert.equal(top('DKA'), 'diabetic-ketoacidosis');
  assert.equal(top('CHA2DS2-VASc'), 'atrial-fibrillation');
  assert.equal(top('fibrilation'), 'atrial-fibrillation'); // typo
  assert.equal(search(TOPICS, 'zzzzqq').length, 0);
});

test('specialty filter and bookmark id filter', () => {
  assert.ok(search(TOPICS, '', { specialty: 'Renal' }).every((t) => t.specialty === 'Renal'));
  assert.deepEqual(search(TOPICS, '', { ids: ['stroke'] }).map((t) => t.id), ['stroke']);
});

test('handover: APC link opens hospital topic and returns to the same APC step', () => {
  const step = APC_PATHWAYS.find((p) => p.id === 'palpitations').steps.find((s) => s.handover);
  assert.equal(step.handover.topic, 'atrial-fibrillation');
  const link = hospitalLink({ topic: step.handover.topic, backPath: 'apc/index.html#/p/palpitations/refer', label: step.handover.label });
  assert.match(link, /#\/topic\/atrial-fibrillation\?/);
  const ho = parseHandover(link.split('?')[1], 'https://host.test/app/index.html');
  assert.equal(ho.back, 'https://host.test/app/apc/index.html#/p/palpitations/refer');
});

test('handover: unsafe return targets are rejected', () => {
  const h = 'https://host.test/app/index.html';
  for (const bad of ['https://evil.test/apc/index.html', '//evil.test/apc/', 'javascript:alert(1)', '../secret.html', 'index.html', '']) assert.equal(safeReturn(bad, h), null, bad);
  assert.equal(parseHandover('from=other&back=apc/index.html', h), null);
});

test('extra search names point at real topics', async () => {
  const { FIND_ALIASES } = await import('../data/find-aliases.js');
  const { findTopic } = await import('../data/guides.js');
  assert.deepEqual(Object.keys(FIND_ALIASES).filter((id) => !findTopic(id)), []);
});
