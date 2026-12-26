import { store } from './store.js';
import { ApiError } from './errors.js';

export const ARCHIVE_GRACE_DAYS = 30;
const RENEWABLE_TERM_MONTHS = 12;
const LOW_BALANCE_SHARE = 0.1;

export function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isRenewable(plan) {
  return plan.term_months === RENEWABLE_TERM_MONTHS;
}

export function getPlan() {
  const { plan } = store;
  return {
    term_months: plan.term_months,
    current_term_end: plan.current_term_end,
    status: plan.status,
    renews: isRenewable(plan) ? plan.auto_renew : null,
    credit_allocation: plan.credit_allocation,
    credit_balance: store.credit_balance,
    low_balance: store.credit_balance < plan.credit_allocation * LOW_BALANCE_SHARE,
    projects_archive_at: plan.status === 'ended' ? addDays(plan.ended_at, ARCHIVE_GRACE_DAYS) : null,
  };
}

export function setAutoRenew(renews) {
  if (!isRenewable(store.plan)) throw new ApiError(409, 'NOT_RENEWABLE');
  store.plan.auto_renew = renews;
  return getPlan();
}
