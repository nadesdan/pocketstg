import { test } from 'node:test';
import assert from 'node:assert/strict';
import { editionStatus } from '../js/edition.js';

test('fresh edition not stale', () => { const s = editionStatus('2026-09-03', new Date('2026-12-09T00:00:00Z')); assert.equal(s.stale, false); assert.match(s.text, /3 months/); });
test('old edition stale', () => assert.equal(editionStatus('2026-09-03', new Date('2027-04-01T00:00:00Z')).stale, true));
test('bad date is flagged', () => assert.equal(editionStatus('nope').stale, true));
