function seed() {
  return {
    org: { id: 'org_1', name: 'Acme Survey' },
    plan: {
      term_months: 12,
      current_term_start: '2026-04-01',
      current_term_end: '2027-03-31',
      auto_renew: true,
      credit_allocation: 5000,
      status: 'active',
      ended_at: null,
    },
    credit_balance: 5000,
    payment_card: { brand: 'visa', last4: '4242' },
    members: [
      { id: 'm_1', name: 'Aiko Tanaka', email: 'aiko@acme.example', role: 'admin' },
      { id: 'm_2', name: 'Ben Ito', email: 'ben@acme.example', role: 'member' },
    ],
    projects: [
      { id: 'p_1', name: 'Harbour bridge', owner_id: 'm_2', pinned: true, archived: false, files: ['scan.las', 'model.ifc'] },
      { id: 'p_2', name: 'Station square', owner_id: 'm_1', pinned: false, archived: false, files: ['scan.las'] },
    ],
    reports: [{ id: 'r_1', project_id: 'p_1', title: 'Harbour bridge, March' }],
    invoices: [{ id: 'inv_1', issued_on: '2026-04-01', total: 660000 }],
  };
}

export const store = seed();

export function resetStore() {
  for (const key of Object.keys(store)) delete store[key];
  Object.assign(store, seed());
}
