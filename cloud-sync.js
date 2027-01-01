/* Rupipoy Cloud Sync Adapter — Clerk Auth + Neon PostgreSQL + Cloudinary
 * Muat script ini di index.html setelah deploy ke Cloudflare Pages.
 * Jika dijalankan secara lokal (file://), aplikasi tetap memakai localStorage.
 */
window.RupipoyCloud = (() => {
  let clerk = null;
  let tokenGetter = async () => '';

  async function api(path, opts = {}) {
    const token = await tokenGetter();
    const headers = { ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (opts.body && !(opts.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(opts.body);
    }
    const res = await fetch(path, { ...opts, headers });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `HTTP ${res.status}`);
    if (res.status === 204 || res.headers.get('content-length') === '0') return {};
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : {};
  }

  async function init() {
    if (location.protocol === 'file:') return { mode: 'local' };
    const cfg = await fetch('/api/config').then(r => r.json()).catch(() => ({}));
    if (!cfg.clerkPublishableKey || !window.Clerk) return { mode: 'local' };
    clerk = window.Clerk;
    await clerk.load({ publishableKey: cfg.clerkPublishableKey });
    if (!clerk.user) {
      return { mode: 'signed-out', signIn: () => clerk.openSignIn() };
    }
    tokenGetter = () => clerk.session.getToken();
    const remoteState = await api('/api/state');
    return {
      mode: 'cloud',
      user: clerk.user,
      state: remoteState,
      signOut: () => clerk.signOut()
    };
  }

  return {
    init,
    setTokenGetter: fn => { tokenGetter = fn; },
    loadState: () => api('/api/state'),
    saveOrderNote: orderNote => api('/api/order-note', { method: 'PUT', body: { orderNote } }),
    adminListUsers: () => api('/api/admin'),
    adminSetStatus: (userId, status) => api('/api/admin', { method: 'PUT', body: { userId, status } }),
    saveProfile: body => api('/api/profile', { method: 'PUT', body }),
    addTransaction: body => api('/api/transactions', { method: 'POST', body }),
    deleteTransaction: id => api(`/api/transactions?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    addWallet: body => api('/api/wallets', { method: 'POST', body }),
    updateWallet: body => api('/api/wallets', { method: 'PUT', body }),
    deleteWallet: id => api(`/api/wallets?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    saveBudget: body => api('/api/budgets', { method: 'PUT', body }),
    deleteBudget: categoryId => api(`/api/budgets?categoryId=${encodeURIComponent(categoryId)}`, { method: 'DELETE' }),
    addGoal: body => api('/api/goals', { method: 'POST', body }),
    updateGoal: body => api('/api/goals', { method: 'PUT', body }),
    deleteGoal: id => api(`/api/goals?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    saveBill: body => api('/api/bills', { method: 'POST', body }),
    updateBill: (id, lastPaidMonth) => api('/api/bills', { method: 'PUT', body: { id, lastPaidMonth } }),
    deleteBill: id => api(`/api/bills?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    saveDebt: body => api('/api/debts', { method: 'POST', body }),
    updateDebt: (id, status) => api('/api/debts', { method: 'PUT', body: { id, status } }),
    deleteDebt: id => api(`/api/debts?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    deleteAccount: () => api('/api/profile', { method: 'DELETE' }),
    listTransactionsMore: (before, limit = 100) => api(`/api/transactions?before=${encodeURIComponent(before)}&limit=${encodeURIComponent(limit)}`),
    async uploadReceipt(dataUrl) {
      const blob = await (await fetch(dataUrl)).blob();
      const form = new FormData();
      form.append('file', blob, 'struk.jpg');
      return api('/api/upload-receipt', { method: 'POST', body: form });
    }
  };
})();
