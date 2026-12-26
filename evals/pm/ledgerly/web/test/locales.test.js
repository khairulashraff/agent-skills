import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const load = (locale) => JSON.parse(readFileSync(new URL(`../locales/${locale}.json`, import.meta.url)));
const keys = (node, prefix = '') =>
  Object.entries(node).flatMap(([key, value]) => (typeof value === 'object' ? keys(value, `${prefix}${key}.`) : [`${prefix}${key}`]));

test('en and ja hold the same keys', () => {
  assert.deepEqual(keys(load('en')).sort(), keys(load('ja')).sort());
});
