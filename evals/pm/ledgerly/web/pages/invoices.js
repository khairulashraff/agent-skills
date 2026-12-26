import { t } from '../i18n.js';
import { api } from '../api.js';

export async function renderInvoices(root) {
  const invoices = await api('GET', '/api/invoices');
  root.innerHTML = `
    <h1>${t('invoices.title')}</h1>
    <ul>
      ${invoices.map((i) => `<li>${i.issued_on} ¥${i.total} <a class="button" href="/api/invoices/${i.id}/pdf" download>${t('common.download')}</a></li>`).join('')}
    </ul>
  `;
}
