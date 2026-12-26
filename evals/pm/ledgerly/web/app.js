import { loadLocale } from './i18n.js';
import { api } from './api.js';
import { renderHeader } from './components/header.js';
import { renderProjects } from './pages/projects.js';
import { renderReports } from './pages/reports.js';
import { renderMembers } from './pages/members.js';
import { renderPlan } from './pages/plan.js';
import { renderInvoices } from './pages/invoices.js';

const pages = {
  '#/projects': renderProjects,
  '#/reports': renderReports,
  '#/members': renderMembers,
  '#/plan': renderPlan,
  '#/invoices': renderInvoices,
};

async function render() {
  const me = await api('GET', '/api/me');
  const plan = await api('GET', '/api/plan');
  renderHeader(document.querySelector('#header'), plan);
  const page = pages[location.hash] ?? renderProjects;
  await page(document.querySelector('#app'), { me, plan, refresh: render });
}

await loadLocale(navigator.language.startsWith('ja') ? 'ja' : 'en');
window.addEventListener('hashchange', render);
render();
