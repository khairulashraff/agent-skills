import { t } from '../i18n.js';
import { api } from '../api.js';

export async function renderPlan(root, { me, plan, refresh }) {
  const isAdmin = me.role === 'admin';
  const card = me.payment_card;
  root.innerHTML = `
    <h1>${t('plan.title')}</h1>
    <p>${t('plan.term', { months: plan.term_months, end: plan.current_term_end })}</p>
    <p>${t('plan.balance', { credits: plan.credit_balance })}</p>
    ${isAdmin ? `
      <h2>${t('plan.buy_title')}</h2>
      <input id="credits" type="number" step="100" value="1000" />
      <p id="total"></p>
      <button id="buy">${t('common.buy')}</button>
      ${card ? `<p>${t('plan.card', card)} <button id="remove-card">${t('common.remove')}</button></p>` : ''}
    ` : ''}
  `;
  if (!isAdmin) return;

  const input = root.querySelector('#credits');
  const showTotal = async () => {
    const quote = await api('GET', `/api/credit-quote?credits=${input.value}`);
    root.querySelector('#total').textContent = t('plan.total', { total: quote.total });
  };
  input.addEventListener('change', showTotal);
  showTotal();

  root.querySelector('#buy').addEventListener('click', async () => {
    await api('POST', '/api/credit-purchase', { credits: Number(input.value) });
    refresh();
  });
  root.querySelector('#remove-card')?.addEventListener('click', async () => {
    await api('DELETE', '/api/payment-card');
    refresh();
  });
}
