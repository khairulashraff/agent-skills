import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { store, resetStore } from '../store.js';
import { purchase, charge, getQuote } from '../credits.js';
import { getPlan } from '../plans.js';

beforeEach(resetStore);

test('a purchase adds the credits and charges the quoted total', () => {
  assert.deepEqual(purchase(5000), { credit_balance: 10000, charged: 57200 });
});

test('a purchase outside the limits is refused', () => {
  assert.throws(() => getQuote(50), { code: 'CREDITS_OUT_OF_RANGE' });
});

test('spending below a tenth of the allocation flags a low balance', () => {
  charge(4600);
  assert.equal(getPlan().low_balance, true);
});

test('spending more than the balance is refused', () => {
  store.credit_balance = 100;
  assert.throws(() => charge(250), { code: 'INSUFFICIENT_CREDITS' });
});
