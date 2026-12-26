// Yen per credit. A tier's rate applies to the credits inside that tier only.
export const TIERS = [
  { up_to: 1000, rate: 12 },
  { up_to: 10000, rate: 10 },
  { up_to: Infinity, rate: 8 },
];

export function breakdown(credits) {
  const lines = [];
  let from = 0;
  for (const tier of TIERS) {
    if (credits <= from) break;
    const inTier = Math.min(credits, tier.up_to) - from;
    lines.push({ credits: inTier, rate: tier.rate, amount: inTier * tier.rate });
    from = tier.up_to;
  }
  return lines;
}
