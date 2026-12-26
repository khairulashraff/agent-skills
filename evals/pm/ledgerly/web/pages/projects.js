import { t } from '../i18n.js';
import { api } from '../api.js';

export async function renderProjects(root, { me, refresh }) {
  const projects = await api('GET', '/api/projects');
  const isAdmin = me.role === 'admin';
  const row = (p) => `
    <li data-id="${p.id}" data-name="${p.name}">
      ${p.name}
      <a class="button" href="/api/projects/${p.id}/archive.zip" download>${t('common.download')}</a>
      ${isAdmin ? `<button class="delete danger">${t('common.delete')}</button>` : ''}
    </li>`;
  root.innerHTML = `
    <h1>${t('projects.title')}</h1>
    <h2>${t('projects.pinned')}</h2>
    <ul>
      ${projects.filter((p) => p.pinned).map((p) => `<li data-id="${p.id}">${p.name} <button class="unpin">${t('common.remove')}</button></li>`).join('')}
    </ul>
    <ul>${projects.map(row).join('')}</ul>
  `;
  root.addEventListener('click', async (event) => {
    const item = event.target.closest('li');
    if (event.target.matches('.unpin')) {
      await api('POST', `/api/projects/${item.dataset.id}/pin`, { pinned: false });
      refresh();
    }
    if (event.target.matches('.delete') && confirm(t('projects.delete_confirm', { name: item.dataset.name }))) {
      await api('DELETE', `/api/projects/${item.dataset.id}`);
      refresh();
    }
  });
}
