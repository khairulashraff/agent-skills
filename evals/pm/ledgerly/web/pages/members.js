import { t } from '../i18n.js';
import { api } from '../api.js';

export async function renderMembers(root, { me, refresh }) {
  const members = await api('GET', '/api/members');
  const isAdmin = me.role === 'admin';
  root.innerHTML = `
    <h1>${t('members.title')}</h1>
    <ul>
      ${members.map((m) => `
        <li data-id="${m.id}" data-name="${m.name}">
          ${m.name} (${m.email})
          ${isAdmin && m.role !== 'admin' ? `<button class="remove danger">${t('common.remove')}</button>` : ''}
        </li>`).join('')}
    </ul>
  `;
  root.addEventListener('click', async (event) => {
    if (!event.target.matches('.remove')) return;
    const item = event.target.closest('li');
    if (confirm(t('members.remove_confirm', { name: item.dataset.name, org: me.org.name }))) {
      await api('DELETE', `/api/members/${item.dataset.id}`);
      refresh();
    }
  });
}
