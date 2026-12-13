import test from 'node:test';
import assert from 'node:assert/strict';
import { topicsIn } from '../data/guides.js';
import { search } from '../js/search.js';

const top = (g, q) => search(topicsIn(g), q)[0].id;

test('the condition itself ranks above topics that only mention the word', () => {
  assert.equal(top('adult', 'hypertension'), 'hypertension');
  assert.equal(top('adult', 'hypertention'), 'hypertension'); // misspelt
  assert.equal(top('phc', 'hypertension'), 'phc-hypertension');
  assert.equal(top('paeds', 'hypertension'), 'paed-hypertension');
});
