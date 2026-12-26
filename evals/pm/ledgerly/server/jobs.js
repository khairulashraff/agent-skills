import { store } from './store.js';
import { ARCHIVE_GRACE_DAYS, addDays, isRenewable } from './plans.js';

// Both jobs run nightly with today's date (YYYY-MM-DD).

export function runEndOfTerm(today) {
  const { plan } = store;
  if (plan.status !== 'active' || today <= plan.current_term_end) return;

  if (isRenewable(plan) && plan.auto_renew) {
    plan.current_term_start = addDays(plan.current_term_end, 1);
    plan.current_term_end = addDays(plan.current_term_end, 365);
    store.credit_balance = plan.credit_allocation;
    return;
  }

  plan.status = 'ended';
  plan.ended_at = plan.current_term_end;
  store.credit_balance = 0;
}

export function runArchive(today) {
  const { plan } = store;
  if (plan.status !== 'ended' || today < addDays(plan.ended_at, ARCHIVE_GRACE_DAYS)) return;

  for (const project of store.projects) {
    project.archived = true;
    project.files = [];
  }
}
