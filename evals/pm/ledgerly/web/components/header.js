import { t } from '../i18n.js';

const LINKS = ['projects', 'reports', 'members', 'plan', 'invoices'];

export function renderHeader(root, plan) {
  root.innerHTML = `
    <nav>${LINKS.map((name) => `<a href="#/${name}">${t(`nav.${name}`)}</a>`).join(' ')}</nav>
    <span class="balance">${t('nav.balance', { credits: plan.credit_balance })}</span>
  `;
}
