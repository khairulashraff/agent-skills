import { breakdown } from './tiers.js';

export const MINIMUM_CREDITS = 100;
export const MAXIMUM_CREDITS = 1_000_000;
const TAX_RATE = 0.1;

export function quote(credits) {
  if (!Number.isInteger(credits) || credits < MINIMUM_CREDITS || credits > MAXIMUM_CREDITS) {
    throw new RangeError(`credits must be a whole number from ${MINIMUM_CREDITS} to ${MAXIMUM_CREDITS}`);
  }
  const subtotal = breakdown(credits).reduce((sum, line) => sum + line.amount, 0);
  const tax = Math.floor(subtotal * TAX_RATE);
  return { credits, subtotal, tax, total: subtotal + tax, currency: 'JPY' };
}
