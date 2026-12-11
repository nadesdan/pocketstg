import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reportText, mailtoHref } from '../js/report.js';

test('report names topic, edition and page', () => {
  const t = reportText({ topic: 'AF', edition: 'STG 2024', where: '#/topic/atrial-fibrillation' });
  for (const s of ['AF', 'STG 2024', '#/topic/atrial-fibrillation', 'What is wrong']) assert.ok(t.includes(s));
});
test('mailto encodes subject and body', () => assert.equal(mailtoHref('a@b.c', 'x y', 'l1\nl2'), 'mailto:a@b.c?subject=x%20y&body=l1%0Al2'));
