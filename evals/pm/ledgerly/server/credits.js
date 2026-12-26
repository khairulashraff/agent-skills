import { quote, MINIMUM_CREDITS, MAXIMUM_CREDITS } from '@ledgerly/pricing';
import { store } from './store.js';
import { ApiError } from './errors.js';

export const REPORT_COST = 250;

export function getRateCard() {
  return { minimum_credits: MINIMUM_CREDITS, maximum_credits: MAXIMUM_CREDITS, currency: 'JPY' };
}

export function getQuote(credits) {
  try {
    return quote(credits);
  } catch {
    throw new ApiError(422, 'CREDITS_OUT_OF_RANGE');
  }
}

export function purchase(credits) {
  if (!store.payment_card) throw new ApiError(402, 'NO_PAYMENT_CARD');
  const { total } = getQuote(credits);
  store.credit_balance += credits;
  return { credit_balance: store.credit_balance, charged: total };
}

export function charge(credits) {
  if (store.credit_balance < credits) throw new ApiError(402, 'INSUFFICIENT_CREDITS');
  store.credit_balance -= credits;
  return store.credit_balance;
}
