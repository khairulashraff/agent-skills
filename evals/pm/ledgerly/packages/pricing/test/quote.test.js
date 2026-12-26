import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quote } from '../src/index.js';

test('prices each tier at its own rate', () => {
  assert.deepEqual(quote(5000), { credits: 5000, subtotal: 52000, tax: 5200, total: 57200, currency: 'JPY' });
});

test('refuses an amount outside the limits', () => {
  assert.throws(() => quote(99), RangeError);
  assert.throws(() => quote(1_000_001), RangeError);
});
