import { store } from './store.js';
import { ApiError } from './errors.js';
import { getPlan, setAutoRenew } from './plans.js';
import { getRateCard, getQuote, purchase } from './credits.js';
import { listReports, generateReport, reportPdf } from './reports.js';
import { listMembers, inviteMember, removeMember } from './members.js';
import { listProjects, setPinned, deleteProject } from './projects.js';

function requireAdmin(user) {
  if (user.role !== 'admin') throw new ApiError(403, 'ADMIN_ONLY');
}

// Each handler gets { user, params, query, body } and returns the JSON to send.
export const routes = {
  'GET /api/plan': () => getPlan(),
  'POST /api/plan/auto-renew': ({ user, body }) => { requireAdmin(user); return setAutoRenew(body.renews); },
  'GET /api/credit-rate-card': () => getRateCard(),
  'GET /api/credit-quote': ({ query }) => getQuote(Number(query.credits)),
  'POST /api/credit-purchase': ({ user, body }) => { requireAdmin(user); return purchase(body.credits); },
  'DELETE /api/payment-card': ({ user }) => { requireAdmin(user); store.payment_card = null; return {}; },
  'GET /api/reports': () => listReports(),
  'POST /api/reports': ({ body }) => generateReport(body.project_id),
  'GET /api/reports/:id/pdf': ({ params }) => reportPdf(params.id),
  'GET /api/members': () => listMembers(),
  'POST /api/members': ({ user, body }) => { requireAdmin(user); return inviteMember(body.name, body.email); },
  'DELETE /api/members/:id': ({ user, params }) => { requireAdmin(user); removeMember(params.id); return {}; },
  'GET /api/projects': () => listProjects(),
  'POST /api/projects/:id/pin': ({ params, body }) => { setPinned(params.id, body.pinned); return {}; },
  'DELETE /api/projects/:id': ({ user, params }) => { requireAdmin(user); deleteProject(params.id); return {}; },
  'GET /api/projects/:id/archive.zip': () => Buffer.from('PK'),
  'GET /api/invoices': () => store.invoices,
  'GET /api/invoices/:id/pdf': () => Buffer.from('%PDF-1.4\n'),
  'GET /api/me': ({ user }) => ({ ...user, org: store.org, payment_card: store.payment_card }),
};
