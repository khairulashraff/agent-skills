import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { store, resetStore } from '../store.js';
import { getPlan, setAutoRenew } from '../plans.js';
import { runEndOfTerm, runArchive } from '../jobs.js';

beforeEach(resetStore);

test('a 12-month plan reports and changes its auto-renew', () => {
  assert.equal(getPlan().renews, true);
  assert.equal(setAutoRenew(false).renews, false);
});

test('a plan of another length cannot renew', () => {
  store.plan.term_months = 6;
  assert.equal(getPlan().renews, null);
  assert.throws(() => setAutoRenew(true), { code: 'NOT_RENEWABLE' });
});

test('a renewal starts the next term with the allocation', () => {
  store.credit_balance = 7300;
  runEndOfTerm('2027-04-01');
  assert.equal(store.plan.current_term_end, '2028-03-30');
  assert.equal(store.credit_balance, 5000);
});

test('a plan that ends loses its credits, then its projects after the grace', () => {
  store.plan.auto_renew = false;
  runEndOfTerm('2027-04-01');
  assert.equal(getPlan().status, 'ended');
  assert.equal(getPlan().credit_balance, 0);
  assert.equal(getPlan().projects_archive_at, '2027-04-30');

  runArchive('2027-04-29');
  assert.equal(store.projects[0].archived, false);
  runArchive('2027-04-30');
  assert.equal(store.projects[0].archived, true);
  assert.deepEqual(store.projects[0].files, []);
});
