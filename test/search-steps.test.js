import test from 'node:test';
import assert from 'node:assert/strict';
import { search } from '../js/search.js';
import { topicsIn } from '../data/guides.js';

test('a medicine named only in the steps is found part-typed or misspelt', () => {
  for (const q of ['octreotide', 'octreo', 'octriotide']) {
    const found = search(topicsIn('paeds'), q).map((t) => t.title);
    for (const title of ['Bleeding oesophageal varices', 'Sulfonylurea poisoning']) assert.ok(found.includes(title), `${q}: ${title}`);
  }
});
