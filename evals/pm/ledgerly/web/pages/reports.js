import { t } from '../i18n.js';
import { api } from '../api.js';

export async function renderReports(root) {
  const [reports, projects] = await Promise.all([api('GET', '/api/reports'), api('GET', '/api/projects')]);
  root.innerHTML = `
    <h1>${t('reports.title')}</h1>
    <select id="project">${projects.map((p) => `<option value="${p.id}">${p.name}</option>`).join('')}</select>
    <button id="generate">${t('reports.generate')}</button>
    <p id="error" hidden>${t('reports.failed')}</p>
    <ul>
      ${reports.map((r) => `<li>${r.title} <a class="button" href="/api/reports/${r.id}/pdf" download>${t('reports.export_pdf')}</a></li>`).join('')}
    </ul>
  `;
  root.querySelector('#generate').addEventListener('click', async () => {
    try {
      await api('POST', '/api/reports', { project_id: root.querySelector('#project').value });
      root.querySelector('#error').hidden = true;
    } catch {
      root.querySelector('#error').hidden = false;
    }
  });
}
