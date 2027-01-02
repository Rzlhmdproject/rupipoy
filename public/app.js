/* Ikon brand Rupipoy — Futuristic Geometric Duotone (Rubah Sang Akuntan)
   Layer kaca transparan + sudut geometris presisi + aksen inti emas/brand. */
const gl = (d, op = '.26') => `<path d="${d}" fill="currentColor" opacity="${op}" stroke="none"/>`;
const gl2 = (d, op = '.18') => `<path d="${d}" fill="#fff" opacity="${op}" stroke="none"/>`;
const ln = d => `<path d="${d}"/>`;
const dot = (cx, cy, r = 1.25) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--gold, #F2B93B)" stroke="none"/>`;

const ICONS = {
  // Menu Layanan (Futuristic geometric)
  topup:
    gl('M3 9.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z') +
    gl2('M6 6.5h12l2.2 3H3.8z', '.32') +
    ln('M3 9.5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z') +
    ln('M7 6.5l8.5-3.2 2 3.2M12 11v5M9.5 13.5h5') +
    dot(17.5, 13.5, 1.1),
  note:
    gl('M5 4a2.5 2.5 0 0 1 2.5-2.5H15l4 4V19a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 19z') +
    gl2('M15 1.5l4 4h-3a1 1 0 0 1-1-1z', '.35') +
    ln('M5 4a2.5 2.5 0 0 1 2.5-2.5H15l4 4V19a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 19z') +
    ln('M15 1.5V4.5a1 1 0 0 0 1 1h3M8.5 10h7M8.5 13.5h5M8.5 17h3.5') +
    dot(15.5, 17, 1.1),
  scan:
    gl('M7 7h10v10H7z', '.22') +
    gl2('M7 7h10v3.5H7z', '.28') +
    ln('M4 8V6a2.5 2.5 0 0 1 2.5-2.5H8.5M15.5 3.5h2A2.5 2.5 0 0 1 20 6v2M20 16v2a2.5 2.5 0 0 1-2.5 2.5h-2M8.5 20.5h-2A2.5 2.5 0 0 1 4 18v-2') +
    ln('M6.5 12h11') +
    dot(12, 12, 1.5),
  mic:
    gl('M8.5 5.5a3.5 3.5 0 0 1 7 0v5a3.5 3.5 0 0 1-7 0z', '.3') +
    gl2('M10 4a2 2 0 0 1 2-2v7a2 2 0 0 1-2-2z', '.28') +
    ln('M8.5 5.5a3.5 3.5 0 0 1 7 0v5a3.5 3.5 0 0 1-7 0z') +
    ln('M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7') +
    dot(18.5, 5.5, 1.15),
  piggy:
    gl('M4.5 12.5a7.5 6.5 0 0 1 15 0c0 3.6-3.3 6.5-7.5 6.5s-7.5-2.9-7.5-6.5z', '.28') +
    gl2('M7 9.5c2-1.8 6-2 9 0', '.3') +
    ln('M5.5 9.5C7 7.3 9.5 6 12 6c1.5 0 2.8.3 4 .9L19 5.2v3.3c1 .9 1.6 2 1.8 3.2H22v3.3h-1.6c-.6 1.2-1.6 2.1-2.9 2.7V20h-2.8v-1.2c-1.8.3-3.6.3-5.4 0V20H6.5v-2.1C4.7 16.9 3.5 15 3.5 12.8c0-1.3.7-2.4 2-3.3z') +
    ln('M9.5 10h5') +
    dot(16.2, 12.2, 1.05),
  ticket:
    gl('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.6a2.4 2.4 0 0 0 0 4.8V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.6a2.4 2.4 0 0 0 0-4.8z', '.26') +
    gl2('M5 5h14l-1.5 3.5H6.5z', '.26') +
    ln('M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.6a2.4 2.4 0 0 0 0 4.8V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.6a2.4 2.4 0 0 0 0-4.8z') +
    ln('M9 15l6-6') +
    dot(9.2, 9.2, 1.15) + dot(14.8, 14.8, 1.15),
  chart:
    gl('M4 13h4v7H4zM10 6h4v14h-4zM16 10h4v10h-4z', '.28') +
    gl2('M10 6h4v4h-4z', '.32') +
    ln('M4 20v-7h4v7M10 20V6h4v14M16 20v-10h4v10M2.5 20h19') +
    dot(12, 3.8, 1.2),
  export:
    gl('M5 3.5A2 2 0 0 1 7 1.5h7l5 5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z', '.24') +
    gl2('M14 1.5l5 5h-3.5A1.5 1.5 0 0 1 14 5z', '.35') +
    ln('M5 3.5A2 2 0 0 1 7 1.5h7l5 5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM14 1.5V5a1.5 1.5 0 0 0 1.5 1.5H19') +
    ln('M12 10.5v6.5M9.2 14.2 12 17l2.8-2.8') +
    dot(8, 8.5, 0.9),

  // Kategori
  food:
    gl('M3 11.5h18a9 8.2 0 0 1-18 0z', '.28') +
    gl2('M5.5 11.5h13a6.5 3.2 0 0 1-13 0z', '.25') +
    ln('M3 11.5h18a9 8.2 0 0 1-18 0zM8 21h8M8.5 7.5c-1-1.5 1-2.5 0-4M12.5 7.5c-1-1.5 1-2.5 0-4M16.5 7.5c-1-1.5 1-2.5 0-4') +
    dot(12, 15.2, 1.1),
  daily:
    gl('M4 10h16l-2 10H6z', '.28') +
    gl2('M5.5 10h13l-.7 3.5H6.2z', '.26') +
    ln('M3 10h18M4.5 10l1.8 10h11.4L19.5 10M8.5 10l3-6M15.5 10l-3-6M10 14v3M14 14v3') +
    dot(12, 17, 0.95),
  transport:
    gl('M6 12.5c0-2.5 2.5-4.5 6-4.5s6 2 6 4.5V16H6z', '.26') +
    ln('M5.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 17h8M5.5 12h7.5l2.5 5M18.5 17L16 8.5h-2.5') +
    dot(17, 8.5, 1.0),
  bills:
    gl('M13 2 5 13h6l-1 9 9-12h-6z', '.3') +
    gl2('M13 2 7 11h4l2-9z', '.3') +
    ln('M13 2 5 13h6l-1 9 9-12h-6z') +
    dot(12, 12.5, 1.05),
  lifestyle:
    gl('M7 8h10a4.8 4.8 0 0 1 4.2 7.5c-1.4 2.4-3.3.5-5-1H7.8c-1.7 1.5-3.6 3.4-5 1A4.8 4.8 0 0 1 7 8z', '.28') +
    ln('M7 8h10a4.8 4.8 0 0 1 4.2 7.5c-1.4 2.4-3.3.5-5-1H7.8c-1.7 1.5-3.6 3.4-5 1A4.8 4.8 0 0 1 7 8zM8 10v4M6 12h4') +
    dot(15.5, 11.2, 1.0) + dot(17.5, 13.2, 1.0),
  salary:
    gl('M2.5 6.5A2 2 0 0 1 4.5 4.5h15a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z', '.28') +
    gl2('M2.5 6.5h19v3.5h-19z', '.24') +
    ln('M2.5 6.5A2 2 0 0 1 4.5 4.5h15a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z') +
    dot(6.2, 12, 1.0) + dot(17.8, 12, 1.0),
  flame:
    gl('M12 2.5c1.5 4 6.5 6.2 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3 2-4.2 3.2-6.2 0 2 1 3 2 3 1-2 1.3-5.2 1.3-8.3z', '.32') +
    gl2('M12 12c1.2 1.6 2.5 2.5 2.5 4.5a2.5 2.5 0 0 1-5 0c0-1.6 1.2-2.8 2.5-4.5z', '.45') +
    ln('M12 2.5c1.5 4 6.5 6.2 6.5 11.5a6.5 6.5 0 0 1-13 0c0-3 2-4.2 3.2-6.2 0 2 1 3 2 3 1-2 1.3-5.2 1.3-8.3z') +
    dot(12, 17, 1.15),

  more:
    gl('M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4z', '.28') +
    ln('M4 6a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM13.5 6a2 2 0 0 1 2-2H18a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-2.5a2 2 0 0 1-2-2zM4 15.5a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z') +
    dot(16.75, 16.75, 2.5),

  // Navigasi utama (futuristic custom brand icons)
  navHome:
    gl('M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2h-3.5v-5.5h-5V21H6a2 2 0 0 1-2-2z', '.26') +
    ln('M3 10.5 12 3.5l9 7M5 9.8V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.8M9.5 21v-5.5h5V21') +
    dot(12, 10.8, 1.1),
  navPlan:
    gl('M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z', '.22') +
    gl('M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z', '.3') +
    ln('M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 12l4.5-4.5') +
    dot(12, 12, 1.25),
  navWallet:
    gl('M3 7.5A2.5 2.5 0 0 1 5.5 5h12A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3 16.5z', '.26') +
    ln('M3 7.5A2.5 2.5 0 0 1 5.5 5h12A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-12A2.5 2.5 0 0 1 3 16.5zM15.5 10.5H21v3.5h-5.5a1.75 1.75 0 0 1 0-3.5z') +
    dot(16.2, 12.25, 1.05),
  navProfile:
    gl('M12 4.5a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6zM5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5z', '.26') +
    ln('M12 4.5a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6zM5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5') +
    dot(17.5, 6.2, 1.05)
};

const brandIcon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
const tile = (name, tone = 'navy') => {
  const _m = { food: V53_CAT_ICONS?.food, daily: V53_CAT_ICONS?.daily, transport: V53_CAT_ICONS?.transport, bills: V53_CAT_ICONS?.bills, lifestyle: V53_CAT_ICONS?.lifestyle, salary: V53_CAT_ICONS?.salary, gift: V53_CAT_ICONS?.gift, voucher: V53_CAT_ICONS?.gift, other: V53_CAT_ICONS?.other, piggy: window.V52_ICONS?.planGoal, saving: window.V52_ICONS?.planGoal, topup: window.V52_ICONS?.topup };
  if (_m[name]) return `<span class="tile t-${tone} v53-tile-3d"><img class="v53-cat-img" src="${_m[name]}" alt=""></span>`;
  return `<span class="tile t-${tone}">${brandIcon(name)}</span>`;
};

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

/* Rupipoy v52 — Custom Matte-3D Brand Icon Pack */
const V52_ICONS = {"catat": "data:image/webp;base64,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", "scan": "data:image/webp;base64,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", "voice": "data:image/webp;base64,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", "topup": "data:image/webp;base64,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", "navHome": "data:image/webp;base64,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", "navPlan": "data:image/webp;base64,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", "navWallet": "data:image/webp;base64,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", "navProfile": "data:image/webp;base64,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", "planBudget": "data:image/webp;base64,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", "planGoal": "data:image/webp;base64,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", "planBill": "data:image/webp;base64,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", "planDebt": "data:image/webp;base64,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", "appIcon": "data:image/webp;base64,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"};
window.V52_ICONS = V52_ICONS;
const V53_CAT_ICONS = {"food": "data:image/webp;base64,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", "daily": "data:image/webp;base64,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", "transport": "data:image/webp;base64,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", "bills": "data:image/webp;base64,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", "lifestyle": "data:image/webp;base64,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", "salary": "data:image/webp;base64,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", "gift": "data:image/webp;base64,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", "other": "data:image/webp;base64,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"};
window.V53_CAT_ICONS = V53_CAT_ICONS;

/* === Hoisted Keys & Sync/PIN Helpers (anti-TDZ) === */
var PIN_KEY = 'rupipoy_pin_hash_v1';
var PIN_LEN_KEY = 'rupipoy_pin_len_v1';
var SYNC_Q_KEY = 'rupipoy_sync_queue_v1';
function hasAppPin() { try { return !!localStorage.getItem(PIN_KEY); } catch { return false; } }
function getAppPinLen() { try { return Math.min(6, Math.max(4, +(localStorage.getItem(PIN_LEN_KEY) || 4))); } catch { return 4; } }
const DENSITY_KEY = 'rupipoy_density_v1';
function getDensity() { try { return localStorage.getItem(DENSITY_KEY) === 'compact' ? 'compact' : 'standard'; } catch { return 'standard'; } }
function applyDensity(d) { document.documentElement.dataset.density = d === 'compact' ? 'compact' : 'standard'; }
applyDensity(getDensity());
function toggleDensity() {
  const next = getDensity() === 'compact' ? 'standard' : 'compact';
  try { localStorage.setItem(DENSITY_KEY, next); } catch {}
  applyDensity(next); haptic(10); render();
  toast(next === 'compact' ? 'Tampilan Kompak aktif' : 'Tampilan Standar aktif');
}
function getPrevMonthKey() {
  const [y, m] = MONTH.split('-').map(Number);
  const d = new Date(y, m - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}
function monthTotals(mk) {
  const list = state.transactions.filter(t => String(t.date).startsWith(mk));
  return {
    inc: sum(list.filter(t => t.type === 'income'), t => t.amount),
    exp: sum(list.filter(t => t.type === 'expense'), t => t.amount)
  };
}
function smartAlertHtml() {
  const todayDay = new Date().getDate();
  const urgentBill = (state.recurringBills || []).find(b => b.lastPaidMonth !== MONTH && (b.dueDay - todayDay) <= 3);
  if (urgentBill) {
    const diff = urgentBill.dueDay - todayDay;
    const late = diff < 0;
    const txt = late ? `Tagihan <b>${esc(urgentBill.name)}</b> terlambat (${Math.abs(diff)} hr)!` : diff === 0 ? `Tagihan <b>${esc(urgentBill.name)}</b> jatuh tempo hari ini!` : `Tagihan <b>${esc(urgentBill.name)}</b> jatuh tempo ${diff} hari lagi.`;
    return `<div class="smart-alert ${late || diff === 0 ? 'is-danger' : ''}"><span>${txt}</span><button type="button" class="sa-go tap" data-action="go-plan" data-id="tagihan">Lihat</button></div>`;
  }
  const cs = byCategory();
  for (const [cid, lim] of Object.entries(state.budgets || {})) {
    if (!lim) continue;
    const u = cs[cid] || 0, p = pct(u, lim);
    if (p >= 80) {
      const c = category(cid);
      const over = p > 100;
      return `<div class="smart-alert ${over ? 'is-danger' : ''}"><span>${over ? `Budget <b>${esc(c.name)}</b> melewati batas (${p}%)!` : `Budget <b>${esc(c.name)}</b> sudah terpakai ${p}%.`}</span><button type="button" class="sa-go tap" data-action="go-plan" data-id="budget">Cek</button></div>`;
    }
  }
  return '';
}
function compressReceiptImage(dataUrl, { maxDim = 1400, quality = 0.80, rotateDeg = 0, crop = 'full', contrast = 'normal' } = {}) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (crop === 'top') { sh = Math.round(img.height * 0.72); }
      else if (crop === 'center') { sx = Math.round(img.width * 0.08); sw = Math.round(img.width * 0.84); sy = Math.round(img.height * 0.08); sh = Math.round(img.height * 0.84); }
      const rot = ((rotateDeg % 360) + 360) % 360;
      const swap = rot === 90 || rot === 270;
      const tw0 = swap ? sh : sw, th0 = swap ? sw : sh;
      const scale = Math.min(1, maxDim / Math.max(tw0, th0));
      const cw = Math.max(1, Math.round(tw0 * scale)), ch = Math.max(1, Math.round(th0 * scale));
      const cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      const ctx = cv.getContext('2d');
      if (contrast === 'high') ctx.filter = 'contrast(1.38) brightness(1.04)';
      else if (contrast === 'faded') ctx.filter = 'grayscale(1) contrast(1.85) brightness(1.12)';
      ctx.translate(cw / 2, ch / 2);
      ctx.rotate((rot * Math.PI) / 180);
      const dw = swap ? ch : cw, dh = swap ? cw : ch;
      ctx.drawImage(img, sx, sy, sw, sh, -dw / 2, -dh / 2, dw, dh);
      try { resolve(cv.toDataURL('image/jpeg', quality)); } catch { resolve(dataUrl); }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
const THEME_KEY = 'rupipoy_theme_v1';
const PWA_DISMISS_KEY = 'rupipoy_pwa_dismiss_v1';
let deferredInstallPrompt = null;
function getTheme() { try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch { return 'light'; } }
function applyTheme(t) {
  const mode = t === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', mode === 'dark' ? '#0F1422' : '#F6F1EA');
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.setAttribute('aria-label', mode === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    btn.setAttribute('title', mode === 'dark' ? 'Mode Terang' : 'Mode Gelap');
    btn.innerHTML = `<i data-lucide="${mode === 'dark' ? 'sun' : 'moon'}"></i>`;
    try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); } catch {}
  }
}
applyTheme(getTheme());
/* === Rupipoy v45: In-App Luxury Confirm & Prompt Helpers (Zero native dialogs) === */
function rpOpenDialog({ title = 'Konfirmasi', message = '', tone = 'warn', iconName = 'alert-circle', confirmText = 'Ya, lanjutkan', cancelText = 'Batal', showInput = false, placeholder = '', inputType = 'text', defaultValue = '' }) {
  return new Promise(resolve => {
    const host = document.getElementById('rpDialogHost');
    if (!host) { resolve(showInput ? null : false); return; }
    const escTxt = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    const btnCls = tone === 'danger' ? 'btn-danger' : 'btn-primary';
    host.innerHTML = `<div class="rp-dlg-card" role="alertdialog" aria-modal="true" aria-labelledby="rpDlgTitle">
      <div class="rp-dlg-icon is-${escTxt(tone)}"><i data-lucide="${escTxt(iconName)}"></i></div>
      <h3 class="rp-dlg-title" id="rpDlgTitle">${escTxt(title)}</h3>
      <p class="rp-dlg-msg">${escTxt(message)}</p>
      ${showInput ? `<input id="rpDlgInput" class="rp-dlg-input" type="${escTxt(inputType)}" placeholder="${escTxt(placeholder)}" value="${escTxt(defaultValue)}" autocomplete="off">` : ''}
      <div class="rp-dlg-actions">
        <button type="button" class="btn btn-soft tap" data-dlg="cancel">${escTxt(cancelText)}</button>
        <button type="button" class="btn ${btnCls} tap" data-dlg="ok">${escTxt(confirmText)}</button>
      </div>
    </div>`;
    host.hidden = false;
    try { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); } catch {}
    const inp = host.querySelector('#rpDlgInput');
    if (inp) setTimeout(() => { try { inp.focus(); inp.select(); } catch {} }, 40);
    const done = val => {
      document.removeEventListener('keydown', onKey);
      host.hidden = true;
      host.innerHTML = '';
      resolve(val);
    };
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); done(showInput ? null : false); }
      if (e.key === 'Enter' && (inp || e.target?.closest?.('.rp-dlg-card'))) {
        e.preventDefault();
        done(showInput ? (inp ? inp.value : '') : true);
      }
    };
    document.addEventListener('keydown', onKey);
    host.onclick = e => {
      if (e.target === host) return done(showInput ? null : false);
      const b = e.target.closest('[data-dlg]');
      if (!b) return;
      if (b.dataset.dlg === 'cancel') return done(showInput ? null : false);
      return done(showInput ? (inp ? inp.value : '') : true);
    };
  });
}
function rpConfirm(message, opts = {}) {
  return rpOpenDialog({
    title: opts.title || 'Konfirmasi',
    message,
    tone: opts.tone || 'warn',
    iconName: opts.icon || (opts.tone === 'danger' ? 'trash-2' : opts.tone === 'ok' ? 'check-circle-2' : 'alert-triangle'),
    confirmText: opts.confirmText || 'Ya, lanjut',
    cancelText: opts.cancelText || 'Batal'
  });
}
function rpPrompt(message, opts = {}) {
  return rpOpenDialog({
    title: opts.title || 'Masukkan Detail',
    message,
    tone: opts.tone || 'navy',
    iconName: opts.icon || 'edit-3',
    confirmText: opts.confirmText || 'Simpan',
    cancelText: opts.cancelText || 'Batal',
    showInput: true,
    placeholder: opts.placeholder || '',
    inputType: opts.inputType || 'text',
    defaultValue: opts.defaultValue || ''
  });
}
function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, next); } catch {}
  applyTheme(next);
  haptic(10);
  render();
  toast(next === 'dark' ? 'Mode Gelap aktif' : 'Mode Terang aktif');
}
function haptic(ms = 12) {
  try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms); } catch {}
}
function isStandalonePwa() {
  try { return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true; } catch { return false; }
}
function shouldShowPwaBanner() {
  try {
    if (window.PREVIEW || isStandalonePwa()) return false;
    if (localStorage.getItem(PWA_DISMISS_KEY) === '1') return false;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    return Boolean(deferredInstallPrompt) || isMobile;
  } catch { return false; }
}
function pwaBannerHtml() {
  if (!shouldShowPwaBanner()) return '';
  return `<div class="pwa-banner" id="pwaBanner">
    <div class="pwa-banner-txt">
      <b>Pasang Rupipoy di Layar Utama</b>
      <span>Buka lebih cepat seperti aplikasi &amp; tetap jalan saat offline.</span>
    </div>
    <button type="button" class="pwa-go tap" data-action="pwa-install">Pasang</button>
    <button type="button" class="pwa-x tap" data-action="pwa-dismiss" aria-label="Tutup banner">&times;</button>
  </div>`;
}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  if (state?.nav === 'beranda') render();
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  try { localStorage.setItem(PWA_DISMISS_KEY, '1'); } catch {}
  document.getElementById('pwaBanner')?.remove();
});
function loadSyncQueue() { try { const q = JSON.parse(localStorage.getItem(SYNC_Q_KEY) || '[]'); return Array.isArray(q) ? q : []; } catch { return []; } }
function saveSyncQueue(q) { try { localStorage.setItem(SYNC_Q_KEY, JSON.stringify(q)); } catch {} }

/* ================= 1. KONSTANTA ================= */
const isoDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const TODAY = window.PREVIEW ? '2026-12-29' : isoDate(new Date());   // pratinjau dikunci agar cocok dengan data contoh
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00'); d.setDate(d.getDate() + n); return isoDate(d); };
const fmtDate = (iso, opt) => new Date(iso + 'T00:00').toLocaleDateString('id-ID', opt);
const MONTH = TODAY.slice(0, 7);
const MONTH_NAME = fmtDate(TODAY, { month: 'long' }), MONTH_SHORT = fmtDate(TODAY, { month: 'short' });
const STORE_KEY = 'rupipoy_prod_v1';         // sama dengan versi lama, data pengguna tetap terbaca
const CATEGORIES = [
  { id: 'food',      name: 'Makanan & Minuman',    short: 'Makan',      tone: 'fox',  color: '#E06A12', icon: 'food' },
  { id: 'daily',     name: 'Belanja Harian',       short: 'Harian',     tone: 'blue', color: '#2B6C99', icon: 'daily' },
  { id: 'transport', name: 'Transportasi',         short: 'Transport',  tone: 'gold', color: '#D99A14', icon: 'transport' },
  { id: 'bills',     name: 'Tagihan & Utilitas',   short: 'Tagihan',    tone: 'navy', color: '#27324F', icon: 'bills' },
  { id: 'lifestyle', name: 'Belanja & Gaya Hidup', short: 'Gaya hidup', tone: 'plum', color: '#8E3345', icon: 'lifestyle' },
  { id: 'saving',    name: 'Tabungan',             short: 'Tabungan',   tone: 'fox',  color: '#17704A', icon: 'piggy' },
  { id: 'salary',    name: 'Gaji & Pemasukan',     short: 'Pemasukan',  tone: 'navy', color: '#17704A', icon: 'salary' }
];
const EXPENSE_CATS = CATEGORIES.filter(c => !['salary', 'saving'].includes(c.id));
const TYPE_LABELS = { expense: 'Pengeluaran', income: 'Pemasukan', topup: 'Isi Saldo', saving: 'Tabungan' };
/* ================= 2. STATE ================= */
const tx = (id, type, desc, amount, walletId, categoryId, date, time, source, voucherSaved = 0, extra = {}) => ({ id, type, desc, amount, walletId, categoryId, date, time, source, voucherSaved, ...extra });
function defaultState() {
  return {
    nav: 'beranda',
    profileName: 'Pengguna',
    hideBalance: false,
    streakDays: 0,
    streakBest: 0,
    totalActiveDays: 0,
    lastLogDate: null,
    budgets: {},
    weeklyOverAmount: 0,
    showWeeklyCheckin: false,
    savingsGoals: [],
    recurringBills: [],
    debts: [],
    wallets: [
      { id: 'bank', name: 'Rekening Utama', balance: 0 },
      { id: 'ewallet', name: 'E-Wallet', balance: 0 },
      { id: 'cash', name: 'Dompet Tunai', balance: 0 }
    ],
    transactions: [],
    nextId: 1
  };
}
let state = defaultState();
try {
  const s = JSON.parse(localStorage.getItem(STORE_KEY));
  if (s && Array.isArray(s.wallets) && s.wallets.length && Array.isArray(s.transactions)) {
    state = { ...state, ...s };
    if (!state.profileName || state.profileName.trim().toLowerCase() === 'kiya') state.profileName = 'Pengguna';
    if (!state.budgets || typeof state.budgets !== 'object') state.budgets = defaultState().budgets;
    if (!Array.isArray(state.savingsGoals)) state.savingsGoals = defaultState().savingsGoals;
    if (!Array.isArray(state.recurringBills)) state.recurringBills = [];
    if (!Array.isArray(state.debts)) state.debts = [];
    if (!['beranda', 'rencana', 'dompet', 'profil'].includes(state.nav)) state.nav = 'beranda';
  }
} catch (e) {}
if (state.lastLogDate !== TODAY && state.lastLogDate !== addDays(TODAY, -1)) state.streakDays = 0;
const loggedToday = () => state.lastLogDate === TODAY;
const persist = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} };
let cloudMode = 'local', cloudUser = null;
const cloudOk = () => cloudMode === 'cloud' && window.RupipoyCloud;
const cloudCall = fn => { if (!cloudOk()) return; Promise.resolve().then(fn).catch(err => console.warn('Cloud sync:', err?.message || err)); };
const ui = { insightTab: 'statistik', planTab: 'budget', filter: 'all', histMonth: 'all', histSort: 'newest', histCat: 'all', histWallet: 'all', query: '', scanEd: { raw: null, rot: 0, crop: 'full', contrast: 'normal' }, voice: { items: [], index: 0 }, receipt: null, photo: null, speech: null, manual: null, camStream: null, camFacing: 'environment', lastTxId: null };

/* ================= 3. UTIL & SELECTOR ================= */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rp = n => `${n < 0 ? '-' : ''}Rp ${Math.abs(Math.round(n || 0)).toLocaleString('id-ID')}`;
const rpShort = n => Math.abs(n) >= 1e6 ? `Rp ${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })}jt` : Math.abs(n) >= 1e3 ? `Rp ${Math.round(n / 1e3)}rb` : rp(n);
const hidden = n => state.hideBalance ? 'Rp ••••••' : rp(n);
const sum = (arr, f) => arr.reduce((s, x) => s + f(x), 0);
const pct = (a, b) => b > 0 ? Math.min(100, Math.round(a / b * 100)) : 0;
const CUSTOM_COLORS = ['#8E3345', '#2B6C99', '#17704A', '#D99A14', '#E06A12', '#5B4B8A'];
const category = id => {
  const found = CATEGORIES.find(c => c.id === id);
  if (found) return found;
  const label = String(id || 'Lainnya').replace(/^custom:/i, '').replace(/[_-]+/g, ' ').trim() || 'Lainnya';
  const pretty = label.replace(/\b\w/g, ch => ch.toUpperCase());
  const hash = [...pretty].reduce((h, c) => h + c.charCodeAt(0), 0);
  const tones = ['plum', 'blue', 'navy', 'gold', 'fox'];
  return {
    id,
    name: pretty,
    short: pretty.length > 12 ? pretty.slice(0, 11) + '…' : pretty,
    tone: tones[hash % tones.length],
    color: CUSTOM_COLORS[hash % CUSTOM_COLORS.length],
    icon: 'note'
  };
};
const wallet = id => state.wallets.find(w => w.id === id) || state.wallets[0] || { id: 'bank', name: 'Rekening Utama', balance: 0 };
const walletOrNull = id => state.wallets.find(w => w.id === id) || null;
const walletName = id => walletOrNull(id)?.name || 'Dompet terhapus';
const monthTx = type => state.transactions.filter(t => t.type === type && t.date.startsWith(MONTH));
const spent = () => sum(monthTx('expense'), t => t.amount);
const income = () => sum(monthTx('income'), t => t.amount);
const vouchers = () => state.transactions.filter(t => t.voucherSaved > 0);
const byCategory = () => monthTx('expense').reduce((m, t) => (m[t.categoryId] = (m[t.categoryId] || 0) + t.amount, m), {});
const nowTime = () => new Date().toTimeString().slice(0, 5);
const shortDate = d => fmtDate(d, { day: 'numeric', month: 'short' });
const displayName = () => (state.profileName || 'Pengguna').trim() || 'Pengguna';

/* ================= 4. MUTASI DATA ================= */
function applyBalance(t, dir) {
  const target = walletOrNull(t.walletId);
  if (t.type === 'topup') {
    if (target) target.balance += t.amount * dir;
    if (t.fromId && t.fromId !== t.walletId) {
      const srcW = walletOrNull(t.fromId);
      if (srcW) srcW.balance -= t.amount * dir;
    }
  } else if (t.type === 'income') {
    if (target) target.balance += t.amount * dir;
  } else {
    if (target) target.balance -= t.amount * dir;
  }
}
function addTx(data) {
  const receiptPhoto = data.receiptPhoto || null;
  const cleanData = { ...data }; delete cleanData.receiptPhoto;
  const t = { id: state.nextId++, date: TODAY, time: nowTime(), source: 'Manual', voucherSaved: 0, categoryId: 'salary', ...cleanData };
  applyBalance(t, 1);
  state.transactions.unshift(t);
  if (cloudOk()) {
    (async () => {
      let receiptKey = t.receiptKey || null;
      if (receiptPhoto && typeof receiptPhoto === 'string' && receiptPhoto.startsWith('data:image/')) {
        const up = await window.RupipoyCloud.uploadReceipt(receiptPhoto).catch(() => null);
        if (up?.key) { receiptKey = up.key; t.receiptKey = up.key; }
      }
      const res = await window.RupipoyCloud.addTransaction({ ...t, receiptKey });
      if (res?.id) { t.id = res.id; persist(); }
    })().catch(err => console.warn('Cloud addTx:', err?.message || err));
  }
  // Urutkan agar transaksi terbaru selalu di atas (berdasarkan tanggal & jam)
  state.transactions.sort((a, b) => (b.date + ' ' + b.time).localeCompare(a.date + ' ' + a.time) || (Number(b.id) - Number(a.id)));
  if (t.date === TODAY && !loggedToday()) {                  // streak naik sekali per hari
    state.lastLogDate = TODAY; state.streakDays += 1; state.totalActiveDays += 1;
    state.streakBest = Math.max(state.streakBest, state.streakDays);
  }
  ui.lastTxId = t.id;
  haptic(12);
  persist();
  return t;
}
function deleteTxById(id) {
  const i = state.transactions.findIndex(t => String(t.id) === String(id));
  if (i < 0) return null;
  const [removed] = state.transactions.splice(i, 1);
  applyBalance(removed, -1);
  // Jika transaksi tabungan dihapus, kembalikan nominal di target tabungan terkait
  if (removed.type === 'saving' && removed.goalId) {
    const goal = state.savingsGoals.find(g => g.id === removed.goalId);
    if (goal) goal.saved = Math.max(0, goal.saved - removed.amount);
      cloudCall(() => window.RupipoyCloud.updateGoal({ id: goal.id, saved: goal.saved }));
  }
  if (cloudOk()) cloudCall(() => window.RupipoyCloud.deleteTransaction(removed.id));
  persist();
  return removed;
}

/* ================= 5. KOMPONEN ================= */
const icon = n => `<i data-lucide="${n}"></i>`;
const popAvatar = (lg = false) => `<span class="clean-avatar ${lg ? 'lg' : ''}"><img src="${ASSETS.head}" alt="Avatar Rupipoy"></span>`;
const foxSrc = mode => mode === 'cheer' || mode === 'happy' ? (ASSETS.fox_happy || ASSETS.fox) : mode === 'shy' || mode === 'hide' ? (ASSETS.fox_shy || ASSETS.fox) : mode === 'sad' ? (ASSETS.fox_sad || ASSETS.fox) : ASSETS.fox;
const fox = (w, mode = '', attrs = '') => `<span class="fox ${mode}" style="width:${w}px" ${attrs}><span class="fox-body"><img src="${foxSrc(mode)}" alt="Maskot rubah Rupipoy" style="width:100%;height:auto;display:block;filter:drop-shadow(0 6px 12px rgba(23,30,52,.22))"></span></span>`;
const refreshIcons = () => { document.querySelectorAll('[data-bicon]').forEach(el => { if (!el.firstChild) el.innerHTML = brandIcon(el.dataset.bicon); }); window.lucide?.createIcons(); };
const bar = (p, color) => `<div class="bar"><i style="width:${p}%;${color ? `--c:${color}` : ''}"></i></div>`;
const walletOptions = (selectedId, includeNone = false) => `${includeNone ? `<option value="" ${!selectedId ? 'selected' : ''}>Top up eksternal (tidak potong dompet lain)</option>` : ''}${state.wallets.map(w => `<option value="${esc(w.id)}" ${w.id === selectedId ? 'selected' : ''}>${esc(w.name)} (${hidden(w.balance)})</option>`).join('')}`;

function txRow(t, { deletable = false, clickable = true } = {}) {
  const c = category(t.categoryId);
  const icName = t.type === 'topup' ? 'topup' : (t.type === 'saving' ? 'piggy' : c.icon || c.id);
  const icTone = t.type === 'topup' ? 'navy' : (t.type === 'saving' ? 'fox' : c.tone);
  const plus = t.type === 'income' || (t.type === 'topup' && !t.fromId);
  const isTransfer = t.type === 'topup' && t.fromId;
  const sign = isTransfer ? '' : (plus ? '+' : '-');
  const amtClass = plus ? 'pos' : (t.type === 'saving' ? '' : '');
  const meta = isTransfer ? `${esc(walletName(t.fromId))} → ${esc(walletName(t.walletId))}, ${shortDate(t.date)} ${esc(t.time)}` : `${esc(walletName(t.walletId))}, ${shortDate(t.date)} ${esc(t.time)}`;
  const inner = `${tile(icName, icTone)}
    <div class="grow"><p class="truncate" style="font-weight:700">${esc(t.desc)}${t.source && /struk|ocr/i.test(t.source) ? `<span class="src-badge is-struk">Struk</span>` : t.source && /suara|voice/i.test(t.source) ? `<span class="src-badge is-suara">Suara</span>` : ``}</p><p class="xs muted truncate">${meta}</p></div>
    <div style="text-align:right;flex:none"><p class="num ${amtClass}" style="font-weight:800">${state.hideBalance ? '••••' : sign + rp(t.amount)}</p>${t.voucherSaved ? `<p class="xs pos num">Hemat ${state.hideBalance ? '••' : rpShort(t.voucherSaved)}</p>` : ''}</div>`;
  if (deletable) {
    return `<div class="item">${clickable ? `<button class="row grow tx-click" style="padding:0;min-width:0" data-action="tx-detail" data-id="${t.id}">${inner}</button>` : inner}
      <button class="icon-btn tap neg" data-action="delete-tx" data-id="${t.id}" aria-label="Hapus ${esc(t.desc)}">${icon('trash-2')}</button></div>`;
  }
  return clickable
    ? `<button class="item tap tx-click" data-action="tx-detail" data-id="${t.id}">${inner}</button>`
    : `<div class="item">${inner}</div>`;
}

function streakCard(clickable = true) {
  const done = loggedToday();
  // Hitung hari Senin sampai Minggu pada minggu berjalan
  const nowObj = new Date(TODAY + 'T00:00');
  const dow = nowObj.getDay(); // 0=Min, 1=Sen, ..., 6=Sab
  const mondayOffset = dow === 0 ? -6 : 1 - dow;
  const labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const weekDays = labels.map((label, i) => {
    const iso = addDays(TODAY, mondayOffset + i);
    const hasTx = state.transactions.some(t => t.date === iso);
    const isToday = iso === TODAY;
    return { label, iso, ok: hasTx, isToday };
  });
  const doneCount = weekDays.filter(d => d.ok).length;
  const tag = clickable ? 'button' : 'div';
  return `<${tag} class="streak o4 ${clickable ? 'tap" data-action="open-streak' : ''}">
    <span class="row" style="align-items:center">
      <span class="grow" style="min-width:0;text-align:left">
        <span class="row" style="gap:8px;flex-wrap:wrap">
          <span class="tile t-fox" style="width:36px;height:36px;border-radius:12px">${brandIcon('flame')}</span>
          <span class="display" style="font-size:24px">${state.streakDays} hari</span>
          <span class="streak-meta">${doneCount}/7 minggu ini</span>
        </span>
        <span class="sm muted" style="display:block;margin-top:6px">${done ? 'Mantap! Catatan hari ini sudah aman.' : 'Catat hari ini biar streak tidak putus.'}</span>
      </span>
      ${fox(86, done ? 'cheer' : 'think')}
    </span>
    <span class="week week-7">${weekDays.map(d => `<span class="coin ${d.ok ? 'done' : ''} ${d.isToday ? 'is-today' : ''}"><i>${d.ok ? icon('check') : (d.isToday ? '•' : '')}</i><span>${d.label}</span></span>`).join('')}</span>
  </${tag}>`;
}
const services = [
  ['topup', 'Isi Saldo', 'navy', 'topup'],
  ['catat', 'Catat', 'fox', 'note'],
  ['scan', 'Scan Struk', 'gold', 'scan'],
  ['more', 'Lainnya', 'blue', 'more']
];
const moreServices = [
  ['voice', 'Suara', 'blue', 'mic'],
  ['nabung', 'Nabung', 'plum', 'piggy'],
  ['voucher', 'Voucher', 'rose', 'ticket'],
  ['stats', 'Statistik', 'navy', 'chart'],
  ['debts', 'Hutang', 'rose', 'wallet'],
  ['export', 'Ekspor', 'fox', 'export']
];

/* ================= 6. HALAMAN ================= */
/* --- Individual Batik / Megamendung Debit Card Assets (v37) --- */
const WC_CHIP_SVG = `<svg class="wc-chip-svg" viewBox="0 0 36 26" aria-hidden="true">
  <defs><linearGradient id="wcGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF0B8"/><stop offset="50%" stop-color="#E5B035"/><stop offset="100%" stop-color="#B07A12"/></linearGradient></defs>
  <rect x="1" y="1" width="34" height="24" rx="5" fill="url(#wcGold)" stroke="#8A5E08" stroke-width="1"/>
  <path d="M1 9h10v8H1M25 9h10v8H25M11 1v24M25 1v24M11 13h14" fill="none" stroke="#8A5E08" stroke-width="1.1" opacity=".75"/>
</svg>`;
const WC_NFC_SVG = `<svg class="wc-nfc-svg" viewBox="0 0 24 24" fill="none" stroke="#FFF5E9" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
  <path d="M8.5 16.5a6.5 6.5 0 0 1 0-9"/><path d="M12 19a10 10 0 0 1 0-14"/><path d="M15.5 21.5a13.5 13.5 0 0 1 0-19"/>
</svg>`;
function wcMotifSvg(kind) {
  if (kind === 'megamendung') {
    return `<svg viewBox="0 0 320 190" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g fill="none" stroke="#FDE7B6" stroke-width="2.2">
        <path d="M190 48c14-18 42-22 58-8 10-14 34-16 48-2 14-8 32-2 38 10"/>
        <path d="M175 68c18-24 52-28 74-10 14-18 44-20 62-2"/>
        <path d="M210 130c18-20 46-24 64-8 12-16 38-18 54-2"/>
        <path d="M192 152c22-24 56-28 80-10 14-16 42-18 60 0"/>
        <circle cx="242" cy="94" r="14"/><circle cx="242" cy="94" r="6"/>
        <circle cx="288" cy="108" r="11"/>
      </g>
    </svg>`;
  }
  if (kind === 'kawung') {
    return `<svg viewBox="0 0 320 190" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g fill="none" stroke="#FDE7B6" stroke-width="1.8">
        ${[210, 250, 290].map(x => [45, 85, 125, 165].map(y =>
          `<ellipse cx="${x-9}" cy="${y}" rx="9" ry="5"/><ellipse cx="${x+9}" cy="${y}" rx="9" ry="5"/><ellipse cx="${x}" cy="${y-9}" rx="5" ry="9"/><ellipse cx="${x}" cy="${y+9}" rx="5" ry="9"/>`
        ).join('')).join('')}
      </g>
    </svg>`;
  }
  return `<svg viewBox="0 0 320 190" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <g fill="none" stroke="#FDE7B6" stroke-width="2.2">
      ${[-40, 0, 40, 80, 120, 160].map(o => `<path d="M${170+o} 0 L${320+o} 150 M${185+o} 0 L${335+o} 150"/>`).join('')}
      ${[30, 80, 130].map(y => `<circle cx="${230 + (y%60)}" cy="${y}" r="8"/>`).join('')}
    </g>
  </svg>`;
}
const WC_UNIQUE_COLORS = [
  'wc-bank',     // 1. Deep Navy
  'wc-ewallet',  // 2. Sapphire Blue
  'wc-cash',     // 3. Warm Fox Orange
  'wc-emerald',  // 4. Emerald Green
  'wc-purple',   // 5. Royal Purple
  'wc-gold',     // 6. Warm Gold
  'wc-crimson',  // 7. Crimson Red
  'wc-teal',     // 8. Teal Cyan
  'wc-indigo',   // 9. Indigo Blue
  'wc-rose',     // 10. Rose Berry
  'wc-olive',    // 11. Olive Green
  'wc-slate'     // 12. Slate Graphite
];
function wcThemeFor(w, idx) {
  const n = String(w.name || '').toLowerCase();
  let label = 'Dompet', motif = ['megamendung', 'kawung', 'parang'][idx % 3];
  if (w.id === 'bank' || /bca|mandiri|bri|bni|bsi|cimb|permata|bank|debit|atm|jago|seabank|blu/.test(n)) {
    label = 'Bank / ATM'; motif = 'megamendung';
  } else if (w.id === 'ewallet' || /gopay|ovo|dana|shopee|linkaja|qris|e-?wallet|wallet|sakuku/.test(n)) {
    label = 'E-Wallet'; motif = 'kawung';
  } else if (w.id === 'cash' || /tunai|cash|dompet|uang|fisik/.test(n)) {
    label = 'Tunai'; motif = 'parang';
  }
  const cls = WC_UNIQUE_COLORS[idx % WC_UNIQUE_COLORS.length];
  return { cls, motif, label };
}
const views = {
  beranda() {
    const cats = Object.entries(byCategory()).sort((a, b) => b[1] - a[1]), total = spent();
    const foodBudget = state.budgets.food || 380000;
    const incNow = income(), netNow = incNow - total;
    const totalWallet = sum(state.wallets, w => w.balance);
    const prevT = monthTotals(getPrevMonthKey()), prevNet = prevT.inc - prevT.exp;
    const cfDelta = (prevT.exp > 0 || prevT.inc > 0) && prevNet !== 0 ? Math.round(((netNow - prevNet) / Math.abs(prevNet)) * 100) : null;

    // 4 menu inti saja di Beranda — rapi, fokus, tidak penuh sesak
    const essentialActions = [
      ['catat', 'Catat', 'note', 'is-primary'],
      ['scan', 'Scan Struk', 'scan', 'is-gold'],
      ['voice', 'Suara', 'mic', 'is-fox'],
      ['topup', 'Isi Saldo', 'topup', 'is-navy']
    ];

    return `${pwaBannerHtml()}${smartAlertHtml()}<div class="home v51-home"><div class="col">
      <section class="suit wallet o1 v51-hero">
        ${fox(164, state.hideBalance ? 'shy' : 'peek', 'data-action="hop" class="fox v51-hero-fox"')}
        <button class="strap tap" data-action="toggle-balance" aria-label="${state.hideBalance ? 'Tampilkan' : 'Sembunyikan'} saldo"><i>${icon(state.hideBalance ? 'eye-off' : 'eye')}</i><span>${state.hideBalance ? 'Lihat' : 'Tutup'}</span></button>
        <div class="wallet-top v51-wallet-top">
          <p class="v51-eyebrow">Total saldo</p>
          <p class="display num amount v51-balance" id="balance">${hidden(totalWallet)}</p>
          ${(incNow > 0 || total > 0) ? `<span class="cf-pill num v51-cf ${netNow >= 0 ? 'is-pos' : 'is-neg'}">${state.hideBalance ? '••••' : `${netNow >= 0 ? '+' : '-'}${rpShort(Math.abs(netNow))}`}${cfDelta !== null && !state.hideBalance ? ` · ${cfDelta >= 0 ? '+' : ''}${cfDelta}%` : ''}</span>` : ''}
        </div>
        <div class="v51-ledger num">
          <div><small>Masuk bulan ini</small><b>${state.hideBalance ? '••••' : rpShort(incNow)}</b></div>
          <i class="v51-ledger-sep" aria-hidden="true"></i>
          <div><small>Keluar bulan ini</small><b>${state.hideBalance ? '••••' : rpShort(total)}</b></div>
        </div>
      </section>

      <section class="v51-actions o2" aria-label="Menu utama">
        ${essentialActions.map(([a, l, ic, cls]) => {
          const imgUri = (window.V52_ICONS && V52_ICONS[a]) || '';
          const inner = imgUri ? `<img class="v52-ic-img v52-act-img" src="${imgUri}" alt="">` : icon(ic);
          return `<button type="button" class="v51-act-btn v52-has-3d ${cls} tap" data-action="service" data-id="${a}"><span class="v51-act-ic">${inner}</span><span class="v51-act-lbl">${l}</span></button>`;
        }).join('')}
      </section>

      <section class="stack-sm o6 v51-section">
        <div class="row between"><h2 class="h">Transaksi terakhir</h2><button class="v51-link-btn tap" data-action="history">Lihat semua →</button></div>
        <div class="card list v51-tx-card">${state.transactions.slice(0, 5).map(t => txRow(t)).join('') || emptyState('Belum ada catatan. Mulai dari tombol Catat, Scan Struk, atau Suara di atas.', '+ Catat pertama', 'service', 'catat')}</div>
      </section>
    </div><div class="col">
      <section class="card stack-sm o3"><div class="row between"><div><p class="sm muted">Pengeluaran ${MONTH_NAME}</p><p class="display num" style="font-size:26px">${hidden(total)}</p></div><button class="btn btn-sm btn-soft tap" data-action="service" data-id="stats">Rincian</button></div>
        ${total > 0 ? `<div class="split">${cats.map(([id, v]) => `<i style="flex:${v};--c:${category(id).color}"></i>`).join('')}</div>
        <div class="row" style="flex-wrap:wrap;gap:4px 14px">${cats.slice(0, 3).map(([id, v]) => `<span class="xs muted row" style="gap:6px"><i style="width:8px;height:8px;border-radius:3px;background:${category(id).color}"></i>${category(id).short} ${pct(v, total)}%</span>`).join('')}</div>`
        : `<div class="split-empty"></div><p class="xs muted">Belum ada pengeluaran bulan ini.</p>`}</section>
      ${streakCard()}
      ${state.showWeeklyCheckin ? `<section class="card stack-sm o5"><div class="row between"><h2 class="h">Cek mingguan</h2><span class="tag tag-warn num">+${state.hideBalance ? '••••' : rpShort(state.weeklyOverAmount)}</span></div>
        <p class="sm muted">Makanan &amp; Minuman minggu ini ${hidden(state.weeklyOverAmount)} di atas perkiraan. Anggap sekali saja, atau naikkan budget jadi ${hidden(foodBudget + 50000)} per bulan.</p>
        <div class="flow"><button class="btn btn-soft tap" data-action="checkin-once">Sekali saja</button><button class="btn btn-primary tap" data-action="checkin-adjust">Naikkan budget</button></div></section>` : ''}
    </div></div>`;
  },
  rencana() {
    const cs = byCategory(), budgetEntries = Object.entries(state.budgets);
    const limit = sum(budgetEntries, ([, x]) => x), used = sum(budgetEntries, ([k]) => cs[k] || 0);
    const rem = limit - used;
    const ptab = ui.planTab || 'budget';
    const unpaidBills = (state.recurringBills || []).filter(b => b.lastPaidMonth !== MONTH).length;
    const openDebts = (state.debts || []).filter(d => d.status !== 'paid').length;
    const _nowD = new Date();
    const _daysInMo = new Date(_nowD.getFullYear(), _nowD.getMonth() + 1, 0).getDate();
    const _daysLeft = Math.max(1, _daysInMo - _nowD.getDate() + 1);
    const _dailySafe = rem > 0 ? Math.floor(rem / _daysLeft) : 0;
    const _bPct = pct(used, limit);
    const _bStatus = rem < 0 ? { cls: 'is-bad', txt: 'Lewat batas' } : _bPct >= 80 ? { cls: 'is-warn', txt: 'Waspada' } : { cls: 'is-ok', txt: 'Aman' };
    const budgetSec = `
      <section class="suit v46-hero">
        <div class="row between" style="align-items:flex-start">
          <div><p class="sm" style="color:var(--peach)">Sisa budget ${MONTH_NAME}</p><p class="display num v46-hero-num">${hidden(rem)}</p></div>
          <span class="v46-status-pill ${_bStatus.cls}">${_bStatus.txt}</span>
        </div>
        ${bar(_bPct, rem < 0 ? 'var(--danger)' : _bPct >= 80 ? '#F59E0B' : 'var(--gold)')}
        <div class="v46-hero-meta num">
          <span>${state.hideBalance ? '••••' : rp(used)} / ${state.hideBalance ? '••••' : rp(limit)}</span>
          ${limit > 0 ? `<span>${rem > 0 ? `Aman ~${state.hideBalance ? '••' : rpShort(_dailySafe)}/hari (${_daysLeft} hr)` : `Over ${state.hideBalance ? '••' : rpShort(Math.abs(rem))}`}</span>` : ''}
        </div>
      </section>
      <div class="row between"><h2 class="h">Budget bulanan <span class="xs muted num" style="font-weight:700">(${budgetEntries.length})</span></h2><div class="row" style="gap:6px"><button class="btn btn-sm btn-soft tap" data-action="copy-prev-budget" title="Salin budget dari transaksi bulan lalu">Salin bln lalu</button><button class="btn btn-sm btn-primary tap" data-action="quick" data-id="addbudget">${icon('plus')} Budget</button></div></div>
      <div class="cards v46-stagger">${budgetEntries.map(([id, lim]) => {
        const c = category(id), v = cs[id] || 0, over = v > lim;
        const bp = pct(v, lim), near = !over && bp >= 80;
        return `<div class="card stack-sm v46-bcard ${over ? 'is-over' : near ? 'is-near' : ''}"><div class="row">${tile(c.icon || c.id, c.tone)}<div class="grow"><div class="row" style="gap:6px;flex-wrap:wrap"><p style="font-weight:800">${esc(c.name)}</p><span class="v46-pct-pill num ${over ? 'is-bad' : near ? 'is-warn' : ''}">${bp}%</span></div><p class="xs muted num">Terpakai ${hidden(v)} dari ${hidden(lim)}</p></div><button class="btn btn-sm btn-soft tap" data-action="quick" data-id="editbudget:${esc(id)}">Ubah</button></div>${bar(bp, over ? 'var(--danger)' : near ? '#F59E0B' : c.color)}<p class="xs num ${over ? 'neg' : 'muted'}">${state.hideBalance ? `${bp}% terpakai` : (over ? `Melebihi batas ${rp(v - lim)}` : `Sisa ${rp(lim - v)} • aman ~${rpShort(Math.floor((lim - v) / _daysLeft))}/hari`)}</p></div>`;
      }).join('') || emptyState('Belum ada budget. Tambahkan batas belanja agar pengeluaran tetap aman.', '+ Tambah budget', 'quick', 'addbudget')}</div>`;
    const _gTotalSaved = sum(state.savingsGoals, g => g.saved);
    const _gTotalTarget = sum(state.savingsGoals, g => g.target);
    const _gDoneCount = state.savingsGoals.filter(g => g.saved >= g.target && g.target > 0).length;
    const _gPct = pct(_gTotalSaved, _gTotalTarget);
    const nabungSec = `
      ${state.savingsGoals.length ? `<section class="suit v46-hero v46-hero-emerald">
        <div class="row between" style="align-items:flex-start">
          <div><p class="sm" style="color:rgba(220,252,231,.88)">Total tabungan terkumpul</p><p class="display num v46-hero-num">${hidden(_gTotalSaved)}</p></div>
          <span class="v46-status-pill is-ok num">${_gPct}%</span>
        </div>
        ${bar(_gPct, '#6EE7B7')}
        <div class="v46-hero-meta num">
          <span>Target ${state.hideBalance ? '••••' : rpShort(_gTotalTarget)}</span>
          <span>${_gDoneCount}/${state.savingsGoals.length} tercapai</span>
        </div>
      </section>` : ''}
      <div class="row between"><h2 class="h">Target tabungan <span class="xs muted num" style="font-weight:700">(${state.savingsGoals.length})</span></h2><button class="btn btn-sm btn-primary tap" data-action="quick" data-id="addgoal">${icon('plus')} Target baru</button></div>
      <div class="cards">${state.savingsGoals.map(g => {
        const p = Math.min(100, pct(g.saved, g.target)), reached = g.saved >= g.target && g.target > 0;
        const circ = 2 * Math.PI * 28, off = circ * (1 - p / 100);
        const deps = state.transactions.filter(t => t.type === 'saving' && String(t.goalId) === String(g.id));
        let eta = '';
        if (!reached && deps.length >= 2) {
          const ds = deps.map(t => new Date(t.date + 'T12:00:00').getTime()).sort((a,b) => a - b);
          const spanDays = Math.max(7, (Date.now() - ds[0]) / 86400000);
          const daily = sum(deps, t => t.amount) / spanDays;
          if (daily > 0) {
            const needDays = Math.ceil((g.target - g.saved) / daily);
            if (needDays <= 1825) {
              const dt = new Date(Date.now() + needDays * 86400000);
              eta = `Estimasi tercapai: ${dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: dt.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined })}`;
            }
          }
        }
        return `<div class="card stack-sm goal-v2 ${reached ? 'goal-done' : ''}">
          <div class="goal-v2-top">
            <div class="goal-ring-wrap">
              <svg viewBox="0 0 68 68"><circle class="goal-ring-bg" cx="34" cy="34" r="28"/><circle class="goal-ring-fg ${reached ? 'is-done' : ''}" cx="34" cy="34" r="28" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg>
              <span class="goal-ring-pct num">${p}%</span>
            </div>
            <div class="grow" style="min-width:0">
              <p style="font-weight:800;font-size:15.5px">${esc(g.name)} ${reached ? '<span class="tag tag-ok">Tercapai!</span>' : ''}</p>
              <p class="xs muted num" style="margin-top:2px">${hidden(g.saved)} dari ${hidden(g.target)}</p>
            </div>
            <button class="mini-btn tap" data-action="quick" data-id="editgoal:${esc(g.id)}" aria-label="Ubah ${esc(g.name)}">${icon('pencil')}</button>
          </div>
          <div class="goal-milestones">
            ${[25, 50, 75, 100].map(m => `<span class="goal-ms ${p >= m ? 'hit' : ''}">${p >= m ? '✓ ' : ''}${m}%</span>`).join('')}
          </div>
          ${eta ? `<span class="goal-eta">${eta}</span>` : ''}
          <div class="goal-quick-row">
            <button type="button" class="goal-qchip tap" data-action="goal-qsave" data-id="${esc(g.id)}:50000">+50rb</button>
            <button type="button" class="goal-qchip tap" data-action="goal-qsave" data-id="${esc(g.id)}:100000">+100rb</button>
            <button type="button" class="goal-qchip tap" data-action="goal-qsave" data-id="${esc(g.id)}:200000">+200rb</button>
          </div>
          <button class="btn btn-sm btn-soft tap" data-action="quick" data-id="savegoal:${esc(g.id)}">${reached ? 'Tambah tabungan' : 'Setor nominal lain'}</button>
        </div>`;
      }).join('') || emptyState('Belum ada target tabungan. Buat target pertamamu!', '+ Buat target', 'quick', 'addgoal')}</div>`;
    return `<div class="stack">
      <div class="plan-tabs v52-plan-tabs" role="tablist" aria-label="Kategori rencana">
        <button type="button" role="tab" aria-selected="${ptab === 'budget'}" data-action="plan-tab" data-id="budget">${window.V52_ICONS?.planBudget ? `<img class="v52-pt-ic" src="${V52_ICONS.planBudget}" alt="">` : ''}<span>Budget</span></button>
        <button type="button" role="tab" aria-selected="${ptab === 'nabung'}" data-action="plan-tab" data-id="nabung">${window.V52_ICONS?.planGoal ? `<img class="v52-pt-ic" src="${V52_ICONS.planGoal}" alt="">` : ''}<span>Nabung</span></button>
        <button type="button" role="tab" aria-selected="${ptab === 'tagihan'}" data-action="plan-tab" data-id="tagihan">${window.V52_ICONS?.planBill ? `<img class="v52-pt-ic" src="${V52_ICONS.planBill}" alt="">` : ''}<span>Tagihan</span>${unpaidBills > 0 ? '<i class="pt-dot" aria-label="Ada tagihan belum dibayar"></i>' : ''}</button>
        <button type="button" role="tab" aria-selected="${ptab === 'hutang'}" data-action="plan-tab" data-id="hutang">${window.V52_ICONS?.planDebt ? `<img class="v52-pt-ic" src="${V52_ICONS.planDebt}" alt="">` : ''}<span>Hutang</span>${openDebts > 0 ? '<i class="pt-dot" aria-label="Ada catatan belum lunas"></i>' : ''}</button>
      </div>
      ${ptab === 'budget' ? budgetSec : ptab === 'nabung' ? nabungSec : ptab === 'tagihan' ? renderBillsSection() : renderDebtsSection()}
    </div>`;
  },
  dompet() {
    const look = { bank: ['salary', 'navy'], ewallet: ['topup', 'blue'], cash: ['salary', 'fox'] };
    const _wTotal = sum(state.wallets, w => w.balance);
    const _wPosTotal = sum(state.wallets.filter(w => w.balance > 0), w => w.balance);
    const _wColors = ['#34D399','#60A5FA','#FBBF24','#A78BFA','#FB7185','#2DD4BF','#F97316','#818CF8'];
    return `<div class="stack">
      <section class="suit v46-hero">
        <div class="row between" style="align-items:flex-start">
          <div><p class="sm" style="color:var(--peach)">Total semua dompet</p><p class="display num v46-hero-num">${hidden(_wTotal)}</p></div>
          <button class="btn btn-sm btn-accent tap" data-action="quick" data-id="addwallet">${icon('plus')} Dompet</button>
        </div>
        ${_wPosTotal > 0 ? `<div class="v46-alloc-bar">${state.wallets.filter(w => w.balance > 0).map((w, i) => `<i style="flex:${w.balance};background:${_wColors[i % _wColors.length]}" title="${esc(w.name)}"></i>`).join('')}</div>
        <div class="v46-alloc-legend">${state.wallets.filter(w => w.balance > 0).slice(0, 4).map((w, i) => `<span class="num"><b style="background:${_wColors[i % _wColors.length]}"></b>${esc(w.name)} ${pct(w.balance, _wPosTotal)}%</span>`).join('')}</div>` : ''}
      </section>
      <div class="row between"><h2 class="h">Kartu &amp; rekening <span class="xs muted num" style="font-weight:700">(${state.wallets.length})</span></h2><span class="xs muted">Ketuk kartu untuk riwayat</span></div>
      <div class="cards v46-stagger">${state.wallets.map((w, idx) => {
        const minus = w.balance < 0;
        const th = wcThemeFor(w, idx);
        const tail = String(w.id || '').replace(/\D/g, '').slice(-4).padStart(4, '0');
        return `<div class="wallet-card ${th.cls}" data-action="wallet-hist" data-id="${esc(w.id)}">
          <div class="wc-pattern">${wcMotifSvg(th.motif)}</div>
          <div class="wc-shine" aria-hidden="true"></div>
          <div class="wc-inner">
            <div class="row between">
              <div class="wc-hw">${WC_CHIP_SVG}${WC_NFC_SVG}</div>
              <div class="row" style="gap:6px"><span class="wc-type-tag">${esc(th.label)}</span><button class="mini-btn tap" data-action="quick" data-id="editwallet:${esc(w.id)}" aria-label="Kelola ${esc(w.name)}">${icon('pencil')}</button></div>
            </div>
            <div>
              <div class="wc-brand-row"><span class="wc-name truncate">${esc(w.name)}</span></div>
              <p class="display num wc-bal ${minus ? 'neg' : ''}">${hidden(w.balance)}</p>
            </div>
            <p class="wc-dots num">•••• &nbsp;•••• &nbsp;•••• &nbsp;${esc(tail)}</p>
            ${minus ? '<p class="xs" style="color:#FECACA">Saldo minus — sesuaikan dengan saldo asli.</p>' : ''}
            <div class="flow"><button class="btn btn-sm btn-soft tap" data-action="quick" data-id="adjust:${esc(w.id)}">Sesuaikan</button><button class="btn btn-sm btn-soft tap" data-action="quick" data-id="topup:${esc(w.id)}">Isi / Transfer</button></div>
          </div>
        </div>`;
      }).join('')}</div></div>`;
  },
  profil() {
    const name = displayName();
    const row = (action, ic, tone, label, end = icon('chevron-right')) => `<button class="item tap" data-action="${action}"><span class="tile t-${tone}">${icon(ic)}</span><span class="grow" style="font-weight:700">${label}</span>${end}</button>`;
    const qn = loadSyncQueue().length;
    const _syncTxt = cloudMode === 'cloud' ? 'Cloud Sync' : 'Mode Lokal';
    return `<div class="stack narrow">
      <section class="suit v46-prof-hero">
        <div class="row" style="gap:14px">
          ${popAvatar(true)}
          <div class="grow" style="min-width:0">
            <p class="display truncate" style="font-size:22px;color:#FFF5E9">${esc(name)}</p>
            <div class="row" style="gap:6px;margin-top:4px;flex-wrap:wrap">
              <span class="v46-status-pill is-ok">${_syncTxt}</span>
              ${hasAppPin() ? '<span class="v46-status-pill is-warn">PIN Aktif</span>' : ''}
            </div>
          </div>
          <button class="btn btn-sm btn-accent tap" data-action="edit-profile">${icon('pencil')} Ubah</button>
        </div>
        <div class="v46-prof-stats num">
          <div><b>${state.transactions.length}</b><small>Transaksi</small></div>
          <div><b>${state.streakDays} hr</b><small>Streak</small></div>
          <div><b>${state.wallets.length}</b><small>Dompet</small></div>
        </div>
      </section>
      <p class="prof-group-lbl">Akun &amp; Tampilan</p>
      <section class="card list">
        ${row('edit-profile', 'user-pen', 'fox', 'Ubah nama profil', `<span class="xs muted truncate" style="max-width:120px">${esc(name)}</span>`)}
        ${row('toggle-balance', 'eye-off', 'navy', 'Sembunyikan saldo', `<span class="tag ${state.hideBalance ? 'tag-ok' : ''}">${state.hideBalance ? 'Aktif' : 'Nonaktif'}</span>`)}
        ${row('toggle-theme', getTheme() === 'dark' ? 'sun' : 'moon', 'gold', 'Tema tampilan', `<span class="tag ${getTheme() === 'dark' ? 'tag-ok' : ''}">${getTheme() === 'dark' ? 'Gelap' : 'Terang'}</span>`)}
        ${row('toggle-density', 'sliders-horizontal', 'blue', 'Kepadatan layar', `<span class="tag">${getDensity() === 'compact' ? 'Kompak' : 'Standar'}</span>`)}
      </section>
      <p class="prof-group-lbl">Data &amp; Keamanan</p>
      <section class="card list">
        ${row('export', 'file-spreadsheet', 'blue', 'Ekspor laporan CSV')}
        ${row('pin-settings', 'lock', 'gold', 'Kunci PIN (App Lock)', `<span class="tag ${hasAppPin() ? 'tag-ok' : ''}">${hasAppPin() ? 'Aktif' : 'Nonaktif'}</span>`)}
      </section>
      ${cloudMode === 'cloud' && state.role === 'admin' ? `<section class="card list">${row('open-admin', 'shield-check', 'gold', 'Kelola Pendaftar', state.pendingCount > 0 ? `<span class="tag tag-warn num">${state.pendingCount} pending</span>` : `<span class="tag tag-ok">Admin</span>`)}</section>` : ''}
      ${cloudMode === 'cloud' ? `<section class="card list">${row('cloud-signout', 'log-out', 'navy', 'Keluar akun', `<span class="tag tag-ok">Cloud</span>`)}${row('delete-account', 'trash', 'rose', 'Hapus akun &amp; data', `<span class="tag tag-bad">Permanen</span>`)}</section>` : ''}
      <p class="xs muted" style="text-align:center">${cloudMode === 'cloud' ? 'Tersinkron ke Neon PostgreSQL &amp; Cloudinary.' : 'Mode lokal — data tersimpan di perangkat ini.'}${qn > 0 ? ` • ${qn} antrean offline` : ''}</p>
      <p class="v47-brand-foot"><span><b>Rupipoy</b> • Playful Smart-Fintech • v47</span></p></div>`;
  }
};
const emptyState = (text, btnLabel = '', action = '', id = '', mood = '') => `<div class="empty">${fox(96, mood)}<p class="sm muted">${text}</p>${btnLabel && action ? `<button type="button" class="btn btn-sm btn-primary tap" data-action="${action}"${id ? ` data-id="${esc(id)}"` : ''}>${btnLabel}</button>` : ''}</div>`;

function updateGreeting() {
  const av = $('#topAvatar'); if (av && !av.firstChild) av.innerHTML = popAvatar(false);
  const g = $('#greeting');
  if (g) g.textContent = `Halo, ${displayName()}`;
  const tb = document.getElementById('themeToggleBtn');
  if (tb) {
    const isDark = getTheme() === 'dark';
    tb.setAttribute('aria-label', isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    tb.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}"></i>`;
  }
}
function render(animate) {
  updateGreeting();
  const main = $('#view');
  main.innerHTML = views[state.nav]();
  main.className = 'view';
  if (animate) { void main.offsetWidth; main.classList.add('enter'); }
  document.querySelectorAll('.nav').forEach(b => b.dataset.id === state.nav ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (ui.lastTxId && state.nav === 'beranda') {
    const firstItem = main.querySelector('.list .item');
    if (firstItem) firstItem.classList.add('flash-in');
    ui.lastTxId = null;
  }
  refreshIcons();
}

/* ================= 7. OVERLAY ================= */
let chart = null, scanTimer = null, lastFocus = null;
function stopSpeech() {
  if (ui.speech) { try { ui.speech.stop(); } catch (e) {} ui.speech = null; }
  $('#wave')?.classList.remove('is-live');
}
function stopCamera() {
  if (ui.camStream) {
    ui.camStream.getTracks().forEach(tr => { try { tr.stop(); } catch (e) {} });
    ui.camStream = null;
  }
}
function openPanel(title, body, { foot = '', tall = false, extra = '', keepOpen = false, cls = '' } = {}) {
  clearTimeout(scanTimer); stopSpeech(); stopCamera();
  clearTimeout(closeTimer);
  const root = $('#overlay');
  const alreadyOpen = !root.hidden;
  root.classList.remove('is-closing');
  if (root.hidden) lastFocus = document.activeElement;
  root.innerHTML = `<div class="panel ${tall ? 'tall' : ''} ${cls} ${keepOpen && alreadyOpen ? 'no-enter' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header class="panel-head"><button class="icon-btn tap" data-action="close" aria-label="Tutup">${icon('x')}</button><h2 class="h">${esc(title)}</h2>${extra}</header><div class="panel-body">${body}</div>${foot ? `<footer class="panel-foot">${foot}</footer>` : ''}</div>`;
  root.hidden = false; document.body.style.overflow = 'hidden';
  refreshIcons(); if (!keepOpen || !alreadyOpen) root.querySelector('[data-action="close"]').focus();
}
let closeTimer = null;
function closePanel(instant = false) {
  clearTimeout(scanTimer); clearTimeout(closeTimer); stopSpeech(); stopCamera();
  const root = $('#overlay');
  if (root.hidden) return;
  if (instant) {
    root.classList.remove('is-closing');
    root.hidden = true; root.innerHTML = '';
    document.body.style.overflow = ''; lastFocus?.focus?.();
    return;
  }
  root.classList.add('is-closing');
  closeTimer = setTimeout(() => {
    root.classList.remove('is-closing');
    root.hidden = true; root.innerHTML = '';
    document.body.style.overflow = ''; lastFocus?.focus?.();
  }, 190);
}
let celebCloseTimer = null;
function closeCelebrate() {
  cancelAnimationFrame(celebRaf);
  clearTimeout(celebCloseTimer);
  const el = $('#celebrate');
  if (el.hidden) return;
  el.classList.add('is-closing');
  celebCloseTimer = setTimeout(() => { el.classList.remove('is-closing'); el.hidden = true; }, 190);
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = true; void t.offsetWidth; t.hidden = false;
  clearTimeout(t._timer); t._timer = setTimeout(() => t.hidden = true, 2400);
}
let celebRaf = null;
function launchConfetti(canvas) {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const colors = ['#F2B93B', '#EF7D22', '#FFF5E9', '#7E2B3A', '#17704A', '#FFD2AE'];
  const pieces = Array.from({ length: 78 }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
    const speed = 7 + Math.random() * 11;
    return {
      x: w / 2 + (Math.random() - 0.5) * 36,
      y: h * 0.42,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 2,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[i % colors.length],
      shape: i % 3,
      life: 1
    };
  });
  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, w, h);
    let alive = 0;
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.vx *= 0.992; p.rot += p.vrot;
      if (frame > 75) p.life -= 0.025;
      if (p.life <= 0 || p.y > h + 30) continue;
      alive++;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 0) ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      else { ctx.beginPath(); ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    frame++;
    if (alive > 0 && !$('#celebrate').hidden) celebRaf = requestAnimationFrame(tick);
  }
  cancelAnimationFrame(celebRaf);
  tick();
}
function animateAmount(el, target, sign) {
  if (!el) return;
  const start = performance.now(), dur = 650;
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${sign}${rp(target * eased)}`;
    if (t < 1 && !$('#celebrate').hidden) requestAnimationFrame(step);
    else el.textContent = `${sign}${rp(target)}`;
  }
  requestAnimationFrame(step);
}
function celebrate(title, amount, sign, sub) {
  clearTimeout(celebCloseTimer);
  const el = $('#celebrate');
  el.classList.remove('is-closing');
  const rain = Array.from({ length: 14 }, (_, i) => `<i class="rain" style="left:${(i * 29 + 5) % 96}%;animation-delay:${(i * 7 % 14) * .17}s;font-style:normal" aria-hidden="true">Rp</i>`).join('');
  el.innerHTML = `<canvas class="celeb-canvas" id="celebCanvas" aria-hidden="true"></canvas><i class="celeb-ring" aria-hidden="true"></i>${rain}${fox(210, 'cheer')}<span class="celeb-pill">✓ Tersimpan</span><p class="display" style="font-size:24px">${esc(title)}</p><p class="display num" id="celebAmount">${state.hideBalance ? 'Rp ••••••' : `${sign}${rp(amount)}`}</p><p>${esc(sub)}</p><button class="btn btn-accent tap" style="margin-top:24px">Selesai</button>`;
  el.hidden = false; el.querySelector('button').focus();
  if (!state.hideBalance) animateAmount($('#celebAmount'), Math.max(0, Math.round(+amount || 0)), sign);
  launchConfetti($('#celebCanvas'));
}

/* --- Profil & Reset --- */
function openEditProfile() {
  openPanel('Ubah nama profil', `<form id="profileForm" class="stack" novalidate>
    <div style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:8px">${popAvatar(true)}</div><p class="xs muted">Nama ini ditampilkan di sapaan dashboard.</p></div>
    <label><span class="label">Nama panggilan</span><input class="field" name="profileName" id="profileNameInput" maxlength="32" value="${esc(state.profileName === 'Pengguna' ? '' : state.profileName)}" placeholder="Contoh: Rizal" autocomplete="given-name"></label>
    <p class="sm neg" id="formError" role="alert"></p></form>`,
    { foot: `<button class="btn btn-primary btn-wide tap" form="profileForm">Simpan nama</button>` });
  const input = $('#profileNameInput');
  input.focus(); input.select();
  $('#profileForm').onsubmit = e => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) { $('#formError').textContent = 'Masukkan nama panggilanmu dulu.'; return; }
    state.profileName = val;
    cloudCall(() => window.RupipoyCloud.saveProfile({ profileName: val }));
    persist(); closePanel(); render();
    toast(`Nama diubah jadi ${val}`);
  };
}
/* --- Detail Transaksi --- */
function openTxDetail(id) {
  const t = state.transactions.find(x => x.id === +id);
  if (!t) return;
  const c = category(t.categoryId);
  const label = TYPE_LABELS[t.type] || 'Transaksi';
  const rowLine = (a, b) => `<div class="row between sm"><span class="muted">${a}</span><b class="num" style="text-align:right">${b}</b></div>`;
  openPanel('Detail transaksi', `<div class="stack">
    <div style="text-align:center"><p class="tag">${label}</p><p class="display num" style="font-size:36px;margin-top:8px">${t.type === 'income' ? '+' : (t.type === 'topup' ? '' : '-')}${hidden(t.amount)}</p><p style="font-weight:700;margin-top:4px">${esc(t.desc)}</p>${t.voucherSaved ? `<span class="tag tag-ok num" style="margin-top:6px">Hemat voucher ${rp(t.voucherSaved)}</span>` : ''}</div>
    <div class="card stack-sm">
      ${rowLine('Tanggal', `${fmtDate(t.date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })} • ${esc(t.time)}`)}
      ${rowLine('Kategori', esc(t.type === 'topup' ? 'Transfer / Isi Saldo' : c.name))}
      ${t.fromId ? rowLine('Dari dompet', esc(walletName(t.fromId))) : ''}
      ${rowLine(t.fromId ? 'Ke dompet' : 'Dompet', esc(walletName(t.walletId)))}
      ${rowLine('Sumber catat', esc(t.source || 'Manual'))}
    </div></div>`,
    { foot: `<div class="flow"><button class="btn btn-soft btn-wide tap" data-action="edit-tx" data-id="${t.id}">${icon('pencil')} Edit</button><button class="btn btn-outline-danger btn-wide tap" data-action="delete-tx-detail" data-id="${t.id}">${icon('trash-2')} Hapus</button></div>` });
}

/* --- Statistik & riwayat --- */
function openInsight(tab) {
  ui.insightTab = tab;
  openPanel('Insight', `<div class="stack"><div class="seg">${[['statistik', 'Statistik'], ['riwayat', 'Riwayat']].map(([k, l]) => `<button data-action="itab" data-id="${k}" aria-pressed="${k === tab}">${l}</button>`).join('')}</div><div id="insight" class="stack"></div></div>`, { tall: true });
  tab === 'statistik' ? drawStats() : drawHistory();
}
function drawStats() {
  const exp = spent(), inc = income(), day = +TODAY.slice(8), daily = {};
  const vSaved = sum(vouchers().filter(t => t.date.startsWith(MONTH)), t => t.voucherSaved);
  monthTx('expense').forEach(t => daily[+t.date.slice(8)] = (daily[+t.date.slice(8)] || 0) + t.amount);
  const top = Object.entries(daily).sort((a, b) => b[1] - a[1])[0];
  const sisa = inc - exp;
  $('#insight').innerHTML = `
    <div class="card"><p class="sm muted">Sisa uang bulan ini</p><p class="display num ${sisa < 0 ? 'neg' : ''}" style="font-size:30px">${hidden(sisa)}</p><div style="margin:10px 0 6px">${bar(pct(exp, inc), sisa < 0 ? 'var(--danger)' : undefined)}</div><p class="xs muted num">${inc > 0 ? `${pct(exp, inc)}% dari pemasukan ${hidden(inc)} sudah terpakai` : 'Belum ada pemasukan bulan ini'}</p></div>
    <div class="card stack-sm"><p class="sm muted">Masuk vs Keluar (${MONTH_SHORT})</p>
      <div class="cmp-bars">
        <div class="cmp-row"><span>Masuk</span><div class="cmp-track"><div class="cmp-fill" style="width:${pct(inc, Math.max(inc, exp, 1))}%;background:#17A36B"></div></div><b class="num sm">${state.hideBalance ? '•••' : rpShort(inc)}</b></div>
        <div class="cmp-row"><span>Keluar</span><div class="cmp-track"><div class="cmp-fill" style="width:${pct(exp, Math.max(inc, exp, 1))}%;background:#EF7D22"></div></div><b class="num sm">${state.hideBalance ? '•••' : rpShort(exp)}</b></div>
      </div>
    </div>
    <div class="card stack-sm"><p class="sm muted">Top 3 kategori paling boros</p>
      ${Object.entries(byCategory()).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, v], i) => `<div class="row between sm"><span><b>${i + 1}.</b> ${esc(category(id).name)}</span><span class="num muted">${state.hideBalance ? '••••' : `${rpShort(v)} (${rpShort(v / Math.max(1, day))}/hr)`}</span></div>`).join('') || '<p class="xs muted">Belum ada data pengeluaran.</p>'}
    </div>
    <div class="card"><p class="sm muted" style="margin-bottom:8px">Akumulasi pengeluaran</p><div style="height:170px;position:relative"><canvas id="chart"></canvas></div></div>
    <div class="flow"><div class="card"><p class="xs muted">Rata-rata per hari</p><p class="display num" style="font-size:19px">${hidden(exp / day)}</p></div><div class="card"><p class="xs muted">Hari terboros${top ? `, ${top[0]} ${MONTH_SHORT}` : ''}</p><p class="display num" style="font-size:19px">${hidden(top?.[1] || 0)}</p></div></div>
    ${vSaved > 0 ? `<button class="card row between tap" style="width:100%" data-action="service" data-id="voucher"><span class="row" style="gap:10px">${tile('ticket', 'rose')}<span style="text-align:left"><b style="display:block">Hemat voucher ${MONTH_SHORT}</b><span class="xs muted">Lihat rincian diskon</span></span></span><b class="pos num">${hidden(vSaved)}</b></button>` : ''}
    <div class="card stack-sm"><h2 class="h">Ke mana uangnya pergi</h2>${Object.entries(byCategory()).sort((a, b) => b[1] - a[1]).map(([id, v]) => `<div class="stack-sm" style="gap:4px"><div class="row between sm"><b>${esc(category(id).name)}</b><span class="num">${hidden(v)} (${pct(v, exp)}%)</span></div>${bar(pct(v, exp), category(id).color)}</div>`).join('') || '<p class="sm muted">Belum ada pengeluaran.</p>'}</div>
    <button class="btn btn-soft tap" data-action="export">Ekspor laporan CSV</button>`;
  chart?.destroy(); chart = null;
  if (window.Chart) {
    let acc = 0; const days = Array.from({ length: day }, (_, i) => i + 1);
    chart = new Chart($('#chart'), { type: 'line', data: { labels: days, datasets: [{ label: 'Total', data: days.map(d => acc += daily[d] || 0), borderColor: '#27324F', backgroundColor: 'rgba(239,125,34,.16)', borderWidth: 2.5, fill: true, tension: .25, pointRadius: 0, pointHitRadius: 12 }] },
      options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { title: i => `${i[0].label} ${MONTH_SHORT}`, label: i => (state.hideBalance ? 'Rp ••••••' : rp(i.raw)) } } }, scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 6 } }, y: { beginAtZero: true, border: { display: false }, ticks: { maxTicksLimit: 4, callback: v => v >= 1e6 ? `${(v / 1e6).toFixed(1)}jt` : `${Math.round(v / 1000)}rb` } } } } });
  }
}
function drawHistory() {
  $('#insight').innerHTML = `<input class="field" id="search" placeholder="Cari transaksi, kategori, atau dompet" aria-label="Cari transaksi" value="${esc(ui.query)}">
    <div class="hscroll">${[['all', 'Semua'], ['expense', 'Pengeluaran'], ['income', 'Pemasukan'], ['topup', 'Isi saldo'], ['saving', 'Tabungan']].map(([k, l]) => `<button class="chip tap" data-action="filter" data-id="${k}" aria-pressed="${ui.filter === k}">${l}</button>`).join('')}</div>
    <div class="hist-subfilters">
      <div class="hist-seg" aria-label="Filter bulan">${[['all', 'Semua bulan'], ['this', 'Bulan ini'], ['prev', 'Bulan lalu']].map(([k, l]) => `<button type="button" class="chip tap" data-action="hmonth" data-id="${k}" aria-pressed="${ui.histMonth === k}">${l}</button>`).join('')}</div>
      <div class="hist-seg" aria-label="Urutkan">${[['newest', 'Terbaru'], ['amount', 'Terbesar']].map(([k, l]) => `<button type="button" class="chip tap" data-action="hsort" data-id="${k}" aria-pressed="${ui.histSort === k}">${l}</button>`).join('')}</div>
    </div>
    <div class="row" style="gap:8px">
      <select class="field" id="hCatSel" aria-label="Filter kategori" style="height:36px;padding:0 10px;font-size:12.5px">
        <option value="all">Semua kategori</option>
        ${EXPENSE_CATS.map(c => `<option value="${esc(c.id)}" ${ui.histCat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
      </select>
      ${ui.histWallet !== 'all' ? `<button type="button" class="chip tap" data-action="hwallet-clear" aria-pressed="true">${esc(walletName(ui.histWallet))} &times;</button>` : ''}
    </div>
    <div class="hist-summary num" id="histSummary"></div>
    <div class="card list" id="txList"></div>`;
  drawList();
  $('#search').oninput = e => { ui.query = e.target.value; drawList(); };
  $('#hCatSel').onchange = e => { ui.histCat = e.target.value; drawList(); };
}
function drawList() {
  const q = ui.query.trim().toLowerCase();
  const prevMonthKey = (() => {
    const [y, m] = MONTH.split('-').map(Number);
    const d = new Date(y, m - 2, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  })();
  const list = state.transactions.filter(t => {
    if (ui.filter !== 'all' && t.type !== ui.filter) return false;
    if (ui.histMonth === 'this' && !String(t.date).startsWith(MONTH)) return false;
    if (ui.histMonth === 'prev' && !String(t.date).startsWith(prevMonthKey)) return false;
    if (ui.histCat !== 'all' && t.categoryId !== ui.histCat) return false;
    if (ui.histWallet !== 'all' && String(t.walletId) !== String(ui.histWallet) && String(t.fromId || '') !== String(ui.histWallet)) return false;
    if (!q) return true;
    return [t.desc, category(t.categoryId).name, wallet(t.walletId).name, t.fromId ? walletName(t.fromId) : '', t.source || ''].some(s => String(s).toLowerCase().includes(q));
  });
  if (ui.histSort === 'amount') {
    list.sort((a, b) => Number(b.amount) - Number(a.amount));
  } else {
    list.sort((a, b) => (b.date + ' ' + b.time).localeCompare(a.date + ' ' + a.time) || (Number(b.id) - Number(a.id)));
  }
  const fIn = sum(list.filter(t => t.type === 'income'), t => t.amount);
  const fOut = sum(list.filter(t => t.type === 'expense'), t => t.amount);
  const hs = $('#histSummary');
  if (hs) hs.innerHTML = `<span>${list.length} transaksi</span><span><b class="pos">+${state.hideBalance ? '•••' : rpShort(fIn)}</b> &nbsp; <b class="neg">-${state.hideBalance ? '•••' : rpShort(fOut)}</b></span>`;
  if (!list.length) {
    $('#txList').innerHTML = emptyState('Tidak ada transaksi yang cocok. Coba kata lain atau ubah filter bulan.', '', '', '', 'sad');
  } else if (ui.histSort === 'amount') {
    $('#txList').innerHTML = list.map(t => txRow(t, { deletable: true, clickable: true })).join('');
  } else {
    const yday = (() => { const d = new Date(TODAY + 'T12:00:00'); d.setDate(d.getDate() - 1); return isoDate(d); })();
    let lastDate = '';
    $('#txList').innerHTML = list.map(t => {
      let head = '';
      if (t.date !== lastDate) {
        lastDate = t.date;
        const lbl = t.date === TODAY ? 'Hari ini' : t.date === yday ? 'Kemarin' : fmtDate(t.date);
        head = `<div class="tx-date-head">${esc(lbl)}</div>`;
      }
      return head + txRow(t, { deletable: true, clickable: true });
    }).join('');
  }
  refreshIcons();
}

/* --- Voucher & Streak --- */
function openVoucher() {
  const v = vouchers(), saved = sum(v, t => t.voucherSaved), paid = sum(v, t => t.amount), cut = pct(saved, saved + paid);
  openPanel('Hemat voucher', `<div class="stack"><section class="suit row" style="padding:22px"><div class="grow"><p class="sm" style="color:var(--peach)">Hemat dari ${v.length} voucher</p><p class="display num" style="font-size:32px">${hidden(saved)}</p><p class="xs num">${state.hideBalance ? '•••• jadi ••••' : `${rp(saved + paid)} jadi ${rp(paid)}`}</p></div>${fox(96, 'happy')}</section>
    <div class="card stack-sm"><h2 class="h">Harga asli terpotong ${cut}%</h2>${bar(cut, 'var(--success)')}</div>
    <div class="card list">${v.map(t => txRow(t)).join('') || emptyState('Belum ada voucher. Scan struk berdiskon untuk mulai menghitung.')}</div></div>`, { tall: true });
}
function openStreak() {
  openPanel('Streak catat', `<div class="stack">${streakCard(false)}<div class="cats" style="text-align:center">${[[state.streakDays, 'Sekarang'], [state.streakBest, 'Rekor'], [state.totalActiveDays, 'Total aktif']].map(([v, l]) => `<div class="card"><p class="display num" style="font-size:24px">${v}</p><p class="xs muted">${l}</p></div>`).join('')}</div></div>`);
}

/* --- Ekspor CSV --- */
function csv() {
  const q = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const rows = [
    ['Tanggal', 'Jam', 'Tipe', 'Deskripsi', 'Kategori', 'Dari Dompet', 'Dompet', 'Nominal', 'Hemat Voucher', 'Sumber'],
    ...state.transactions.map(t => [
      t.date, t.time, TYPE_LABELS[t.type] || t.type, t.desc,
      t.type === 'topup' ? 'Transfer / Isi Saldo' : category(t.categoryId).name,
      t.fromId ? walletName(t.fromId) : '-',
      walletName(t.walletId), t.amount, t.voucherSaved || 0, t.source || 'Manual'
    ])
  ];
  return rows.map(r => r.map(q).join(',')).join('\n');
}
function openExport() {
  openPanel('Ekspor laporan', `<div class="stack"><p class="sm muted">${state.transactions.length} transaksi dalam format CSV, bisa dibuka di Excel atau Google Sheets.</p><textarea id="csvText" class="field" readonly aria-label="Isi CSV" style="height:220px;padding:12px;font:12px/1.6 ui-monospace,monospace;white-space:pre">${esc(csv())}</textarea></div>`,
    { foot: `<button class="btn btn-soft btn-wide tap" data-action="copy">Salin CSV</button>${window.PREVIEW ? '' : '<button class="btn btn-primary btn-wide tap" data-action="download">Unduh file</button>'}` });
}

/* --- Slide-to-Save control --- */
function slideSaveControl(id, label, disabled = false) {
  return `<div class="slide-save ${disabled ? 'is-disabled' : ''}" id="${id}" role="slider" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="${disabled ? -1 : 0}">
    <div class="slide-fill"></div>
    <span class="slide-label">${esc(label)}</span>
    <span class="slide-thumb" aria-hidden="true">${icon('chevrons-right')}</span>
  </div>`;
}
function bindSlideSave(id, onConfirm) {
  const track = $(`#${id}`);
  if (!track) return;
  const thumb = track.querySelector('.slide-thumb');
  const fill = track.querySelector('.slide-fill');
  const label = track.querySelector('.slide-label');
  let dragging = false, startX = 0, x = 0, maxX = 0, done = false;
  const setPos = val => {
    x = Math.max(0, Math.min(maxX, val));
    thumb.style.transform = `translateX(${x}px)`;
    fill.style.width = `${x + 48}px`;
    if (label) label.style.opacity = String(Math.max(0.18, 1 - (maxX ? x / maxX : 0)));
    track.setAttribute('aria-valuenow', maxX ? Math.round(x / maxX * 100) : 0);
  };
  const complete = () => {
    if (done || track.classList.contains('is-disabled')) return;
    done = true;
    thumb.style.transition = 'transform 160ms var(--ease-out)';
    fill.style.transition = 'width 160ms var(--ease-out)';
    maxX = Math.max(0, track.clientWidth - 52);
    setPos(maxX);
    track.classList.add('is-done');
    haptic(18);
    if (label) { label.textContent = 'Tersimpan ✓'; label.style.opacity = '1'; }
    setTimeout(() => onConfirm(), 140);
  };
  track.onpointerdown = e => {
    if (done || track.classList.contains('is-disabled')) return;
    maxX = Math.max(0, track.clientWidth - 52);
    dragging = true; startX = e.clientX - x;
    thumb.style.transition = 'none'; fill.style.transition = 'none';
    track.setPointerCapture?.(e.pointerId);
  };
  track.onpointermove = e => {
    if (!dragging || done) return;
    setPos(e.clientX - startX);
    if (maxX > 0 && x >= maxX * 0.86) { dragging = false; complete(); }
  };
  const release = () => {
    if (!dragging || done) return;
    dragging = false;
    thumb.style.transition = 'transform 220ms var(--ease-out)';
    fill.style.transition = 'width 220ms var(--ease-out)';
    setPos(0);
  };
  track.onpointerup = release;
  track.onpointercancel = release;
  track.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); complete(); }
  };
}

/* --- Catat manual lengkap --- */
function omniSwitcherHtml(active, darkStage = false) {
  const tabs = [['manual', 'Ketik', 'pencil-line'], ['voice', 'Suara', 'mic'], ['scan', 'Struk', 'scan-line']];
  return `<div class="v49-omni-tabs ${darkStage ? 'is-dark' : ''}" role="tablist" aria-label="Mode pencatatan">
    ${tabs.map(([k, l, ic]) => `<button type="button" role="tab" data-action="omni-mode" data-id="${k}" aria-selected="${active === k}"><i data-lucide="${ic}"></i><span>${l}</span></button>`).join('')}
  </div>`;
}
function openCatat() {
  ui.manual = { type: 'expense', amount: '', desc: '', walletId: state.wallets[0].id, categoryId: 'food', date: TODAY };
  drawCatat();
}
function drawCatat() {
  const m = ui.manual;
  const _tpls = m.type === 'income'
    ? [['Gaji', 3000000, 'salary'], ['Bonus', 250000, 'salary'], ['Transfer', 100000, 'salary'], ['Cashback', 15000, 'salary']]
    : [['Kopi', 20000, 'food'], ['Makan', 25000, 'food'], ['Parkir', 3000, 'transport'], ['Bensin', 30000, 'transport'], ['Pulsa', 50000, 'bills'], ['Belanja', 75000, 'shopping']];
  openPanel('Catat transaksi', `${omniSwitcherHtml('manual')}<form id="manualForm" class="stack" novalidate>
    <div class="seg">${[['expense', 'Pengeluaran'], ['income', 'Pemasukan']].map(([k, l]) => `<button type="button" data-action="mtype" data-id="${k}" aria-pressed="${m.type === k}">${l}</button>`).join('')}</div>
    <div class="tpl-row" aria-label="Template cepat">
      ${_tpls.map(([n, a, c]) => `<button type="button" class="tpl-chip tap" data-action="mtpl" data-id="${n}|${a}|${c}">${n} ${rpShort(a)}</button>`).join('')}
    </div>
    <div>
      <label><span class="label" style="text-align:center">Nominal (Rp)</span><input class="amount-input num" id="mAmt" type="number" inputmode="numeric" min="0" value="${m.amount || ''}" placeholder="0"></label>
      <div class="calc-row">
        <button type="button" class="calc-btn tap" data-action="mcalc" data-id="+10000">+10rb</button>
        <button type="button" class="calc-btn tap" data-action="mcalc" data-id="+25000">+25rb</button>
        <button type="button" class="calc-btn tap" data-action="mcalc" data-id="+50000">+50rb</button>
        <button type="button" class="calc-btn tap" data-action="mcalc" data-id="*2">&times;2</button>
        <button type="button" class="calc-btn tap" data-action="mcalc" data-id="C">C</button>
      </div>
    </div>
    <label><span class="label">Untuk apa?</span><input class="field" id="mDesc" maxlength="60" value="${esc(m.desc)}" placeholder="Contoh: Makan siang"></label>
    <div><p class="label">${m.type === 'income' ? 'Masuk ke dompet' : 'Bayar dari dompet'}</p><div class="hscroll">${state.wallets.map(w => `<button type="button" class="pick tap" data-action="mwallet" data-id="${w.id}" aria-pressed="${w.id === m.walletId}">${esc(w.name)}<span class="xs num muted" style="display:block">${hidden(w.balance)}</span></button>`).join('')}</div></div>
    ${m.type === 'expense' ? `<div><p class="label">Kategori</p><div class="cats">${[...EXPENSE_CATS, ...Object.keys(state.budgets).filter(k => !EXPENSE_CATS.some(c => c.id === k)).map(k => category(k))].map(c => `<button type="button" class="pick tap" data-action="mcat" data-id="${esc(c.id)}" aria-pressed="${c.id === m.categoryId}">${tile(c.icon || c.id, c.tone)}${esc(c.short)}</button>`).join('')}</div></div>` : ''}
    <label><span class="label">Tanggal</span><input class="field" id="mDate" type="date" value="${m.date}"></label>
    <p class="sm neg" id="formError" role="alert"></p></form>`,
    { tall: true, keepOpen: true, foot: slideSaveControl('slideManual', `Geser untuk simpan ${m.type === 'income' ? 'pemasukan' : 'pengeluaran'}`, (+m.amount || 0) <= 0) });
  const submitManual = () => {
    const amt = Math.round(+m.amount || 0);
    if (amt <= 0) { $('#formError').textContent = 'Masukkan nominal lebih dari 0.'; return; }
    const desc = (m.desc || '').trim() || (m.type === 'income' ? 'Pemasukan' : 'Pengeluaran');
    addTx({ type: m.type, desc, amount: amt, walletId: m.walletId, categoryId: m.type === 'income' ? 'salary' : m.categoryId, date: m.date, source: 'Manual' });
    closePanel(true); render();
    celebrate(m.type === 'income' ? 'Pemasukan dicatat' : 'Pengeluaran dicatat', amt, m.type === 'income' ? '+' : '-', `${desc}, ${wallet(m.walletId).name}`);
  };
  $('#mAmt').oninput = e => {
    m.amount = e.target.value;
    const sl = $('#slideManual');
    if (sl) {
      const ok = Math.round(+m.amount || 0) > 0;
      sl.classList.toggle('is-disabled', !ok);
      sl.tabIndex = ok ? 0 : -1;
    }
  };
  $('#mDesc').oninput = e => m.desc = e.target.value;
  $('#mDate').onchange = e => m.date = e.target.value || TODAY;
  $('#manualForm').onsubmit = e => { e.preventDefault(); submitManual(); };
  bindSlideSave('slideManual', submitManual);
}

/* --- Formulir cepat (budget, dompet, topup, tabungan) --- */
function openQuick(spec) {
  const [kind, id] = spec.split(':');
  if (kind === 'catat') return openCatat();
  const goal = state.savingsGoals.find(g => g.id === id) || state.savingsGoals[0];

  if (kind === 'topup') {
    let tMode = 'external'; // 'external' | 'transfer'
    let toId = id || state.wallets[0].id;
    let fromId = (state.wallets.find(w => w.id !== toId) || state.wallets[0]).id;
    let amtVal = 100000;

    const wCards = (selId, role, disabledId = null) => state.wallets.map(w => {
      const active = String(w.id) === String(selId);
      const dis = disabledId && String(w.id) === String(disabledId);
      return `<button type="button" class="v54-wcard tap ${active ? 'is-on' : ''} ${dis ? 'is-dis' : ''}" data-v54-pick="${role}" data-v54-id="${esc(w.id)}" ${dis ? 'disabled' : ''}>
        <span class="v54-wc-top"><span class="v54-wc-name truncate">${esc(w.name)}</span>${active ? '<i class="v54-wc-chk">✓</i>' : ''}</span>
        <b class="v54-wc-bal num">${hidden(w.balance)}</b>
      </button>`;
    }).join('');

    const renderTopupBody = () => {
      const destW = wallet(toId) || state.wallets[0];
      const srcW = wallet(fromId) || state.wallets[0];
      const afterBal = (destW?.balance || 0) + (amtVal > 0 ? amtVal : 0);
      const headIcon = window.V52_ICONS?.topup ? `<img class="v54-hero-ic" src="${V52_ICONS.topup}" alt="">` : '';
      return `<div class="v54-topup">
        <div class="v54-mode-seg" role="tablist" aria-label="Metode isi saldo">
          <button type="button" role="tab" data-v54-mode="external" aria-selected="${tMode === 'external'}">Isi Saldo</button>
          <button type="button" role="tab" data-v54-mode="transfer" aria-selected="${tMode === 'transfer'}" ${state.wallets.length < 2 ? 'disabled' : ''}>Transfer Dompet</button>
        </div>

        <div class="v54-amt-card">
          ${headIcon}
          <span class="v54-amt-lbl">Nominal (Rp)</span>
          <div class="v54-amt-row">
            <span class="v54-rp">Rp</span>
            <input id="v54Amt" class="v54-amt-inp num" type="number" inputmode="numeric" min="0" value="${amtVal || ''}" placeholder="0" aria-label="Nominal isi saldo">
          </div>
          <div class="v54-qchips">
            ${[50000, 100000, 250000, 500000, 1000000].map(v => `<button type="button" class="v54-qchip tap ${amtVal === v ? 'is-on' : ''}" data-v54-amt="${v}">${rpShort(v)}</button>`).join('')}
          </div>
        </div>

        ${tMode === 'transfer' ? `<div class="v54-group">
          <span class="v54-glbl">Dari dompet</span>
          <div class="v54-wgrid">${wCards(fromId, 'from', toId)}</div>
        </div>` : ''}

        <div class="v54-group">
          <span class="v54-glbl">${tMode === 'transfer' ? 'Ke dompet tujuan' : 'Pilih dompet tujuan'}</span>
          <div class="v54-wgrid">${wCards(toId, 'to', tMode === 'transfer' ? fromId : null)}</div>
        </div>

        <div class="v54-preview num">
          <div class="v54-prev-flow">
            <span>${tMode === 'transfer' ? esc(srcW.name) : 'Eksternal'}</span>
            <b class="v54-arrow">→</b>
            <strong>${esc(destW.name)}</strong>
          </div>
          <small>Estimasi saldo akhir: <b>${hidden(afterBal)}</b></small>
        </div>
        <p class="sm neg" id="formError" role="alert" style="text-align:center"></p>
      </div>`;
    };

    const drawTopup = () => {
      openPanel(tMode === 'transfer' ? 'Transfer dompet' : 'Isi saldo',
        `<form id="quickForm" novalidate>${renderTopupBody()}</form>`,
        { foot: `<button class="btn btn-primary btn-wide tap" form="quickForm">${tMode === 'transfer' ? 'Transfer sekarang' : 'Tambah saldo'}</button>` }
      );
      const form = $('#quickForm');
      const amtEl = $('#v54Amt');
      if (amtEl) {
        amtEl.oninput = () => {
          amtVal = Math.round(+amtEl.value || 0);
          const destW = wallet(toId) || state.wallets[0];
          const prevSmall = form.querySelector('.v54-preview small b');
          if (prevSmall) prevSmall.textContent = hidden((destW?.balance || 0) + (amtVal > 0 ? amtVal : 0));
          form.querySelectorAll('.v54-qchip').forEach(c => c.classList.toggle('is-on', Number(c.dataset.v54Amt) === amtVal));
        };
      }
      form.onclick = e => {
        const mb = e.target.closest('[data-v54-mode]');
        if (mb && !mb.disabled) {
          tMode = mb.dataset.v54Mode;
          if (tMode === 'transfer' && fromId === toId) {
            const alt = state.wallets.find(w => w.id !== toId);
            if (alt) fromId = alt.id;
          }
          haptic(8);
          return drawTopup();
        }
        const qb = e.target.closest('[data-v54-amt]');
        if (qb) {
          amtVal = Number(qb.dataset.v54Amt);
          haptic(6);
          return drawTopup();
        }
        const wb = e.target.closest('[data-v54-pick]');
        if (wb && !wb.disabled) {
          if (wb.dataset.v54Pick === 'to') toId = wb.dataset.v54Id;
          else fromId = wb.dataset.v54Id;
          haptic(8);
          return drawTopup();
        }
      };
      form.onsubmit = e => {
        e.preventDefault();
        const amt = Math.round(+amtVal || 0);
        if (amt <= 0) { $('#formError').textContent = 'Masukkan nominal lebih dari Rp 0.'; return; }
        const useFrom = tMode === 'transfer' ? fromId : null;
        if (useFrom && useFrom === toId) { $('#formError').textContent = 'Pilih dompet sumber dan tujuan yang berbeda.'; return; }
        const desc = useFrom ? `Transfer dari ${wallet(useFrom).name}` : 'Isi saldo';
        addTx({ type: 'topup', desc, amount: amt, walletId: toId, fromId: useFrom, categoryId: 'salary' });
        closePanel(true); render();
        celebrate(useFrom ? 'Transfer berhasil' : 'Saldo ditambahkan', amt, '+', wallet(toId).name);
      };
    };

    drawTopup();
    return;
  }

  if (kind === 'savegoal') {
    if (!goal) { openQuick('addgoal'); return; }
    openPanel(`Setor ke ${goal.name}`, `<form id="quickForm" class="stack" novalidate>
      <label><span class="label">Ambil dari dompet</span><select class="field" name="fromWallet">${walletOptions(state.wallets[0].id)}</select></label>
      <label><span class="label">Nominal setor (Rp)</span><input class="field num" name="amt" type="number" inputmode="numeric" min="0" value="50000"></label>
      <p class="xs muted num">Terkumpul ${hidden(goal.saved)} dari ${hidden(goal.target)}</p>
      <p class="sm neg" id="formError" role="alert"></p></form>`,
      { foot: `<button class="btn btn-primary btn-wide tap" form="quickForm">Setor tabungan</button>` });
    $('#quickForm').onsubmit = e => {
      e.preventDefault();
      const f = e.target, amt = Math.round(+f.elements.amt.value || 0), wId = f.elements.fromWallet.value;
      if (amt <= 0) { $('#formError').textContent = 'Masukkan nominal lebih dari 0.'; return; }
      goal.saved += amt;
        cloudCall(() => window.RupipoyCloud.updateGoal({ id: goal.id, saved: goal.saved }));
      addTx({ type: 'saving', desc: `Tabungan ${goal.name}`, amount: amt, walletId: wId, categoryId: 'saving', goalId: goal.id });
      closePanel(true); render();
      celebrate(goal.saved >= goal.target ? 'Target tercapai!' : 'Tabungan bertambah', amt, '+', goal.name);
    };
    return;
  }

  if (kind === 'addbudget') {
    const avail = EXPENSE_CATS.filter(c => !(c.id in state.budgets));
    let catKey = avail.length > 0 ? avail[0].id : '__custom__';
    let customVal = '';
    let amtVal = 200000;

    const drawAddBudget = () => {
      const dailyEst = Math.floor((amtVal > 0 ? amtVal : 0) / 30);
      const isCustom = catKey === '__custom__';
      openPanel('Tambah budget', `<form id="quickForm" novalidate><div class="v54-topup v55-compact">
        <div class="v54-amt-card v55-amt-card">
          <span class="v54-amt-lbl">Batas per bulan</span>
          <div class="v54-amt-row">
            <span class="v54-rp">Rp</span>
            <input id="v55BudgetAmt" class="v54-amt-inp v55-amt-inp num" type="number" inputmode="numeric" min="10000" value="${amtVal || ''}" placeholder="0" aria-label="Batas budget bulanan">
          </div>
          <div class="v54-qchips">
            ${[100000, 200000, 500000, 1000000, 2000000].map(v => `<button type="button" class="v54-qchip tap ${amtVal === v ? 'is-on' : ''}" data-v55-bamt="${v}">${rpShort(v)}</button>`).join('')}
          </div>
        </div>

        <div class="v54-group">
          <span class="v54-glbl">Pilih kategori</span>
          <div class="v55-cat-grid">
            ${avail.map(c => {
              const ic = (window.V53_CAT_ICONS && V53_CAT_ICONS[c.id]) || '';
              return `<button type="button" class="v55-cat-btn tap ${catKey === c.id ? 'is-on' : ''}" data-v55-bcat="${esc(c.id)}">${ic ? `<img src="${ic}" alt="">` : ''}<span>${esc(c.short)}</span></button>`;
            }).join('')}
            <button type="button" class="v55-cat-btn ${isCustom ? 'is-on' : ''} tap" data-v55-bcat="__custom__"><span>+ Lainnya</span></button>
          </div>
        </div>

        ${isCustom ? `<label class="v54-group"><span class="v54-glbl">Nama kategori baru</span><input class="field" id="customCatInput" maxlength="32" value="${esc(customVal)}" placeholder="Contoh: Skincare, Pendidikan, Hobi"></label>` : ''}

        <div class="v54-preview num">
          <small>Setara sekitar <b>${hidden(dailyEst)}/hari</b> untuk 30 hari</small>
        </div>
        <p class="sm neg" id="formError" role="alert" style="text-align:center"></p>
      </div></form>`,
        { foot: `<button class="btn btn-primary btn-wide tap" form="quickForm">Simpan budget</button>` }
      );
      const form = $('#quickForm');
      const amtEl = $('#v55BudgetAmt');
      const cInp = $('#customCatInput');
      if (cInp) cInp.oninput = () => { customVal = cInp.value; };
      if (amtEl) {
        amtEl.oninput = () => {
          amtVal = Math.round(+amtEl.value || 0);
          const pb = form.querySelector('.v54-preview small b');
          if (pb) pb.textContent = `${hidden(Math.floor((amtVal > 0 ? amtVal : 0) / 30))}/hari`;
          form.querySelectorAll('.v54-qchip').forEach(ch => ch.classList.toggle('is-on', Number(ch.dataset.v55Bamt) === amtVal));
        };
      }
      form.onclick = e => {
        const qb = e.target.closest('[data-v55-bamt]');
        if (qb) { amtVal = Number(qb.dataset.v55Bamt); haptic(6); return drawAddBudget(); }
        const cb = e.target.closest('[data-v55-bcat]');
        if (cb) {
          catKey = cb.dataset.v55Bcat;
          haptic(8);
          drawAddBudget();
          if (catKey === '__custom__') setTimeout(() => { $('#customCatInput')?.focus(); }, 30);
        }
      };
      form.onsubmit = e => {
        e.preventDefault();
        const amt = Math.round(+amtVal || 0);
        let finalKey = catKey;
        if (finalKey === '__custom__') {
          const raw = (customVal || '').trim();
          if (!raw) { $('#formError').textContent = 'Tulis nama kategori barunya dulu.'; return; }
          const presetMatch = EXPENSE_CATS.find(c => c.name.toLowerCase() === raw.toLowerCase() || c.short.toLowerCase() === raw.toLowerCase());
          finalKey = presetMatch ? presetMatch.id : raw;
        }
        if (amt < 10000) { $('#formError').textContent = 'Minimal budget Rp 10.000.'; return; }
        state.budgets[finalKey] = amt;
        cloudCall(() => window.RupipoyCloud.saveBudget({ categoryId: finalKey, limit: amt }));
        persist(); closePanel(); render(); toast('Budget disimpan');
      };
    };
    drawAddBudget();
    return;
  }

  if (kind === 'editbudget') {
    const c = category(id);
    let amtVal = state.budgets[id] || 200000;
    const drawEditBudget = () => {
      const dailyEst = Math.floor((amtVal > 0 ? amtVal : 0) / 30);
      openPanel(`Ubah budget ${c.short}`, `<form id="quickForm" novalidate><div class="v54-topup v55-compact">
        <div class="v54-amt-card v55-amt-card">
          ${window.V53_CAT_ICONS?.[id] ? `<img class="v54-hero-ic" src="${V53_CAT_ICONS[id]}" alt="">` : ''}
          <span class="v54-amt-lbl">Batas per bulan</span>
          <div class="v54-amt-row">
            <span class="v54-rp">Rp</span>
            <input id="v55EditBudgetAmt" class="v54-amt-inp v55-amt-inp num" type="number" inputmode="numeric" min="10000" value="${amtVal || ''}" aria-label="Batas budget bulanan">
          </div>
          <div class="v54-qchips">
            ${[100000, 200000, 500000, 1000000, 2000000].map(v => `<button type="button" class="v54-qchip tap ${amtVal === v ? 'is-on' : ''}" data-v55-ebamt="${v}">${rpShort(v)}</button>`).join('')}
          </div>
        </div>
        <div class="v54-preview num"><small>Setara sekitar <b>${hidden(dailyEst)}/hari</b> untuk 30 hari</small></div>
        <p class="sm neg" id="formError" role="alert" style="text-align:center"></p>
      </div></form>`,
        { foot: `<button class="btn btn-outline-danger tap" data-action="delete-budget" data-id="${id}">Hapus</button><button class="btn btn-primary btn-wide tap" form="quickForm">Simpan budget</button>` }
      );
      const form = $('#quickForm');
      const amtEl = $('#v55EditBudgetAmt');
      if (amtEl) {
        amtEl.oninput = () => {
          amtVal = Math.round(+amtEl.value || 0);
          const pb = form.querySelector('.v54-preview small b');
          if (pb) pb.textContent = `${hidden(Math.floor((amtVal > 0 ? amtVal : 0) / 30))}/hari`;
          form.querySelectorAll('.v54-qchip').forEach(ch => ch.classList.toggle('is-on', Number(ch.dataset.v55Ebamt) === amtVal));
        };
      }
      form.onclick = e => {
        const qb = e.target.closest('[data-v55-ebamt]');
        if (qb) { amtVal = Number(qb.dataset.v55Ebamt); haptic(6); drawEditBudget(); }
      };
      form.onsubmit = e => {
        e.preventDefault();
        const amt = Math.round(+amtVal || 0);
        if (amt < 10000) { $('#formError').textContent = 'Minimal budget Rp 10.000.'; return; }
        state.budgets[id] = amt; cloudCall(() => window.RupipoyCloud.saveBudget({ categoryId: id, limit: amt }));
        persist(); closePanel(); render(); toast('Budget disimpan');
      };
    };
    drawEditBudget();
    return;
  }

  if (kind === 'editgoal' && goal) {
    openPanel('Ubah target tabungan', `<form id="quickForm" class="stack" novalidate>
      <label><span class="label">Nama target</span><input class="field" name="desc" maxlength="60" value="${esc(goal.name)}"></label>
      <label><span class="label">Target nominal (Rp)</span><input class="field num" name="amt" type="number" inputmode="numeric" min="1" value="${goal.target}"></label>
      <p class="sm neg" id="formError" role="alert"></p></form>`,
      { foot: `<button class="btn btn-outline-danger tap" data-action="delete-goal" data-id="${goal.id}">Hapus</button><button class="btn btn-primary btn-wide tap" form="quickForm">Simpan</button>` });
    $('#quickForm').onsubmit = e => {
      e.preventDefault();
      const f = e.target, desc = f.elements.desc.value.trim(), amt = Math.round(+f.elements.amt.value || 0);
      if (!desc) { $('#formError').textContent = 'Isi nama target dulu.'; return; }
      if (amt <= 0) { $('#formError').textContent = 'Target nominal harus lebih dari 0.'; return; }
      goal.name = desc; goal.target = amt; cloudCall(() => window.RupipoyCloud.updateGoal({ id: goal.id, name: desc, target: amt }));
      persist(); closePanel(); render(); toast('Target diperbarui');
    };
    return;
  }

  if (kind === 'editwallet') {
    const w = wallet(id);
    openPanel('Kelola dompet', `<form id="quickForm" class="stack" novalidate>
      <label><span class="label">Nama dompet</span><input class="field" name="desc" maxlength="40" value="${esc(w.name)}"></label>
      <label><span class="label">Saldo saat ini (Rp)</span><input class="field num" name="amt" type="number" inputmode="numeric" value="${w.balance}"></label>
      <p class="sm neg" id="formError" role="alert"></p></form>`,
      { foot: `${state.wallets.length > 1 ? `<button class="btn btn-outline-danger tap" data-action="delete-wallet" data-id="${w.id}">Hapus</button>` : ''}<button class="btn btn-primary btn-wide tap" form="quickForm">Simpan</button>` });
    $('#quickForm').onsubmit = e => {
      e.preventDefault();
      const f = e.target, desc = f.elements.desc.value.trim(), amt = Math.round(+f.elements.amt.value || 0);
      if (!desc) { $('#formError').textContent = 'Isi nama dompet dulu.'; return; }
      w.name = desc; w.balance = amt; cloudCall(() => window.RupipoyCloud.updateWallet({ id: w.id, name: desc, balance: amt }));
      persist(); closePanel(); render(); toast('Dompet diperbarui');
    };
    return;
  }

  const cfg = {
    adjust:    [`Sesuaikan ${wallet(id).name}`, 'Simpan saldo', [['amt', 'Saldo sebenarnya (Rp)', wallet(id).balance]]],
    addwallet: ['Tambah dompet', 'Buat dompet', [['desc', 'Nama dompet', 'Bank Jago'], ['amt', 'Saldo awal', 0]]],
    addgoal:   ['Target baru', 'Buat target', [['desc', 'Nama target', 'Laptop baru'], ['amt', 'Target nominal', 2000000]]]
  }[kind];
  if (!cfg) return;
  const [title, cta, fields] = cfg;
  openPanel(title, `<form id="quickForm" class="stack" novalidate>${fields.map(([name, label, hint]) => `<label><span class="label">${esc(label)}</span><input class="field num" name="${name}" ${name === 'amt' ? `type="number" inputmode="numeric" value="${hint}"` : `maxlength="60" placeholder="Contoh: ${hint}"`}></label>`).join('')}<p class="sm neg" id="formError" role="alert"></p></form>`,
    { foot: `<button class="btn btn-primary btn-wide tap" form="quickForm">${cta}</button>` });
  const form = $('#quickForm');
  form.onsubmit = e => {
    e.preventDefault();
    const amt = Math.round(+form.elements.amt.value || 0), desc = form.elements.desc?.value.trim();
    const fail = m => $('#formError').textContent = m;
    if (kind.startsWith('add') && !desc) return fail('Isi namanya dulu.');
    if (kind === 'addgoal' && amt <= 0) return fail('Masukkan nominal lebih dari 0.');
    let msg = 'Tersimpan';
    if (kind === 'adjust') { wallet(id).balance = amt; cloudCall(() => window.RupipoyCloud.updateWallet({ id, balance: amt })); msg = 'Saldo disesuaikan'; }
    if (kind === 'addwallet') { const nw = { id: 'w' + Date.now(), name: desc, balance: amt }; state.wallets.push(nw); cloudCall(() => window.RupipoyCloud.addWallet(nw)); msg = 'Dompet dibuat'; }
    if (kind === 'addgoal') { const ng = { id: 'g' + Date.now(), name: desc, saved: 0, target: amt }; state.savingsGoals.push(ng); cloudCall(() => window.RupipoyCloud.addGoal(ng)); msg = 'Target dibuat'; }
    persist(); closePanel(); render(); toast(msg);
  };
}

/* --- Menu Lainnya --- */
function openMoreServices() {
  openPanel('Menu lainnya', `<div class="more-grid">${moreServices.map(([a, l, tone, ic]) => `<button type="button" class="service tap" data-action="service" data-id="${a}">${tile(ic, tone)}<span>${l}</span></button>`).join('')}</div>`);
}

/* --- Catat suara (simulasi + dukungan Web Speech API jika tersedia) --- */
const amountRe = /(\d+(?:[.,]\d+)*)\s*(juta|jt|ribu|rb|k\b)?/gi;
function parseAmount(text) {
  const matches = [...String(text || '').matchAll(amountRe)];
  if (!matches.length) return 0;
  const m = matches.find(x => x[2]) || matches.find(x => /[.,]\d{3}\b/.test(x[1]) || +x[1].replace(/\D/g, '') >= 100) || matches[matches.length - 1];
  const unit = (m[2] || '').toLowerCase();
  const mul = /juta|jt/.test(unit) ? 1e6 : unit ? 1e3 : 1;
  const norm = mul > 1
    ? m[1].replace(',', '.')
    : m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.');
  const val = Math.round(parseFloat(norm) * mul);
  return Number.isFinite(val) ? val : 0;
}
function parseVoice(text) {
  const walletOf = s => {
    const low = String(s || '').toLowerCase();
    const custom = state.wallets.find(w => w.name && w.name.length >= 3 && low.includes(w.name.toLowerCase()));
    if (custom) return custom.id;
    return /e-?wallet|dana|gopay|ovo|shopeepay/.test(low) ? (state.wallets.find(w => w.id === 'ewallet')?.id || 'ewallet')
      : /tunai|cash/.test(low) ? (state.wallets.find(w => w.id === 'cash')?.id || 'cash')
      : /rekening|bank/.test(low) ? (state.wallets.find(w => w.id === 'bank')?.id || 'bank') : null;
  };
  return text.trim().split(/\s+(?:terus|lalu|sama|dan)\s+|,\s+/i).filter(Boolean).map(part => {
    const l = part.toLowerCase();
    const type = /top\s?up|isi saldo/.test(l) ? 'topup' : /gaji|bonus|terima/.test(l) ? 'income' : 'expense';
    const fromId = type === 'topup' ? walletOf(l.split(/\bdari\b/)[1] || '') : null;
    const walletId = walletOf(type === 'topup' ? l.split(/\bdari\b/)[0] : l) || (type === 'topup' ? (state.wallets.find(w => w.id === 'ewallet')?.id || state.wallets[0].id) : state.wallets[0].id);
    const categoryId = type !== 'expense' ? 'salary' : /kopi|makan|nasi|bakso|ayam|teh|minum/.test(l) ? 'food' : /bensin|parkir|gojek|grab|tol|ojol/.test(l) ? 'transport' : /listrik|pulsa|internet|wifi|tagihan|air/.test(l) ? 'bills' : /game|diamond|baju|nonton|sepatu/.test(l) ? 'lifestyle' : 'daily';
    const clean = part.replace(/kemarin|hari ini|pakai|\bdari\b|\bmasuk\b|rekening|e-?wallet|tunai|cash/gi, '').replace(new RegExp(amountRe, 'gi'), '').replace(/\s+/g, ' ').trim() || 'Transaksi';
    return { type, fromId: fromId && fromId !== walletId ? fromId : null, walletId, categoryId, amount: parseAmount(l), desc: clean[0].toUpperCase() + clean.slice(1), date: /kemarin/.test(l) ? addDays(TODAY, -1) : TODAY };
  });
}
const WALLET_DOTS = { bank: '#F2B93B', ewallet: '#17A36B', cash: '#2B83C6' };
function openVoice() {
  ui.voice = { items: [], index: 0, text: '', listening: false, type: 'expense', amount: 0, desc: '', walletId: state.wallets[0].id, categoryId: 'food', date: TODAY };
  const heights = [8, 12, 18, 24, 16, 28, 20, 26, 18, 22, 14, 10, 8];
  openPanel('Catat Suara', `${omniSwitcherHtml('voice', true)}<div class="vs-wrap">
    <div class="vs-mascot-halo" id="vsHalo">${fox(92, 'listen', 'id="voiceFox"')}</div>
    <div class="vs-eq" id="vsEq" aria-hidden="true">${heights.map((h, i) => `<i style="--h:${h}px;animation-delay:${(i * 0.05).toFixed(2)}s"></i>`).join('')}</div>
    <span class="vs-pill-status" id="vsStatus"><i class="vs-dot"></i><span id="vsStatusText">Siap mendengarkan</span></span>

    <div class="vs-input-box">
      <span class="vs-ic" aria-hidden="true">${icon('audio-lines')}</span>
      <input id="voiceInput" aria-label="Teks suara transaksi" placeholder="Contoh: nasi padang 25 ribu e-wallet" autocomplete="off">
      <button type="button" class="vs-clear" data-action="vs-clear" aria-label="Hapus teks">${icon('x')}</button>
    </div>

    <div class="vs-seg" role="group" aria-label="Tipe transaksi">
      ${[['expense', 'Pengeluaran'], ['income', 'Pemasukan'], ['topup', 'Top Up']].map(([k, l]) => `<button type="button" data-action="vs-type" data-id="${k}" aria-pressed="${k === 'expense'}">${l}</button>`).join('')}
    </div>

    <div class="vs-nominal">
      <p class="xs muted" style="font-weight:700;margin-bottom:2px">Nominal</p>
      <div class="vs-nominal-row">
        <span>Rp</span>
        <input id="vsAmt" type="number" inputmode="numeric" min="0" value="" placeholder="0" aria-label="Nominal transaksi">
      </div>
    </div>

    <div class="vs-detail-card">
      <div class="vs-name-row">
        <span class="muted" aria-hidden="true" style="display:grid;place-items:center">${icon('text')}</span>
        <input id="vsDesc" placeholder="Nama transaksi" aria-label="Nama transaksi" maxlength="60">
      </div>
      <div class="vs-wallet-sec stack-sm">
        <p class="xs muted" style="font-weight:700">Dompet</p>
        <div class="hscroll" id="vsWallets">${renderVoiceWallets()}</div>
      </div>
    </div>


  </div>`,
  { tall: true,
    foot: `<button type="button" class="vs-mic-fab tap" id="vsMicBtn" data-action="vs-mic" aria-label="Mulai atau berhenti rekam suara">${icon('audio-lines')}</button><button type="button" class="btn btn-primary btn-wide tap" id="vsSaveBtn" data-action="vs-save" disabled>Simpan</button>` });

  const inp = $('#voiceInput');
  inp.oninput = e => applyVoiceText(e.target.value);
  $('#vsAmt').oninput = e => {
    const val = Math.max(0, Math.round(+e.target.value || 0));
    ui.voice.amount = val;
    if (ui.voice.items[ui.voice.index]) ui.voice.items[ui.voice.index].amount = val;
    syncVsSave();
  };
  $('#vsDesc').oninput = e => {
    ui.voice.desc = e.target.value;
    if (ui.voice.items[ui.voice.index]) ui.voice.items[ui.voice.index].desc = e.target.value;
  };
}
function renderVoiceWallets() {
  return state.wallets.map((w, i) => {
    const color = WALLET_DOTS[w.id] || ['#F2B93B', '#17A36B', '#2B83C6', '#8E3345'][i % 4];
    const active = w.id === ui.voice.walletId;
    return `<button type="button" class="vs-wallet-card tap" data-action="vs-wallet" data-id="${w.id}" aria-pressed="${active}">
      <span class="row" style="gap:6px"><i class="vs-wdot" style="background:${color}"></i><b class="sm truncate">${esc(w.name)}</b></span>
      <span class="xs muted num" style="display:block;margin-top:3px">${hidden(w.balance)}</span>
    </button>`;
  }).join('');
}
function applyVoiceText(text) {
  ui.voice.text = text;
  const trimmed = text.trim();
  if (!trimmed) {
    ui.voice.items = [];
    ui.voice.amount = 0; ui.voice.desc = '';
    if ($('#vsAmt')) $('#vsAmt').value = '';
    if ($('#vsDesc')) $('#vsDesc').value = '';
    if ($('#vsStatusText')) $('#vsStatusText').textContent = ui.voice.listening ? 'Mendengarkan...' : 'Siap mendengarkan';
    syncVsSave();
    return;
  }
  const parsed = parseVoice(trimmed);
  ui.voice.items = parsed;
  ui.voice.index = 0;
  const it = parsed[0];
  if (it) {
    ui.voice.type = it.type;
    ui.voice.amount = it.amount;
    ui.voice.desc = it.desc;
    ui.voice.walletId = it.walletId;
    ui.voice.categoryId = it.categoryId;
    ui.voice.date = it.date;
    if ($('#vsAmt')) $('#vsAmt').value = it.amount || '';
    if ($('#vsDesc')) $('#vsDesc').value = it.desc || '';
    document.querySelectorAll('.vs-seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === it.type)));
    if ($('#vsWallets')) $('#vsWallets').innerHTML = renderVoiceWallets();
    if ($('#vsStatusText')) $('#vsStatusText').textContent = parsed.length > 1 ? `Terdeteksi ${parsed.length} transaksi` : (it.amount > 0 ? 'Siap disimpan' : 'Isi nominal dulu');
  }
  syncVsSave();
}
function syncVsSave() {
  const btn = $('#vsSaveBtn'); if (!btn) return;
  const multi = ui.voice.items.length > 1;
  const ok = multi ? ui.voice.items.every(x => x.amount > 0) : (+ui.voice.amount || 0) > 0;
  btn.disabled = !ok;
  btn.textContent = multi ? `Simpan (${ui.voice.items.length})` : 'Simpan';
}
function setVsListening(on) {
  ui.voice.listening = on;
  $('#vsHalo')?.classList.toggle('is-live', on);
  $('#vsEq')?.classList.toggle('is-live', on);
  $('#vsStatus')?.classList.toggle('is-live', on);
  $('#vsMicBtn')?.classList.toggle('is-live', on);
  if ($('#vsStatusText') && on) $('#vsStatusText').textContent = 'Mendengarkan...';
}
function vsToggleMic() {
  if (ui.voice.listening) {
    stopSpeech();
    setVsListening(false);
    if (!ui.voice.text.trim() && $('#vsStatusText')) $('#vsStatusText').textContent = 'Siap mendengarkan';
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    toast('Browser tidak mendukung mic langsung. Ketik transaksi di kolom atas.');
    $('#voiceInput')?.focus();
    return;
  }
  try {
    stopSpeech();
    const rec = new SR();
    rec.lang = 'id-ID'; rec.interimResults = true; rec.continuous = false;
    rec.onresult = ev => {
      const text = [...ev.results].map(r => r[0].transcript).join(' ').trim();
      if ($('#voiceInput')) $('#voiceInput').value = text;
      applyVoiceText(text);
    };
    rec.onerror = () => {
      setVsListening(false);
      if ($('#vsStatusText')) $('#vsStatusText').textContent = 'Izin mic ditolak';
      ui.speech = null;
    };
    rec.onend = () => {
      setVsListening(false);
      ui.speech = null;
    };
    ui.speech = rec;
    setVsListening(true);
    rec.start();
  } catch (e) {
    setVsListening(false);
    toast('Mikrofon tidak dapat diaktifkan');
  }
}
function saveVoice() {
  const items = ui.voice.items;
  if (items.length > 1) {
    if (items.some(x => x.amount <= 0)) return;
    items.forEach(({ fromId, desc, ...it }) => addTx({
      ...it,
      desc: (desc || '').trim() || 'Transaksi',
      ...(it.type === 'topup' && fromId && fromId !== it.walletId ? { fromId } : {}),
      categoryId: it.type === 'expense' ? it.categoryId : 'salary',
      source: 'Suara'
    }));
    const allInc = items.every(x => x.type === 'income' || (x.type === 'topup' && !x.fromId));
    const allExp = items.every(x => x.type === 'expense');
    closePanel(true); render();
    celebrate('Transaksi dicatat', sum(items, x => x.amount), allInc ? '+' : (allExp ? '-' : ''), `${items.length} transaksi tersimpan`);
    return;
  }
  const amt = Math.round(+ui.voice.amount || 0);
  if (amt <= 0) return toast('Masukkan nominal lebih dari 0');
  const first = items[0];
  const desc = (ui.voice.desc || '').trim() || (ui.voice.type === 'income' ? 'Pemasukan' : (ui.voice.type === 'topup' ? 'Isi saldo' : 'Pengeluaran'));
  const fromId = ui.voice.type === 'topup' && first?.fromId && first.fromId !== ui.voice.walletId ? first.fromId : null;
  addTx({
    type: ui.voice.type,
    desc,
    amount: amt,
    walletId: ui.voice.walletId,
    ...(fromId ? { fromId } : {}),
    categoryId: ui.voice.type === 'expense' ? (ui.voice.categoryId || 'food') : 'salary',
    date: ui.voice.date || TODAY,
    source: 'Suara'
  });
  const sign = (ui.voice.type === 'income' || (ui.voice.type === 'topup' && !fromId)) ? '+' : (ui.voice.type === 'expense' ? '-' : '');
  closePanel(true); render();
  celebrate('Transaksi dicatat', amt, sign, `${desc}, ${walletName(ui.voice.walletId)}`);
}

/* --- AI Scan Struk (Video-Matched Full-Screen Camera + Real OCR + Clean Review) --- */
function openScan() {
  ui.photo = null;
  const hasCam = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  openPanel('AI Scan Struk', `${omniSwitcherHtml('scan', true)}<div class="sc-stage" id="scStage">
    <div class="sc-empty-cam" id="scEmpty">
      ${fox(96, 'think')}
      <p style="font-weight:700;font-size:15px" id="camPlaceholderTitle">${hasCam ? 'Membuka kamera...' : 'Kamera tidak tersedia'}</p>
      <p class="xs" style="color:var(--peach);max-width:240px">${hasCam ? 'Izinkan akses kamera di browser untuk memindai struk otomatis.' : 'Gunakan tombol Galeri untuk memilih foto struk.'}</p>
    </div>
    <div class="sc-frame-wrap" id="scFrame">
      <i class="sc-corner tl"></i><i class="sc-corner tr"></i>
      <i class="sc-corner bl"></i><i class="sc-corner br"></i>
    </div>
    <div class="sc-bottom">
      <div class="sc-hint-pill" id="scanStatus"><span id="ocrLabel">${hasCam ? 'Arahkan struk di dalam bingkai' : 'Pilih foto struk dari galeri'}</span></div>
      <div class="sc-controls">
        <button type="button" class="sc-side-btn left tap" id="camFlipBtn" data-action="cam-flip" aria-label="Ganti kamera" ${hasCam ? '' : 'style="visibility:hidden"'}>
          <span class="box">${icon('refresh-cw')}</span>
          <span>Putar</span>
        </button>
        <button type="button" class="sc-shutter tap" id="camBtn" data-action="${hasCam ? 'cam-capture' : 'open-gallery'}" aria-label="Ambil foto struk"></button>
        <label class="sc-side-btn tap" aria-label="Pilih dari galeri">
          <span class="box">${icon('image')}</span>
          <span>Galeri</span>
          <input id="file" type="file" accept="image/*" hidden>
        </label>
      </div>

    </div>
  </div>`,
  { cls: 'is-scanner', tall: true, extra: `<button type="button" class="icon-btn tap" data-action="cam-flip" aria-label="Ganti kamera" ${hasCam ? '' : 'hidden'}>${icon('zap')}</button>` });
  $('#file').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    stopCamera();
    const r = new FileReader();
    r.onload = ev => openReceiptEditor(ev.target.result);
    r.readAsDataURL(f);
  };
  if (hasCam) startCamera();
}
async function startCamera() {
  const stage = $('#scStage'), status = $('#ocrLabel'), empty = $('#scEmpty');
  if (!stage || !navigator.mediaDevices?.getUserMedia) return;
  stopCamera();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: ui.camFacing } }, audio: false });
    if (!$('#scStage')) { stream.getTracks().forEach(t => t.stop()); return; }
    ui.camStream = stream;
    stage.querySelector('.sc-video')?.remove();
    const video = document.createElement('video');
    video.className = 'sc-video'; video.autoplay = true; video.playsInline = true; video.muted = true;
    video.srcObject = stream;
    stage.prepend(video);
    if (empty) empty.hidden = true;
    if (status) status.textContent = 'Arahkan struk di dalam bingkai';
    const btn = $('#camBtn');
    if (btn) btn.dataset.action = 'cam-capture';
  } catch (e) {
    if ($('#camPlaceholderTitle')) $('#camPlaceholderTitle').textContent = 'Akses kamera belum diizinkan';
    if (status) status.textContent = 'Izinkan kamera atau gunakan tombol Galeri';
  }
}
function flipCamera() {
  ui.camFacing = ui.camFacing === 'environment' ? 'user' : 'environment';
  startCamera();
}
function captureCamera() {
  const video = $('#scStage .sc-video');
  if (!video || !video.videoWidth) {
    // Jika kamera belum aktif, buka galeri/foto sebagai fallback mulus
    $('#file')?.click();
    return;
  }
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth; canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
  const rawSnap = canvas.toDataURL('image/jpeg', 0.88);
  stopCamera();
  openReceiptEditor(rawSnap);
}
let tesseractPromise = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractPromise) return tesseractPromise;
  tesseractPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
    s.onload = () => resolve(window.Tesseract);
    s.onerror = () => { tesseractPromise = null; reject(new Error('OCR CDN blocked')); };
    document.head.appendChild(s);
  });
  return tesseractPromise;
}
function preprocessReceipt(dataUrl) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1280;
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const idata = ctx.getImageData(0, 0, c.width, c.height);
      const d = idata.data;
      for (let i = 0; i < d.length; i += 4) {
        let g = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
        g = Math.max(0, Math.min(255, (g - 128) * 1.45 + 128));
        d[i] = d[i + 1] = d[i + 2] = g;
      }
      ctx.putImageData(idata, 0, 0);
      resolve(c.toDataURL('image/png'));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
function extractRpNumbers(line) {
  const matches = line.match(/(?:rp\.?\s*)?\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|\d{4,}/gi) || [];
  return matches.map(m => {
    const clean = m.replace(/rp\.?\s*/i, '').trim();
    if (/[.,]\d{2}$/.test(clean) && (clean.match(/[.,]/g) || []).length > 1) {
      return Math.round(+clean.slice(0, -3).replace(/[.,]/g, ''));
    }
    return Math.round(+clean.replace(/[.,]/g, ''));
  }).filter(n => Number.isFinite(n) && n >= 100 && n < 1e9);
}
function parseReceiptText(raw) {
  const lines = String(raw || '').split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim()).filter(l => l.length >= 2);
  const full = lines.join(' ').toLowerCase();
  const skipMerchant = /^(jl\.?|jalan|telp|phone|npwp|tanggal|date|kasir|no\.?|struk|invoice|receipt|terima kasih|thank you|www\.|http)/i;
  const merchant = lines.find(l => /[a-z]{3,}/i.test(l) && !skipMerchant.test(l) && !/^\d+$/.test(l)) || '';

  let totalPaid = 0, voucherSaved = 0, tax = 0, taxLabel = 'Pajak';
  const items = [];
  for (const l of lines) {
    const low = l.toLowerCase();
    const nums = extractRpNumbers(l);
    if (!nums.length) continue;
    const val = nums[nums.length - 1];
    if (/(grand\s*total|total\s*bayar|total\s*tagihan|jumlah\s*bayar|\btotal\b)/.test(low) && !/sub[\s-]*total/.test(low)) {
      totalPaid = Math.max(totalPaid, val);
    } else if (/(diskon|voucher|promo|potongan|hemat)/.test(low)) {
      voucherSaved += val;
    } else if (/(pb1|ppn|pajak|tax)/.test(low)) {
      tax += val;
      if (/pb1/.test(low)) taxLabel = 'PB1';
      else if (/ppn/.test(low)) taxLabel = 'PPN';
    } else if (/(tunai|cash|kembalian|kembali|change|saldo|bayar)/.test(low)) {
      continue;
    } else if (/[a-z]{3,}/i.test(l) && items.length < 6 && val >= 500) {
      const name = l.replace(/(?:rp\.?\s*)?\d{1,3}(?:[.,]\d{3})+.*$/i, '').trim() || l.slice(0, 28);
      if (name.length >= 2) items.push({ name: name.slice(0, 38), price: val });
    }
  }
  if (!totalPaid) {
    const allNums = lines.flatMap(extractRpNumbers);
    if (allNums.length) totalPaid = Math.max(...allNums);
  }

  let date = TODAY;
  const dMatch = String(raw || '').match(/(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/) || String(raw || '').match(/(\d{1,2})[-\/](\d{1,2})[-\/](20\d{2})/);
  if (dMatch) {
    const cand = dMatch[1].length === 4
      ? `${dMatch[1]}-${dMatch[2].padStart(2, '0')}-${dMatch[3].padStart(2, '0')}`
      : `${dMatch[3]}-${dMatch[2].padStart(2, '0')}-${dMatch[1].padStart(2, '0')}`;
    const dt = new Date(cand + 'T12:00:00');
    if (!Number.isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === cand) date = cand;
  }

  let categoryId = 'daily';
  if (/coffee|kopi|cafe|kfc|mcd|resto|warung|makan|ayam|nasi|bakso|mie|burger|gofood|grabfood/.test(full)) categoryId = 'food';
  else if (/spbu|pertamina|shell|bensin|parkir|tol|gojek|grab|kereta|kai|tiket/.test(full)) categoryId = 'transport';
  else if (/pln|listrik|pdam|indihome|telkom|pulsa|bpjs|wifi|tagihan/.test(full)) categoryId = 'bills';
  else if (/shopee|tokopedia|game|diamond|uniqlo|cinema|bioskop|xxi|fashion/.test(full)) categoryId = 'lifestyle';

  return {
    merchant: merchant.slice(0, 48),
    date, time: nowTime(),
    totalPaid, voucherSaved, tax, taxLabel,
    categoryId, walletId: state.wallets[0].id,
    items, rawText: String(raw || '').trim()
  };
}
function openReceiptEditor(rawDataUrl) {
  stopCamera();
  ui.scanEd = { raw: rawDataUrl, rot: 0, crop: 'full', contrast: 'normal' };
  const drawEd = () => {
    const ed = ui.scanEd;
    const filt = ed.contrast === 'high' ? 'contrast(1.38) brightness(1.04)' : ed.contrast === 'faded' ? 'grayscale(1) contrast(1.85) brightness(1.12)' : 'none';
    const clip = ed.crop === 'top' ? 'inset(0 0 28% 0)' : ed.crop === 'center' ? 'inset(8% 8% 8% 8%)' : 'none';
    openPanel('Atur Foto Struk', `<div class="sc-editor">
      <div class="sc-editor-stage"><img id="scEdImg" src="${ed.raw}" alt="Pratinjau struk" style="transform:rotate(${ed.rot}deg);filter:${filt};clip-path:${clip}"></div>
      <p class="sc-ed-lbl">Putar foto</p>
      <div class="sc-ed-bar">
        <button type="button" class="sc-ed-btn tap" data-action="sced-rot" data-id="-90">↺ Kiri 90°</button>
        <button type="button" class="sc-ed-btn tap" data-action="sced-rot" data-id="90">↻ Kanan 90°</button>
        <button type="button" class="sc-ed-btn tap" data-action="sced-rot" data-id="0">Reset</button>
      </div>
      <p class="sc-ed-lbl">Area potong</p>
      <div class="sc-ed-bar">
        ${[['full', 'Penuh'], ['center', 'Tengah'], ['top', 'Bagian Atas']].map(([k, l]) => `<button type="button" class="sc-ed-btn tap" data-action="sced-crop" data-id="${k}" aria-pressed="${ed.crop === k}">${l}</button>`).join('')}
      </div>
      <p class="sc-ed-lbl">Kontras tinta</p>
      <div class="sc-ed-bar">
        ${[['normal', 'Normal'], ['high', 'Tajam'], ['faded', 'Struk Pudar']].map(([k, l]) => `<button type="button" class="sc-ed-btn tap" data-action="sced-con" data-id="${k}" aria-pressed="${ed.contrast === k}">${l}</button>`).join('')}
      </div>
    </div>`, {
      tall: true, keepOpen: true,
      foot: `<div class="flow"><button type="button" class="btn btn-soft tap" data-action="service" data-id="scan">Foto ulang</button><button type="button" class="btn btn-primary btn-wide tap" data-action="sced-go">Baca Struk Sekarang</button></div>`
    });
  };
  ui._drawScanEd = drawEd;
  drawEd();
}
async function runScan(id, fromPhoto = false) {
  if ($('.beam')) return;
  stopCamera();
  $('#scFrame')?.insertAdjacentHTML('beforeend', '<div class="sc-scan-sweep"></div>');
  if ($('#scanStatus')) $('#scanStatus').innerHTML = '<i class="sc-pdot"></i><span id="ocrLabel">Memindai struk...</span>';
  const status = $('#scanStatus');
  if (fromPhoto && ui.photo && $('#scStage')) {
    $('#scEmpty') && ($('#scEmpty').hidden = true);
    $('#scStage').querySelector('.sc-video')?.remove();
    const snap = document.createElement('img');
    snap.className = 'sc-video'; snap.src = ui.photo; snap.alt = 'Foto struk';
    $('#scStage').prepend(snap);
  }
  if (!ui.photo) return;

  // Real client-side OCR scanner via Tesseract.js
  if (status) {
    status.innerHTML = '<i class="sc-pdot"></i><span id="ocrLabel">Memindai struk...</span>';
  }
  const setOcrProgress = (msg, p) => {
    const lbl = $('#ocrLabel'); if (lbl) lbl.textContent = msg;
    const bi = status?.querySelector('.bar > i'); if (bi) bi.style.width = `${Math.max(6, Math.min(100, Math.round(p)))}%`;
  };
  try {
    setOcrProgress('Mempertajam gambar struk...', 12);
    const enhanced = await preprocessReceipt(ui.photo);
    setOcrProgress('Memuat mesin OCR...', 22);
    const T = await Promise.race([
      loadTesseract(),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 12000))
    ]);
    const result = await T.recognize(enhanced, 'ind+eng', {
      logger: m => {
        if (m.status === 'recognizing text') setOcrProgress(`Membaca teks struk... ${Math.round(m.progress * 100)}%`, 30 + m.progress * 65);
        else if (m.status?.includes('loading')) setOcrProgress('Menyiapkan bahasa Indonesia...', 26);
      }
    });
    const text = result?.data?.text || '';
    ui.receipt = parseReceiptText(text);
    drawReview();
    toast(ui.receipt.totalPaid > 0 ? 'Struk berhasil dipindai' : 'Teks terbaca — periksa nominal');
  } catch (err) {
    ui.receipt = { merchant: '', date: TODAY, time: nowTime(), totalPaid: 0, voucherSaved: 0, tax: 0, taxLabel: 'Pajak', categoryId: 'food', walletId: state.wallets[0].id, items: [], rawText: '' };
    drawReview();
    toast('OCR offline — lengkapi nominal manual');
  }
}
const duplicate = r => {
  const m = (r.merchant || '').trim().toLowerCase();
  if (!m || !r.totalPaid) return null;
  return state.transactions.find(t => t.date === r.date && t.amount === +r.totalPaid && t.desc.trim().toLowerCase() === m);
};
function updateDupUI() {
  const dup = duplicate(ui.receipt), box = $('#dupAlert'), saveBtn = $('#saveReceiptBtn');
  if (box) {
    box.hidden = !dup;
    if (dup) box.innerHTML = `<b>Struk ini sudah tercatat.</b> ${esc(dup.desc)}, ${shortDate(dup.date)}.`;
  }
  if (saveBtn) {
    const ok = (+ui.receipt.totalPaid || 0) > 0;
    saveBtn.classList.toggle('is-disabled', !ok);
    saveBtn.tabIndex = ok ? 0 : -1;
    const lbl = saveBtn.querySelector('.slide-label');
    if (lbl) lbl.textContent = dup ? 'Geser simpan duplikat' : 'Geser untuk simpan';
  }
}
function drawReview() {
  const r = ui.receipt;
  if (!r.type) r.type = 'expense';
  if (r.note === undefined) r.note = r.items?.length ? `${r.items.length} item terdeteksi dari struk` : '';
  const dup = duplicate(r);
  const line = (a, b, cls = '') => `<div class="row between sm ${cls}"><span>${a}</span><b class="num">${b}</b></div>`;
  openPanel('Tinjau Struk', `<div class="stack">
    <div class="tr-seg" role="group" aria-label="Tipe transaksi">
      ${[['expense', 'Pengeluaran'], ['topup', 'Top Up'], ['income', 'Pemasukan']].map(([k, l]) => `<button type="button" data-action="rtype" data-id="${k}" aria-pressed="${r.type === k}">${l}</button>`).join('')}
    </div>

    <div id="dupAlert" class="card sm neg" style="background:var(--danger-bg);padding:10px 14px" ${dup ? '' : 'hidden'}>${dup ? `<b>Struk ini sudah tercatat.</b> ${esc(dup.desc)}, ${shortDate(dup.date)}.` : ''}</div>

    <div class="tr-hero">
      <p class="xs muted" style="font-weight:700">Total belanja</p>
      <div class="tr-hero-row">
        <span class="rp-pfx">Rp</span>
        <input class="num" id="rTotal" type="number" inputmode="numeric" min="0" value="${r.totalPaid || ''}" placeholder="0" aria-label="Total belanja">
        <button type="button" class="tr-hero-edit" data-action="focus-rtotal" aria-label="Ubah total">${icon('pencil')}</button>
      </div>
      <p class="xs ${r.totalPaid > 0 ? 'pos' : 'muted'}" style="font-weight:700;margin-top:4px">${r.totalPaid > 0 ? '✓ Cocok dengan rincian di struk' : 'Isi nominal total dibayar'}</p>
    </div>

    ${ui.photo ? `<div class="tr-photo-row">
      <img class="tr-thumb" src="${ui.photo}" alt="Foto struk">
      <div class="grow"><p class="sm" style="font-weight:700">Foto Struk</p><p class="xs muted">Hasil jepretan / galeri</p></div>
      <button type="button" class="btn btn-sm btn-soft tap" data-action="service" data-id="scan">Foto ulang</button>
    </div>` : ''}

    <div class="tr-meta-card">
      <div class="tr-meta-row">
        <span class="tr-ic">${icon('store')}</span>
        <label><small>Merchant</small><input id="merchant" value="${esc(r.merchant)}" placeholder="Nama toko / merchant"></label>
      </div>
      <div class="tr-meta-row">
        <span class="tr-ic">${icon('calendar')}</span>
        <label><small>Tanggal</small><input id="rDate" type="date" value="${r.date}"></label>
      </div>
      <div class="tr-meta-row">
        <span class="tr-ic">${icon('ticket')}</span>
        <label><small>Hemat Voucher (opsional)</small><input class="num" id="rVoucher" type="number" inputmode="numeric" min="0" value="${r.voucherSaved || 0}"></label>
      </div>
      <div class="tr-meta-row">
        <span class="tr-ic">${icon('text')}</span>
        <label><small>Catatan</small><input id="rNote" value="${esc(r.note)}" placeholder="Tambahkan catatan"></label>
      </div>
    </div>

    ${r.type === 'expense' ? `<div class="stack-sm">
      <p class="xs muted" style="font-weight:700">Kategori</p>
      <div class="hscroll">${[...EXPENSE_CATS, ...Object.keys(state.budgets).filter(k => !EXPENSE_CATS.some(c => c.id === k)).map(k => category(k))].map(c => `<button type="button" class="tr-chip tap" data-action="rcat" data-id="${esc(c.id)}" aria-pressed="${c.id === r.categoryId}">${esc(c.name)}</button>`).join('')}</div>
    </div>` : ''}

    <div class="stack-sm">
      <p class="xs muted" style="font-weight:700">${r.type === 'income' ? 'Masuk ke' : 'Bayar dari'}</p>
      <div class="hscroll">${state.wallets.map((w, i) => {
        const col = WALLET_DOTS[w.id] || ['#F2B93B', '#17A36B', '#2B83C6', '#8E3345'][i % 4];
        return `<button type="button" class="vs-wallet-card tap" data-action="rwallet" data-id="${w.id}" aria-pressed="${w.id === r.walletId}"><span class="row" style="gap:6px"><i class="vs-wdot" style="background:${col}"></i><b class="sm truncate">${esc(w.name)}</b></span><span class="xs muted num" style="display:block;margin-top:2px">${hidden(w.balance)}</span></button>`;
      }).join('')}</div>
    </div>

    ${r.items?.length ? `<div class="card rev-card stack-sm">
      <p class="xs muted" style="font-weight:700">Rincian Item (${r.items.length})</p>
      ${r.items.map(i => {
        const doubt = !i.price || i.price <= 0 || i.price > 50000000 || String(i.name || '').trim().length < 2;
        return `<div class="row between sm sc-item-row ${doubt ? 'is-doubt' : ''}"><span>${esc(i.name)} ${doubt ? '<span class="sc-warn-chip">Perlu dicek</span>' : ''}</span><b class="num">${hidden(i.price)}</b></div>`;
      }).join('')}
      <button type="button" class="sc-sum-btn tap" data-action="r-sum-items">Hitung ulang total dari rincian item</button>
      ${r.tax ? line(r.taxLabel || 'Pajak', '+' + hidden(r.tax)) : ''}
      ${r.voucherSaved ? line('Potongan voucher', '-' + hidden(r.voucherSaved), 'pos') : ''}
      <hr style="border:0;border-top:1.5px dashed var(--line)">
      ${line('Total akhir', hidden(r.totalPaid))}
    </div>` : ''}

    ${r.rawText ? `<div><button type="button" class="ocr-raw-toggle" data-action="ocr-raw-toggle">Lihat teks hasil scan</button><pre class="ocr-raw-box" id="ocrRawBox" hidden>${esc(r.rawText)}</pre></div>` : ''}
  </div>`,
  { tall: true, keepOpen: true, foot: slideSaveControl('saveReceiptBtn', dup ? 'Geser simpan duplikat' : 'Geser untuk simpan', r.totalPaid <= 0) });

  $('#merchant').oninput = e => { r.merchant = e.target.value; updateDupUI(); };
  $('#rTotal').oninput = e => { r.totalPaid = Math.max(0, Math.round(+e.target.value || 0)); updateDupUI(); };
  $('#rDate').onchange = e => { r.date = e.target.value || TODAY; updateDupUI(); };
  $('#rVoucher').oninput = e => { r.voucherSaved = Math.max(0, Math.round(+e.target.value || 0)); };
  $('#rNote').oninput = e => { r.note = e.target.value; };
  bindSlideSave('saveReceiptBtn', () => actions['save-receipt']());
}

/* ================= 8. AKSI (event delegation) ================= */
const serviceMap = { topup: () => openQuick('topup'), catat: openCatat, scan: openScan, more: openMoreServices, voice: openVoice, nabung: () => openQuick('savegoal'), voucher: openVoucher, stats: () => openInsight('statistik'), debts: openDebtsPanel, export: openExport, bills: () => { ui.planTab = 'tagihan'; state.nav = 'rencana'; persist(); render(true); scrollTo({ top: 0 }); } };
const actions = {
  nav: id => { state.nav = id; persist(); render(true); scrollTo({ top: 0 }); },
  'omni-mode': id => {
    try { stopSpeech(); } catch {}
    try { stopCamera(); } catch {}
    haptic(8);
    if (id === 'voice') openVoice();
    else if (id === 'scan') openScan();
    else openCatat();
  },
  service: id => serviceMap[id](), quick: openQuick, voice: openVoice, history: () => openInsight('riwayat'), export: openExport,
  close: closePanel, 'open-streak': openStreak, itab: openInsight,
  'edit-profile': openEditProfile, 'tx-detail': openTxDetail, 'open-admin': openAdminPanel, 'pin-settings': openPinSettings, 'delete-account': handleDeleteAccount, 'load-more-tx': loadMoreTransactions,
  'add-bill': () => openBillModal(),
  'pay-bill': id => payBill(id),
  'del-bill': id => deleteBill(id),
  'add-debt': () => openDebtModal(),
  'plan-tab': id => { ui.planTab = id; render(true); },
  'debt-tab': id => { ui.debtTab = id; render(); const b = $('#debtsPanelBody'); if (b) b.innerHTML = renderDebtsSection(true); },
  'settle-debt': id => settleDebt(id),
  'del-debt': id => deleteDebt(id),
  'adm-filter': id => { admFilter = id; drawAdminPanel(); },
  'adm-set': async spec => {
    const idx = spec.lastIndexOf(':');
    const uid = spec.slice(0, idx), st = spec.slice(idx + 1);
    try {
      toast('Memperbarui status...');
      await window.RupipoyCloud.adminSetStatus(uid, st);
      const u = admUsers.find(x => x.user_id === uid);
      if (u) u.status = st;
      state.pendingCount = admUsers.filter(x => x.status === 'pending').length;
      drawAdminPanel();
      render();
      toast(st === 'approved' ? 'User disetujui ✓' : 'User ditolak');
    } catch (e) {
      toast(e?.message || 'Gagal mengubah status');
    }
  },
  'cloud-signout': async () => {
    toast('Keluar dari akun...');
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    try {
      if (window.Clerk?.signOut) {
        await window.Clerk.signOut({ redirectUrl: location.origin + '/' });
      }
    } catch (e) {
      console.warn('Sign out fallback:', e);
    }
    cloudMode = 'local'; cloudUser = null;
    state = defaultState();
    location.href = location.origin + '/';
  },
  hop: (_, el) => { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); },
  'toggle-balance': () => { state.hideBalance = !state.hideBalance; cloudCall(() => window.RupipoyCloud.saveProfile({ hideBalance: state.hideBalance })); persist(); render(); },
  'checkin-once': () => { state.showWeeklyCheckin = false; cloudCall(() => window.RupipoyCloud.saveProfile({ showWeeklyCheckin: false })); persist(); render(); toast('Ditandai sekali saja'); },
  'checkin-adjust': () => { state.budgets.food = (state.budgets.food || 380000) + 50000; state.showWeeklyCheckin = false; cloudCall(() => Promise.all([window.RupipoyCloud.saveBudget({ categoryId: 'food', limit: state.budgets.food }), window.RupipoyCloud.saveProfile({ showWeeklyCheckin: false })])); persist(); render(); toast('Budget makan dinaikkan'); },
  filter: id => { ui.filter = id; drawHistory(); },
  hmonth: id => { ui.histMonth = id; drawHistory(); },
  hsort: id => { ui.histSort = id; drawHistory(); },
  'toggle-theme': toggleTheme,
  'toggle-density': toggleDensity,
  'go-plan': id => { state.nav = 'rencana'; ui.planTab = id; persist(); render(true); },
  'copy-prev-budget': () => {
    const pm = getPrevMonthKey();
    const prevExp = state.transactions.filter(t => t.type === 'expense' && String(t.date).startsWith(pm));
    if (!prevExp.length) return toast('Belum ada transaksi bulan lalu untuk disalin');
    const sums = {};
    prevExp.forEach(t => { sums[t.categoryId] = (sums[t.categoryId] || 0) + t.amount; });
    Object.entries(sums).forEach(([k, v]) => {
      const rounded = Math.ceil(v / 10000) * 10000;
      state.budgets[k] = rounded;
      cloudCall(() => window.RupipoyCloud.saveBudget({ categoryId: k, limit: rounded }));
    });
    persist(); render(); toast('Budget disesuaikan dari bulan lalu!');
  },
  'goal-qsave': spec => {
    const [gid, amtStr] = String(spec).split(':');
    const amt = Math.max(0, Number(amtStr) || 0);
    const g = state.savingsGoals.find(x => String(x.id) === String(gid));
    if (!g || amt <= 0) return;
    const prevSaved = g.saved;
    const w = state.wallets[0];
    if (!w) return toast('Belum ada dompet');
    addTx({ type: 'saving', desc: `Setor ${g.name}`, amount: amt, walletId: w.id, categoryId: 'saving', goalId: g.id, source: 'Manual' });
    g.saved = Number(g.saved || 0) + amt;
    cloudCall(() => window.RupipoyCloud.updateGoal({ id: g.id, saved: g.saved }));
    persist(); render();
    if (prevSaved < g.target && g.saved >= g.target) {
      celebrate('Target Tercapai! 🎉', amt, '+', `${g.name} sudah 100%!`);
    } else {
      toast(`+${rpShort(amt)} disetor ke ${g.name}`);
    }
  },
  'wallet-hist': id => { ui.histWallet = id; ui.filter = 'all'; openInsight('riwayat'); },
  'hwallet-clear': () => { ui.histWallet = 'all'; drawHistory(); },
  'edit-tx': id => {
    const t = state.transactions.find(x => String(x.id) === String(id));
    if (!t) return;
    deleteTxById(t.id);
    closePanel();
    ui.manual = { type: t.type === 'income' ? 'income' : 'expense', amount: t.amount, desc: t.desc, walletId: t.walletId, categoryId: t.categoryId || 'food', date: t.date };
    drawCatat();
  },
  mtpl: spec => {
    const [n, a, c] = String(spec).split('|');
    if (!ui.manual) return;
    ui.manual.desc = n; ui.manual.amount = Number(a) || 0; ui.manual.categoryId = c || 'food';
    haptic(10); drawCatat();
  },
  mcalc: op => {
    if (!ui.manual) return;
    let v = Math.round(+ui.manual.amount || 0);
    if (op === 'C') v = 0;
    else if (op === '*2') v = v * 2;
    else if (op.startsWith('+')) v += Number(op.slice(1));
    ui.manual.amount = v > 0 ? v : '';
    haptic(10); drawCatat();
  },
  'sced-rot': deg => {
    const d = Number(deg);
    ui.scanEd.rot = d === 0 ? 0 : (ui.scanEd.rot + d);
    haptic(8); ui._drawScanEd?.();
  },
  'sced-crop': c => { ui.scanEd.crop = c; haptic(8); ui._drawScanEd?.(); },
  'sced-con': c => { ui.scanEd.contrast = c; haptic(8); ui._drawScanEd?.(); },
  'sced-go': async () => {
    const ed = ui.scanEd;
    if (!ed?.raw) return;
    ui.photo = await compressReceiptImage(ed.raw, { maxDim: 1400, quality: 0.80, rotateDeg: ed.rot, crop: ed.crop, contrast: ed.contrast });
    openPanel('AI Scan Struk', `<div class="sc-stage" id="scStage"><div class="sc-frame-wrap" id="scFrame"><i class="sc-corner tl"></i><i class="sc-corner tr"></i><i class="sc-corner bl"></i><i class="sc-corner br"></i></div><div class="sc-bottom"><div class="sc-hint-pill" id="scanStatus"><i class="sc-pdot"></i><span id="ocrLabel">Memproses foto...</span></div></div></div>`, { cls: 'is-scanner', tall: true, keepOpen: true });
    runScan('cw', true);
  },
  'r-sum-items': () => {
    const r = ui.receipt;
    if (!r?.items?.length) return;
    const total = sum(r.items, i => Number(i.price) || 0) + (Number(r.tax) || 0) - (Number(r.voucherSaved) || 0);
    if (total > 0) {
      r.totalPaid = Math.round(total);
      const inp = $('#rTotal'); if (inp) inp.value = r.totalPaid;
      updateDupUI(); haptic(12); toast(`Total dihitung ulang: ${rp(r.totalPaid)}`);
    }
  },
  'cicil-debt': async id => {
    const d = (state.debts || []).find(x => String(x.id) === String(id));
    if (!d) return;
    const raw = await rpPrompt(`Masukkan nominal cicilan untuk ${d.person} (sisa ${rp(d.amount)}):`, { title: 'Catat Cicilan', placeholder: 'Contoh: 50000', inputType: 'text', icon: 'banknote', tone: 'ok', confirmText: 'Catat' });
    if (!raw) return;
    const amt = parseAmount(raw) || Math.round(Number(raw.replace(/\D/g, '')) || 0);
    if (amt <= 0 || amt >= d.amount) return toast(amt >= d.amount ? 'Gunakan tombol Lunas jika dibayar penuh' : 'Nominal tidak valid');
    d.amount = d.amount - amt;
    cloudCall(() => window.RupipoyCloud.saveDebt(d));
    const w = state.wallets[0];
    if (w) addTx({ type: d.kind === 'piutang' ? 'income' : 'expense', desc: `Cicilan ${d.person}`, amount: amt, walletId: w.id, categoryId: d.kind === 'piutang' ? 'salary' : 'other', source: 'Manual' });
    persist(); render();
    const b = $('#debtsPanelBody'); if (b) b.innerHTML = renderDebtsSection(true);
    toast(`Cicilan ${rpShort(amt)} dicatat! Sisa ${rpShort(d.amount)}`);
  },
  'pwa-install': async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const res = await deferredInstallPrompt.userChoice.catch(() => null);
      if (res?.outcome === 'accepted') {
        deferredInstallPrompt = null;
        try { localStorage.setItem(PWA_DISMISS_KEY, '1'); } catch {}
        document.getElementById('pwaBanner')?.remove();
      }
    } else {
      toast('Di iPhone: ketuk tombol Bagikan → Tambah ke Layar Utama');
    }
  },
  'pwa-dismiss': () => {
    try { localStorage.setItem(PWA_DISMISS_KEY, '1'); } catch {}
    document.getElementById('pwaBanner')?.remove();
  },
  'delete-tx': async id => { if (await rpConfirm('Saldo dompet terkait akan dikembalikan secara otomatis.', { title: 'Hapus transaksi ini?', tone: 'danger', confirmText: 'Hapus' }) && deleteTxById(id)) { drawList(); render(); toast('Transaksi dihapus'); } },
  'delete-tx-detail': async id => { if (await rpConfirm('Saldo dompet terkait akan dikembalikan secara otomatis.', { title: 'Hapus transaksi ini?', tone: 'danger', confirmText: 'Hapus' }) && deleteTxById(id)) { closePanel(); render(); toast('Transaksi dihapus'); } },
  'delete-budget': async id => { if (!await rpConfirm('Batas anggaran bulanan untuk kategori ini akan dihapus.', { title: 'Hapus budget ini?', tone: 'danger', confirmText: 'Hapus' })) return; delete state.budgets[id]; cloudCall(() => window.RupipoyCloud.deleteBudget(id)); persist(); closePanel(); render(); toast('Budget dihapus'); },
  'delete-goal': async id => { if (!await rpConfirm('Target tabungan ini akan dihapus dari daftar rencanamu.', { title: 'Hapus target tabungan?', tone: 'danger', confirmText: 'Hapus' })) return; state.savingsGoals = state.savingsGoals.filter(g => String(g.id) !== String(id)); cloudCall(() => window.RupipoyCloud.deleteGoal(id)); persist(); closePanel(); render(); toast('Target dihapus'); },
  'delete-wallet': async id => {
    if (state.wallets.length <= 1) return toast('Minimal harus ada 1 dompet');
    const used = state.transactions.some(t => t.walletId === id || t.fromId === id);
    if (used) return toast('Dompet masih dipakai di riwayat transaksi');
    if (!await rpConfirm('Dompet ini akan dihapus permanen dari daftar dompetmu.', { title: 'Hapus dompet?', tone: 'danger', confirmText: 'Hapus' })) return;
    state.wallets = state.wallets.filter(w => String(w.id) !== String(id)); cloudCall(() => window.RupipoyCloud.deleteWallet(id));
    persist(); closePanel(); render(); toast('Dompet dihapus');
  },
  copy: () => { const t = $('#csvText'); const fallback = () => { try { t.select(); document.execCommand('copy'); toast('CSV disalin'); } catch { t.select(); toast('Teks terpilih, salin manual'); } }; navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t.value).then(() => toast('CSV disalin'), fallback) : fallback(); },
  download: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv()], { type: 'text/csv;charset=utf-8' })); a.download = `rupipoy_laporan_${MONTH}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast('CSV diunduh'); },
  mtype: id => { ui.manual.type = id; drawCatat(); },
  mwallet: id => { ui.manual.walletId = id; drawCatat(); },
  mcat: id => { ui.manual.categoryId = id; drawCatat(); },
  'vs-clear': () => { if ($('#voiceInput')) $('#voiceInput').value = ''; applyVoiceText(''); $('#voiceInput')?.focus(); },
  'vs-type': id => {
    ui.voice.type = id;
    if (ui.voice.items[0]) ui.voice.items[0].type = id;
    document.querySelectorAll('.vs-seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    syncVsSave();
  },
  'vs-wallet': id => {
    ui.voice.walletId = id;
    if (ui.voice.items[0]) ui.voice.items[0].walletId = id;
    if ($('#vsWallets')) $('#vsWallets').innerHTML = renderVoiceWallets();
  },
  'vs-mic': vsToggleMic,
  'vs-save': () => saveVoice(),
  'ocr-raw-toggle': () => {
    const b = $('#ocrRawBox');
    if (b) b.hidden = !b.hidden;
  },
  pause: () => {
    const paused = $('#wave').classList.toggle('paused');
    $('#voiceFox').classList.toggle('listen', !paused);
    const btn = $('#pauseBtn');
    if (btn) { btn.setAttribute('aria-label', paused ? 'Lanjutkan animasi mendengarkan' : 'Jeda animasi mendengarkan'); btn.innerHTML = icon(paused ? 'play' : 'pause'); refreshIcons(); }
  },
  'save-voice': () => saveVoice(),
  'cam-start': startCamera, 'cam-capture': captureCamera, 'cam-flip': flipCamera,
  scan: id => runScan(id, false),
  'open-gallery': () => $('#file')?.click(),
  'focus-rtotal': () => { $('#rTotal')?.focus(); $('#rTotal')?.select(); },
  rtype: id => { ui.receipt.type = id; drawReview(); },
  rwallet: id => { ui.receipt.walletId = id; drawReview(); },
  rcat: id => { ui.receipt.categoryId = id; drawReview(); },
  'save-receipt': () => {
    const r = ui.receipt, name = (r.merchant || '').trim() || 'Struk';
    const type = r.type || 'expense';
    if ((+r.totalPaid || 0) <= 0) return toast('Masukkan total dibayar lebih dari 0');
    addTx({ type, desc: name, amount: +r.totalPaid, walletId: r.walletId, categoryId: type === 'expense' ? r.categoryId : 'salary', date: r.date || TODAY, time: r.time || nowTime(), source: 'Scan OCR', voucherSaved: +r.voucherSaved || 0, receiptPhoto: ui.photo });
    closePanel(true); render();
    celebrate('Struk Berhasil Dicatat', +r.totalPaid, type === 'expense' ? '-' : '+', `${name} • ${walletName(r.walletId)}`);
  }
};
document.addEventListener('click', e => {
  if (e.target.closest('#celebrate')) { closeCelebrate(); return; }
  if (e.target.id === 'overlay') return closePanel();
  const el = e.target.closest('[data-action]');
  if (el) actions[el.dataset.action]?.(el.dataset.id, el);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#celebrate').hidden) { closeCelebrate(); } else if (!$('#overlay').hidden) closePanel(); }
  if (e.key === 'Tab' && !$('#overlay').hidden) {              // jaga fokus di dalam dialog
    const f = [...$('#overlay').querySelectorAll('button:not(:disabled),input:not([hidden]),textarea,select:not(:disabled),[tabindex="0"]:not(.is-disabled)')]; if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
$('#today').textContent = fmtDate(TODAY, { weekday: 'long', day: 'numeric', month: 'long' });
render(true);

/* ================= 9. CLOUD BOOT (Clerk + Neon + Cloudinary) ================= */
function showApprovalGate(info) {
  const gate = $('#authGate'); if (!gate) return;
  const rejected = info.accessStatus === 'rejected';
  gate.innerHTML = `<div class="ap-wrap">
    <div class="ap-card">
      <div class="ap-av-stage">
        ${!rejected ? '<i class="ap-av-pulse" aria-hidden="true"></i><i class="ap-av-ring" aria-hidden="true"></i>' : ''}
        <span class="ap-avatar"><img src="${ASSETS.head}" alt="Rupipoy"></span>
      </div>
      <span class="ap-pill ${rejected ? 'is-bad' : ''}"><i></i>${rejected ? 'Akses ditolak' : 'Verifikasi berjalan'}</span>
      <h1 class="ap-title">${rejected ? 'Akun belum dapat diakses' : 'Akun sedang diverifikasi'}</h1>
      <p class="ap-sub">${rejected ? 'Hubungi admin jika kamu sudah melakukan pembayaran di Lynk.id.' : 'Kami sedang mencocokkan akunmu. Setelah disetujui, dashboard langsung terbuka.'}</p>
      ${info.email ? `<span class="ap-email">${esc(info.email)}</span>` : ''}
      ${!rejected ? `<div class="ap-steps" aria-label="Progres verifikasi">
        <span class="ap-step done"><i>✓</i>Daftar</span>
        <span class="ap-step active"><i>2</i>Cek Admin</span>
        <span class="ap-step"><i>3</i>Aktif</span>
      </div>
      <form id="orderNoteForm" class="ap-order">
        <span class="xs muted" style="font-weight:700">Email / No. Order Lynk.id <span style="font-weight:500">(opsional)</span></span>
        <div class="ap-order-row">
          <input id="orderNoteInput" maxlength="160" value="${esc(info.orderNote || '')}" placeholder="order@email.com / #LYNK">
          <button type="submit" class="tap">Kirim</button>
        </div>
      </form>` : ''}
      <div class="ap-actions">
        <button type="button" class="ap-btn-check tap" id="recheckStatusBtn">Cek status</button>
        <button type="button" class="ap-btn-out tap" id="gateSignOutBtn">Keluar</button>
      </div>
    </div>
    <p class="ap-brand-foot">Rupipoy • Aman dengan Clerk</p>
  </div>`;
  gate.hidden = false;
  if ($('#orderNoteForm')) {
    $('#orderNoteForm').onsubmit = async e => {
      e.preventDefault();
      const val = $('#orderNoteInput').value.trim();
      await window.RupipoyCloud.saveOrderNote(val);
      toast('Info order dikirim ke admin ✓');
    };
  }
  $('#recheckStatusBtn').onclick = () => location.reload();
  $('#gateSignOutBtn').onclick = () => actions['cloud-signout']();
}

let admFilter = 'all', admUsers = [];
async function openAdminPanel() {
  openPanel('Kelola Pendaftar', `<div class="stack"><p class="sm muted" style="text-align:center">Memuat daftar pendaftar...</p></div>`, { tall: true });
  try {
    const res = await window.RupipoyCloud.adminListUsers();
    admUsers = res.users || [];
    state.pendingCount = admUsers.filter(u => u.status === 'pending').length;
    drawAdminPanel();
  } catch (e) {
    openPanel('Kelola Pendaftar', `<p class="sm neg" style="text-align:center">${esc(e?.message || 'Gagal memuat daftar.')}</p>`);
  }
}
function drawAdminPanel() {
  const list = admUsers.filter(u => admFilter === 'all' || u.status === admFilter);
  const labelOf = s => s === 'approved' ? ['Disetujui', 'tag-ok'] : (s === 'rejected' ? ['Ditolak', 'tag-bad'] : ['Pending', 'tag-warn']);
  openPanel('Kelola Pendaftar', `<div class="stack">
    <div class="hscroll">
      ${[['all', 'Semua'], ['pending', 'Pending'], ['approved', 'Disetujui'], ['rejected', 'Ditolak']].map(([k, l]) => `<button type="button" class="chip tap" data-action="adm-filter" data-id="${k}" aria-pressed="${admFilter === k}">${l}</button>`).join('')}
    </div>
    <div class="stack-sm">
      ${list.map(u => {
        const [tl, tc] = labelOf(u.status);
        const isSelf = u.role === 'admin';
        return `<div class="adm-item">
          <div class="row between" style="gap:8px">
            <div class="grow" style="min-width:0"><p class="sm truncate" style="font-weight:700">${esc(u.display_name || 'Pengguna')}</p><p class="xs muted truncate">${esc(u.email || '-')}</p></div>
            <span class="tag ${tc}">${isSelf ? 'Admin' : tl}</span>
          </div>
          ${u.order_note ? `<div class="adm-note">Order Lynk.id: ${esc(u.order_note)}</div>` : ''}
          <p class="xs muted">Daftar: ${esc(u.created_at || '-')}</p>
          ${!isSelf ? `<div class="flow">
            <button type="button" class="btn btn-sm btn-primary tap" data-action="adm-set" data-id="${esc(u.user_id)}:approved" ${u.status === 'approved' ? 'disabled' : ''}>Setujui</button>
            <button type="button" class="btn btn-sm btn-outline-danger tap" data-action="adm-set" data-id="${esc(u.user_id)}:rejected" ${u.status === 'rejected' ? 'disabled' : ''}>Tolak</button>
          </div>` : ''}
        </div>`;
      }).join('') || emptyState('Belum ada pendaftar di filter ini.')}
    </div>
  </div>`, { tall: true, keepOpen: true });
}

function showAuthGate(onSignIn) {
  const gate = $('#authGate'); if (!gate) return;
  gate.innerHTML = `
    <div class="brimo-shell">
      <div class="brimo-top">
        <div class="brimo-brand"><img src="${ASSETS.head}" alt="Rupipoy">Rupipoy</div>
        <span class="brimo-lang">ID • IDR</span>
      </div>
      <div class="brimo-center">
        <div class="brimo-crest-stage">
          <i class="brimo-crest-shadow" aria-hidden="true"></i>
          <div class="brimo-crest-outer">
            <div class="brimo-crest"><img src="${ASSETS.head}" alt="Maskot Rupipoy"></div>
          </div>
        </div>
        <h1 class="brimo-hi">Selamat Datang</h1>
        <p class="brimo-sub">di Rupipoy</p>
      </div>
      <p class="brimo-fast-label">Fast Menu</p>
      <div class="brimo-fast">
        <button type="button" data-fast="signin"><span class="bf-ic">${brandIcon('note')}</span><span>Catat</span></button>
        <button type="button" data-fast="signin"><span class="bf-ic">${brandIcon('scan')}</span><span>Scan</span></button>
        <button type="button" data-fast="signin"><span class="bf-ic">${brandIcon('mic')}</span><span>Suara</span></button>
        <button type="button" data-fast="signin"><span class="bf-ic">${brandIcon('navWallet')}</span><span>Dompet</span></button>
      </div>
      <div class="brimo-dock">
        <button type="button" class="brimo-btn-login tap" id="clerkSignInBtn">Login</button>
        <button type="button" class="brimo-btn-reg tap" id="clerkSignUpBtn">Belum punya akun? Daftar</button>
      </div>
      <p class="brimo-foot">Diamankan oleh Clerk</p>
    </div>`;
  gate.hidden = false;
  $('#clerkSignInBtn').onclick = () => onSignIn?.('signin');
  $('#clerkSignUpBtn').onclick = () => onSignIn?.('signup');
  gate.querySelectorAll('[data-fast]').forEach(b => b.onclick = () => onSignIn?.('signin'));
}
const GOOGLE_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"/></svg>';

function mapClerkErr(err) {
  const code = err?.errors?.[0]?.code || '';
  const raw = err?.errors?.[0]?.longMessage || err?.errors?.[0]?.message || err?.message || '';
  if (/password.*incorrect|invalid.*credentials/i.test(code + ' ' + raw)) return 'Email atau password salah.';
  if (/form_identifier_not_found|account.*not.*found/i.test(code + ' ' + raw)) return 'Akun belum terdaftar. Silakan pilih tab Daftar.';
  if (/form_identifier_exists|already.*taken/i.test(code + ' ' + raw)) return 'Email sudah terdaftar. Silakan masuk di tab Login.';
  if (/form_password_length|too short/i.test(code + ' ' + raw)) return 'Password minimal 8 karakter.';
  if (/form_password_pwned/i.test(code + ' ' + raw)) return 'Password terlalu umum, gunakan kombinasi lain.';
  if (/form_code_incorrect|incorrect.*code/i.test(code + ' ' + raw)) return 'Kode OTP salah. Cek lagi email kamu.';
  if (/verification.*expired/i.test(code + ' ' + raw)) return 'Kode OTP kedaluwarsa. Klik kirim ulang.';
  return raw || 'Gagal memproses permintaan. Coba lagi sebentar.';
}

function openInAppAuthSheet(clerk, initialMode = 'signin') {
  let back = $('#inAppAuthSheet');
  if (!back) {
    back = document.createElement('div');
    back.id = 'inAppAuthSheet';
    back.className = 'auth-sheet-back';
    document.body.appendChild(back);
  }
  let mode = initialMode === 'signup' ? 'signup' : 'signin';
  let step = 'form'; // 'form' | 'otp'
  let pendingEmail = '';
  let pendingSignUp = null;
  let resendTimer = null;
  let cooldown = 0;

  const setMsg = (msg, kind = 'err') => {
    const el = $('#authSheetMsg');
    if (!el) return;
    el.hidden = !msg;
    el.className = `auth-msg ${kind}`;
    el.textContent = msg || '';
  };

  const closeSheet = () => {
    if (resendTimer) { clearInterval(resendTimer); resendTimer = null; }
    back.hidden = true;
  };

  const startResendCooldown = () => {
    cooldown = 45;
    const btn = $('#authResendOtp');
    if (resendTimer) clearInterval(resendTimer);
    if (btn) { btn.disabled = true; btn.textContent = `Kirim ulang (${cooldown}d)`; }
    resendTimer = setInterval(() => {
      cooldown--;
      const b = $('#authResendOtp');
      if (!b) { clearInterval(resendTimer); return; }
      if (cooldown <= 0) {
        clearInterval(resendTimer);
        b.disabled = false;
        b.textContent = 'Kirim ulang kode OTP';
      } else {
        b.textContent = `Kirim ulang (${cooldown}d)`;
      }
    }, 1000);
  };

  const drawSheet = () => {
    if (step === 'otp') {
      back.innerHTML = `
        <div class="auth-sheet" role="dialog" aria-modal="true" aria-label="Verifikasi OTP">
          <div class="auth-handle"></div>
          <div class="auth-sheet-head">
            <div class="auth-sheet-title"><img src="${ASSETS.head}" alt="">Verifikasi Email</div>
            <button type="button" class="auth-close" id="authCloseBtn" aria-label="Tutup">&times;</button>
          </div>
          <p class="sm muted" style="margin-bottom:8px">Masukkan 6 digit kode OTP yang dikirim ke <b>${esc(pendingEmail)}</b>.</p>
          <div class="auth-msg err" id="authSheetMsg" hidden></div>
          <form id="authOtpForm" autocomplete="one-time-code">
            <div class="auth-otp-row">
              ${[0,1,2,3,4,5].map(i => `<input type="text" inputmode="numeric" maxlength="1" class="otp-box" data-oi="${i}" aria-label="Digit ${i+1}">`).join('')}
            </div>
            <button type="submit" class="auth-submit" id="authSubmitBtn">Verifikasi &amp; Masuk</button>
          </form>
          <button type="button" class="auth-foot-link" id="authResendOtp" disabled>Kirim ulang kode OTP</button>
          <button type="button" class="auth-foot-link" id="authBackToForm">Ganti email</button>
        </div>`;
      back.hidden = false;
      $('#authCloseBtn').onclick = closeSheet;
      $('#authBackToForm').onclick = () => { step = 'form'; drawSheet(); };
      startResendCooldown();

      const boxes = [...back.querySelectorAll('.otp-box')];
      boxes[0]?.focus();
      boxes.forEach((bx, idx) => {
        bx.oninput = () => {
          bx.value = bx.value.replace(/\D/g, '').slice(-1);
          if (bx.value && boxes[idx + 1]) boxes[idx + 1].focus();
        };
        bx.onkeydown = e => {
          if (e.key === 'Backspace' && !bx.value && boxes[idx - 1]) boxes[idx - 1].focus();
        };
        bx.onpaste = e => {
          const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
          if (!pasted) return;
          e.preventDefault();
          pasted.split('').forEach((ch, j) => { if (boxes[j]) boxes[j].value = ch; });
          boxes[Math.min(5, pasted.length - 1)]?.focus();
        };
      });

      $('#authResendOtp').onclick = async () => {
        try {
          setMsg('');
          await pendingSignUp.prepareEmailAddressVerification({ strategy: 'email_code' });
          setMsg('Kode OTP baru sudah dikirim ke email kamu.', 'ok');
          startResendCooldown();
        } catch (err) {
          setMsg(mapClerkErr(err));
        }
      };

      $('#authOtpForm').onsubmit = async e => {
        e.preventDefault();
        const code = boxes.map(b => b.value).join('');
        if (code.length !== 6) return setMsg('Masukkan 6 digit kode OTP.');
        const btn = $('#authSubmitBtn');
        btn.disabled = true; btn.textContent = 'Memverifikasi...';
        try {
          setMsg('');
          const attempt = await pendingSignUp.attemptEmailAddressVerification({ code });
          if (attempt.status === 'complete' && attempt.createdSessionId) {
            await clerk.setActive({ session: attempt.createdSessionId });
            closeSheet();
            await bootCloud();
          } else {
            setMsg('Verifikasi belum selesai. Periksa lagi kode OTP kamu.');
          }
        } catch (err) {
          setMsg(mapClerkErr(err));
        } finally {
          btn.disabled = false; btn.textContent = 'Verifikasi & Masuk';
        }
      };
      return;
    }

    const isUp = mode === 'signup';
    back.innerHTML = `
      <div class="auth-sheet" role="dialog" aria-modal="true" aria-label="${isUp ? 'Daftar Rupipoy' : 'Login Rupipoy'}">
        <div class="auth-handle"></div>
        <div class="auth-sheet-head">
          <div class="auth-sheet-title"><img src="${ASSETS.head}" alt="">${isUp ? 'Daftar Rupipoy' : 'Masuk ke Rupipoy'}</div>
          <button type="button" class="auth-close" id="authCloseBtn" aria-label="Tutup">&times;</button>
        </div>
        <div class="auth-tabs" role="tablist">
          <button type="button" role="tab" id="tabSignIn" aria-selected="${!isUp}">Login</button>
          <button type="button" role="tab" id="tabSignUp" aria-selected="${isUp}">Daftar</button>
        </div>
        <div class="auth-msg err" id="authSheetMsg" hidden></div>
        <button type="button" class="auth-google-btn" id="authGoogleBtn">${GOOGLE_SVG}<span>Lanjut dengan Google</span></button>
        <div class="auth-or">atau pakai email</div>
        <form id="authMainForm">
          ${isUp ? `<div class="auth-field"><label for="authName">Nama panggilan</label><input id="authName" type="text" placeholder="Contoh: Rizal" maxlength="40" autocomplete="given-name"></div>` : ''}
          <div class="auth-field">
            <label for="authEmail">Email</label>
            <input id="authEmail" type="email" placeholder="nama@email.com" required autocomplete="email">
          </div>
          <div class="auth-field">
            <label for="authPass">Password</label>
            <div class="auth-input-wrap">
              <input id="authPass" type="password" placeholder="${isUp ? 'Minimal 8 karakter' : 'Masukkan password'}" required minlength="${isUp ? 8 : 1}" autocomplete="${isUp ? 'new-password' : 'current-password'}" style="padding-right:66px">
              <button type="button" class="auth-eye" id="authEyeBtn">Lihat</button>
            </div>
          </div>
          <button type="submit" class="auth-submit" id="authSubmitBtn">${isUp ? 'Buat Akun' : 'Login Sekarang'}</button>
        </form>
        <button type="button" class="auth-foot-link" id="authSwitchLink">${isUp ? 'Sudah punya akun? <b>Login</b>' : 'Belum punya akun? <b>Daftar</b>'}</button>
      </div>`;
    back.hidden = false;
    $('#authCloseBtn').onclick = closeSheet;
    back.onclick = e => { if (e.target === back) closeSheet(); };
    $('#tabSignIn').onclick = () => { mode = 'signin'; drawSheet(); };
    $('#tabSignUp').onclick = () => { mode = 'signup'; drawSheet(); };
    $('#authSwitchLink').onclick = () => { mode = isUp ? 'signin' : 'signup'; drawSheet(); };
    $('#authEyeBtn').onclick = () => {
      const inp = $('#authPass');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      $('#authEyeBtn').textContent = show ? 'Tutup' : 'Lihat';
    };

    $('#authGoogleBtn').onclick = async () => {
      const gbtn = $('#authGoogleBtn');
      gbtn.disabled = true;
      try {
        setMsg('');
        const target = isUp ? clerk.client.signUp : clerk.client.signIn;
        await target.authenticateWithRedirect({
          strategy: 'oauth_google',
          redirectUrl: location.origin + '/?sso-callback=1',
          redirectUrlComplete: location.origin + '/'
        });
      } catch (err) {
        gbtn.disabled = false;
        setMsg(mapClerkErr(err));
      }
    };

    $('#authMainForm').onsubmit = async e => {
      e.preventDefault();
      const email = ($('#authEmail')?.value || '').trim();
      const password = $('#authPass')?.value || '';
      const firstName = ($('#authName')?.value || '').trim();
      const btn = $('#authSubmitBtn');
      if (!email || !password) return setMsg('Email dan password wajib diisi.');
      btn.disabled = true;
      btn.textContent = isUp ? 'Mendaftarkan...' : 'Memeriksa...';
      try {
        setMsg('');
        if (isUp) {
          const payload = { emailAddress: email, password };
          if (firstName) payload.firstName = firstName;
          const res = await clerk.client.signUp.create(payload);
          if (res.status === 'complete' && res.createdSessionId) {
            await clerk.setActive({ session: res.createdSessionId });
            closeSheet();
            await bootCloud();
          } else {
            pendingSignUp = res;
            pendingEmail = email;
            await res.prepareEmailAddressVerification({ strategy: 'email_code' });
            step = 'otp';
            drawSheet();
          }
        } else {
          const res = await clerk.client.signIn.create({ identifier: email, password });
          if (res.status === 'complete' && res.createdSessionId) {
            await clerk.setActive({ session: res.createdSessionId });
            closeSheet();
            await bootCloud();
          } else {
            setMsg('Login membutuhkan verifikasi tambahan di akun Clerk kamu.');
          }
        }
      } catch (err) {
        setMsg(mapClerkErr(err));
      } finally {
        if ($('#authSubmitBtn')) {
          $('#authSubmitBtn').disabled = false;
          $('#authSubmitBtn').textContent = isUp ? 'Buat Akun' : 'Login Sekarang';
        }
      }
    };
  };

  drawSheet();
}

function decodeClerkDomain(pk) {
  try {
    const parts = String(pk || '').split('_');
    if (parts.length < 3) return '';
    return atob(parts[2]).replace(/\$$/, '');
  } catch (e) { return ''; }
}
async function loadClerkScript(pk) {
  if (window.Clerk) return window.Clerk;
  const domain = decodeClerkDomain(pk);
  const urls = [
    domain ? `https://${domain}/npm/@clerk/clerk-js@6.50.6/dist/clerk.browser.js` : '',
    'https://cdn.jsdelivr.net/npm/@clerk/clerk-js@6.50.6/dist/clerk.browser.js'
  ].filter(Boolean);
  let lastErr = null;
  for (const url of urls) {
    try {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = url;
        s.async = true;
        s.crossOrigin = 'anonymous';
        s.setAttribute('data-clerk-publishable-key', pk);
        s.onload = () => window.Clerk ? res() : rej(new Error('Clerk global missing'));
        s.onerror = () => rej(new Error('Gagal memuat ' + url));
        document.head.appendChild(s);
      });
      return window.Clerk;
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('Clerk gagal dimuat');
}
async function bootCloud() {
  if (!window.RupipoyCloud || location.protocol === 'file:' || window.PREVIEW) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    cloudMode = 'local';
    toast('Mode offline — data tersimpan di HP');
    return;
  }
  try {
    const cfg = await fetch('/api/config').then(r => r.ok ? r.json() : null).catch(() => null);
    const pk = (cfg?.clerkPublishableKey || '').trim();
    if (!pk) {
      if (!navigator.onLine) { cloudMode = 'local'; toast('Mode offline — data tersimpan di HP'); }
      return;
    }

    const clerk = await loadClerkScript(pk);
    await clerk.load();

    // Complete in-app Google OAuth callback without leaving Rupipoy
    if (location.search.includes('sso-callback=1') || location.search.includes('__clerk')) {
      try {
        await clerk.handleRedirectCallback({
          afterSignInUrl: location.origin + '/',
          afterSignUpUrl: location.origin + '/',
          redirectUrl: location.origin + '/'
        });
      } catch (cbErr) {
        console.warn('OAuth callback:', cbErr?.message || cbErr);
      }
      if (history.replaceState) history.replaceState({}, '', '/');
    }

    if (!clerk.user) {
      showAuthGate(mode => openInAppAuthSheet(clerk, mode));
      clerk.addListener?.(({ user }) => {
        if (user && cloudMode !== 'cloud') location.reload();
      });
      return;
    }

    cloudMode = 'cloud';
    cloudUser = clerk.user;
    window.RupipoyCloud.setTokenGetter(() => clerk.session.getToken());
    const _v = $('#view');
    if (_v && !isAuthScreenOpen()) {
      _v.innerHTML = `<div class="stack" style="padding-top:4px"><div class="rp-skel" style="height:132px"></div><div class="rp-skel" style="height:86px"></div><div class="rp-skel" style="height:64px"></div><div class="rp-skel" style="height:64px"></div></div>`;
    }
    const remoteState = await window.RupipoyCloud.loadState();
    if (remoteState.accessStatus && remoteState.accessStatus !== 'approved') {
      showApprovalGate(remoteState);
      return;
    }
    const gate = $('#authGate'); if (gate) gate.hidden = true;
    const sheet = $('#inAppAuthSheet'); if (sheet) sheet.hidden = true;
    state = { ...defaultState(), ...remoteState };
    if (!Array.isArray(state.wallets) || !state.wallets.length) state.wallets = defaultState().wallets;
    if (!Array.isArray(state.transactions)) state.transactions = [];
    if (!state.budgets || typeof state.budgets !== 'object') state.budgets = {};
    if (!Array.isArray(state.savingsGoals)) state.savingsGoals = [];
    if (!Array.isArray(state.recurringBills)) state.recurringBills = [];
    if (!Array.isArray(state.debts)) state.debts = [];
    if ((!state.profileName || state.profileName === 'Pengguna') && cloudUser?.firstName) {
      state.profileName = cloudUser.firstName;
      cloudCall(() => window.RupipoyCloud.saveProfile({ profileName: cloudUser.firstName }));
    }
    persist();
    render(true);
  } catch (e) {
    console.warn('Cloud boot error:', e?.message || e);
    if (!navigator.onLine || /failed to fetch|gagal memuat|network/i.test(String(e?.message || ''))) {
      cloudMode = 'local';
      render(false);
      toast('Mode offline — data tersimpan di perangkat');
      return;
    }
    showAuthGate(() => location.reload());
    const gate = $('#authGate');
    if (gate && !gate.querySelector('.auth-err')) {
      gate.querySelector('.brimo-dock')?.insertAdjacentHTML('beforeend', `<p class="auth-err">${esc(e?.message || 'Gagal memuat layanan login. Periksa koneksi lalu coba lagi.')}</p>`);
    }
  }
}
bootCloud();

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    const nowIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (typeof TODAY === 'string' && nowIso !== TODAY) location.reload();
  }
});


/* ================= 10. KUNCI PIN 4-6 DIGIT (APP LOCK — FIXED v25) ================= */
async function hashPin(pin) {
  const txt = 'rupipoy_salt_' + pin;
  if (window.crypto?.subtle?.digest) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Safe deterministic fallback if crypto.subtle unavailable
  let h = 2166136261;
  for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 'fb_' + (h >>> 0).toString(16);
}

let pinLastHidden = 0;
let pinKeyHandler = null;

function isAuthScreenOpen() {
  const g = $('#authGate'), s = $('#inAppAuthSheet');
  return Boolean((g && !g.hidden) || (s && !s.hidden));
}

function showPinOverlay({ mode = 'unlock', targetLen = getAppPinLen(), onSuccess } = {}) {
  // Never trap a logged-out user behind PIN lock screen
  if (mode === 'unlock' && isAuthScreenOpen()) return;

  let ov = $('#pinOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'pinOverlay';
    ov.className = 'pin-overlay';
    document.body.appendChild(ov);
  }
  let buf = '';
  let firstPin = '';
  let errText = '';
  let busy = false;
  let step = mode === 'setup' ? 'new' : mode === 'verify' ? 'verify' : 'unlock';
  const len = targetLen;

  const cleanup = () => {
    if (pinKeyHandler) { document.removeEventListener('keydown', pinKeyHandler); pinKeyHandler = null; }
    ov.hidden = true;
  };

  const titleText = () =>
    step === 'new' ? `Buat PIN ${len} Digit`
    : step === 'confirm' ? 'Ulangi PIN Kamu'
    : step === 'verify' ? 'Masukkan PIN Saat Ini'
    : 'Masukkan PIN Rupipoy';

  const subText = () =>
    step === 'new' ? 'Melindungi aplikasi saat dibuka di HP ini'
    : step === 'confirm' ? 'Pastikan kedua PIN sama persis'
    : step === 'verify' ? 'Verifikasi dulu sebelum mengubah PIN'
    : 'Ketuk angka untuk membuka aplikasi';

  const updateDots = () => {
    ov.querySelectorAll('.pin-dot').forEach((d, i) => d.classList.toggle('filled', i < buf.length));
  };

  const showErr = msg => {
    errText = msg;
    const el = $('#pinErr'); if (el) el.textContent = msg;
    const dots = $('#pinDots');
    if (dots) { dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake'); }
  };

  const handleKey = async k => {
    if (busy) return;
    if (k === 'cancel') {
      if (mode === 'setup' || mode === 'verify') cleanup();
      return;
    }
    if (k === 'forgot') {
      if (cloudMode === 'cloud' && window.Clerk && navigator.onLine) {
        if (!await rpConfirm('Untuk mereset PIN dengan aman, kamu akan keluar dari akun dan login ulang. Data cloud tetap aman.', { title: 'Reset PIN?', tone: 'warn', icon: 'shield-alert', confirmText: 'Lanjutkan' })) return;
        busy = true;
        try {
          localStorage.removeItem(PIN_KEY);
          localStorage.removeItem(PIN_LEN_KEY);
          localStorage.removeItem(STORE_KEY);
        } catch {}
        try {
          await window.Clerk.signOut({ redirectUrl: location.origin + '/' });
        } catch {
          location.href = location.origin + '/';
        }
        return;
      }
      if (!navigator.onLine) {
        showErr('Reset PIN butuh koneksi internet untuk verifikasi login ulang.');
        return;
      }
      // Pure local/offline mode without cloud auth: require explicit confirmation phrase to wipe local cache & reset PIN
      const typed = await rpPrompt('Mode lokal: ketik RESET untuk menghapus PIN dan data lokal di perangkat ini.', { title: 'Reset PIN & Data Lokal', tone: 'danger', icon: 'shield-alert', placeholder: 'Ketik RESET', confirmText: 'Reset' });
      if (typed && typed.trim().toUpperCase() === 'RESET') {
        try {
          localStorage.removeItem(PIN_KEY);
          localStorage.removeItem(PIN_LEN_KEY);
          localStorage.removeItem(STORE_KEY);
          localStorage.removeItem(SYNC_Q_KEY);
        } catch {}
        state = defaultState();
        cleanup(); render(); toast('PIN & data lokal telah direset');
      } else if (typed !== null) {
        showErr('Teks konfirmasi salah. Reset dibatalkan.');
      }
      return;
    }
    if (k === 'del') {
      if (buf.length > 0) { buf = buf.slice(0, -1); updateDots(); }
      return;
    }
    if (!/^\d$/.test(k) || buf.length >= len) return;
    errText = '';
    const errEl = $('#pinErr'); if (errEl) errEl.textContent = '';
    buf += k; updateDots();
    if (buf.length < len) return;

    busy = true;
    try {
      if (step === 'new') {
        firstPin = buf; buf = ''; step = 'confirm';
        setTimeout(() => { busy = false; draw(); }, 130);
      } else if (step === 'confirm') {
        if (buf !== firstPin) {
          buf = ''; firstPin = ''; step = 'new';
          showErr('PIN tidak sama, silakan ulangi dari awal.');
          setTimeout(() => { busy = false; draw(); }, 460);
        } else {
          const h = await hashPin(buf);
          try { localStorage.setItem(PIN_KEY, h); localStorage.setItem(PIN_LEN_KEY, String(len)); } catch {}
          cleanup(); busy = false;
          toast(`Kunci PIN ${len} digit aktif`);
          render(); onSuccess?.();
        }
      } else {
        const h = await hashPin(buf);
        let saved = '';
        try { saved = localStorage.getItem(PIN_KEY) || ''; } catch {}
        if (h === saved) {
          cleanup(); busy = false;
          onSuccess?.();
        } else {
          buf = '';
          showErr('PIN salah, silakan coba lagi.');
          setTimeout(() => { busy = false; updateDots(); }, 340);
        }
      }
    } catch {
      busy = false; buf = ''; updateDots();
      showErr('Terjadi kendala saat mengecek PIN.');
    }
  };

  const draw = () => {
    ov.innerHTML = `
      <img class="pin-fox" src="${ASSETS.head}" alt="Rupipoy">
      <div style="margin-bottom:4px">${fox(86, errText ? 'sad' : 'shy')}</div><div class="pin-title">${titleText()}</div>
      <div class="pin-sub">${subText()}</div>
      <div class="pin-err" id="pinErr">${esc(errText)}</div>
      <div class="pin-dots" id="pinDots">${Array.from({ length: len }, (_, i) => `<i class="pin-dot ${i < buf.length ? 'filled' : ''}"></i>`).join('')}</div>
      <div class="pin-pad">
        ${[1,2,3,4,5,6,7,8,9].map(n => `<button type="button" class="pin-key" data-pk="${n}">${n}</button>`).join('')}
        ${mode === 'unlock'
          ? `<button type="button" class="pin-key is-ghost is-muted" data-pk="forgot">Lupa<br>PIN?</button>`
          : `<button type="button" class="pin-key is-ghost" data-pk="cancel">Batal</button>`}
        <button type="button" class="pin-key" data-pk="0">0</button>
        <button type="button" class="pin-key is-ghost" data-pk="del" aria-label="Hapus">⌫</button>
      </div>`;
    ov.hidden = false;
    ov.querySelectorAll('[data-pk]').forEach(btn => {
      btn.onclick = () => { haptic(12); handleKey(btn.dataset.pk); };
    });
  };

  if (pinKeyHandler) document.removeEventListener('keydown', pinKeyHandler);
  pinKeyHandler = e => {
    if (ov.hidden) return;
    if (/^\d$/.test(e.key)) handleKey(e.key);
    else if (e.key === 'Backspace') handleKey('del');
    else if (e.key === 'Escape' && mode !== 'unlock') handleKey('cancel');
  };
  document.addEventListener('keydown', pinKeyHandler);
  draw();
}

function openPinSettings() {
  const active = hasAppPin();
  openPanel('Kunci PIN (App Lock)', `<div class="stack-sm">
    <p class="sm muted">${active ? `PIN ${getAppPinLen()} digit sedang <b>aktif</b>. Aplikasi terkunci otomatis saat dibuka ulang atau ditinggal >30 detik.` : 'Tambahkan PIN 4 atau 6 digit agar aplikasi aman saat HP dipinjam teman.'}</p>
    <div class="flow" style="margin-top:8px">
      <button type="button" class="btn btn-primary tap" id="pinSet4">${active ? 'Ganti ke 4 Digit' : 'Aktifkan 4 Digit'}</button>
      <button type="button" class="btn btn-soft tap" id="pinSet6">${active ? 'Ganti ke 6 Digit' : 'Aktifkan 6 Digit'}</button>
    </div>
    ${active ? `<button type="button" class="btn btn-danger tap" id="pinOffBtn" style="margin-top:6px">Nonaktifkan Kunci PIN</button>` : ''}
  </div>`);
  const goSetup = n => {
    closePanel();
    if (active) {
      showPinOverlay({ mode: 'verify', targetLen: getAppPinLen(), onSuccess: () => showPinOverlay({ mode: 'setup', targetLen: n }) });
    } else {
      showPinOverlay({ mode: 'setup', targetLen: n });
    }
  };
  $('#pinSet4').onclick = () => goSetup(4);
  $('#pinSet6').onclick = () => goSetup(6);
  const offBtn = $('#pinOffBtn');
  if (offBtn) offBtn.onclick = () => {
    closePanel();
    showPinOverlay({
      mode: 'verify', targetLen: getAppPinLen(),
      onSuccess: () => {
        try { localStorage.removeItem(PIN_KEY); localStorage.removeItem(PIN_LEN_KEY); } catch {}
        render(); toast('Kunci PIN dinonaktifkan');
      }
    });
  };
}

// Only trigger lock when user is actually logged in (not on Login/OTP sheet)
setTimeout(() => { if (hasAppPin() && !isAuthScreenOpen()) showPinOverlay({ mode: 'unlock' }); }, 450);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { pinLastHidden = Date.now(); }
  else if (hasAppPin() && !isAuthScreenOpen() && pinLastHidden && (Date.now() - pinLastHidden > 30000)) {
    showPinOverlay({ mode: 'unlock' });
  }
});

/* ================= 11. TAHAP 2: TAGIHAN RUTIN & HUTANG/PIUTANG ================= */
function billDueInfo(b) {
  const paid = b.lastPaidMonth === MONTH;
  if (paid) return { label: 'Lunas ✓', cls: 'tag-ok', paid: true };
  const todayDay = new Date().getDate();
  const diff = b.dueDay - todayDay;
  if (diff < 0) return { label: `Terlambat • Tgl ${b.dueDay}`, cls: 'tag-bad', paid: false };
  if (diff === 0) return { label: 'Jatuh tempo hari ini!', cls: 'tag-bad', paid: false };
  if (diff <= 3) return { label: `H-${diff} • Tgl ${b.dueDay}`, cls: 'tag-warn', paid: false };
  return { label: `Tgl ${b.dueDay}`, cls: '', paid: false };
}

function renderBillsSection() {
  const bills = Array.isArray(state.recurringBills) ? state.recurringBills : [];
  const unpaidList = bills.filter(b => b.lastPaidMonth !== MONTH);
  const unpaidCount = unpaidList.length;
  const paidCount = bills.length - unpaidCount;
  const unpaidTotal = sum(unpaidList, x => x.amount);
  const bPct = bills.length ? pct(paidCount, bills.length) : 0;
  return `
    ${bills.length ? `<section class="suit v46-hero v46-hero-indigo">
      <div class="row between" style="align-items:flex-start">
        <div><p class="sm" style="color:var(--peach)">Sisa tagihan ${MONTH_NAME}</p><p class="display num v46-hero-num">${hidden(unpaidTotal)}</p></div>
        <span class="v46-status-pill ${unpaidCount === 0 ? 'is-ok' : 'is-warn'} num">${paidCount}/${bills.length} lunas</span>
      </div>
      ${bar(bPct, unpaidCount === 0 ? '#6EE7B7' : '#FBBF24')}
      <div class="v46-hero-meta num">
        <span>${unpaidCount === 0 ? 'Semua tagihan bulan ini lunas!' : `${unpaidCount} tagihan menunggu dibayar`}</span>
        <span>${bPct}%</span>
      </div>
    </section>` : ''}
    ${(() => {
      const _calNow = new Date();
      const _yr = _calNow.getFullYear(), _mo = _calNow.getMonth(), _todayD = _calNow.getDate();
      const _daysInMo = new Date(_yr, _mo + 1, 0).getDate();
      const _firstWd = (new Date(_yr, _mo, 1).getDay() + 6) % 7; // Mon=0..Sun=6
      const _unpaidDays = new Set(bills.filter(b => b.lastPaidMonth !== MONTH).map(b => Number(b.dueDay)));
      const _paidDays = new Set(bills.filter(b => b.lastPaidMonth === MONTH).map(b => Number(b.dueDay)));
      const _txDays = new Set(state.transactions.filter(t => String(t.date || '').startsWith(MONTH)).map(t => Number(String(t.date).slice(8, 10))));
      const _cells = Array(_firstWd).fill('<span class="v50-cal-empty"></span>');
      for (let d = 1; d <= _daysInMo; d++) {
        const cls = [d === _todayD ? 'is-today' : '', _unpaidDays.has(d) ? 'has-due' : '', _paidDays.has(d) ? 'has-paid' : '', _txDays.has(d) ? 'has-tx' : ''].filter(Boolean).join(' ');
        _cells.push(`<span class="v50-cal-day num ${cls}">${d}</span>`);
      }
      return `<section class="card v50-cal-card">
        <div class="row between" style="margin-bottom:8px"><h2 class="h" style="font-size:15px">Kalender Keuangan</h2><span class="xs muted" style="font-weight:700">${MONTH_NAME} ${_yr}</span></div>
        <div class="v50-cal-wk">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(w => `<span>${w}</span>`).join('')}</div>
        <div class="v50-cal-grid">${_cells.join('')}</div>
        <div class="v50-cal-leg"><span><i class="d-due"></i>Jatuh tempo</span><span><i class="d-paid"></i>Lunas</span><span><i class="d-tx"></i>Transaksi</span></div>
      </section>`;
    })()}
    <div class="row between" style="margin-top:4px">
      <h2 class="h">Jadwal tagihan <span class="xs muted num" style="font-weight:700">(${bills.length})</span></h2>
      <button class="btn btn-sm btn-primary tap" data-action="add-bill">${icon('plus')} Tagihan</button>
    </div>
    <div class="cards v46-stagger">${bills.map(b => {
      const info = billDueInfo(b);
      const diff = b.dueDay - new Date().getDate();
      const urg = !info.paid && diff < 0 ? 'is-late' : (!info.paid && diff <= 3 ? 'is-soon' : '');
      const w = state.wallets.find(x => x.id === b.walletId);
      return `<div class="card stack-sm bill-card ${urg}">
        <div class="row">
          ${tile('bills', info.paid ? 'mint' : 'rose')}
          <div class="grow" style="min-width:0">
            <p style="font-weight:800">${esc(b.name)}</p>
            <p class="xs muted num">${hidden(b.amount)}${w ? ' • ' + esc(w.name) : ''}</p>
          </div>
          <span class="tag ${info.cls}">${info.label}</span>
        </div>
        <div class="flow">
          ${info.paid
            ? `<button type="button" class="btn btn-sm btn-soft" disabled>Sudah dibayar bulan ini</button>`
            : `<button type="button" class="btn btn-sm btn-primary tap" data-action="pay-bill" data-id="${esc(b.id)}">Bayar &amp; Catat</button>`}
          <button type="button" class="btn btn-sm btn-soft tap" data-action="del-bill" data-id="${esc(b.id)}" style="flex:0 0 auto;padding:0 14px">Hapus</button>
        </div>
      </div>`;
    }).join('') || emptyState('Belum ada jadwal tagihan rutin (misal Kost, WiFi, Kuota).', '+ Tambah tagihan', 'add-bill')}</div>`;
}

function openBillModal() {
  const walletOpts = state.wallets.map(w => `<option value="${esc(w.id)}">${esc(w.name)}</option>`).join('');
  openPanel('Tambah tagihan rutin', `<form id="billForm" class="stack-sm">
    <label class="field"><span>Nama tagihan</span><input id="billName" required maxlength="40" placeholder="Contoh: Bayar Kost / Kuota XL"></label>
    <label class="field"><span>Nominal (Rp)</span><input id="billAmt" type="number" inputmode="numeric" required min="1" placeholder="Contoh: 700000"></label>
    <label class="field"><span>Jatuh tempo tiap tanggal (1–31)</span><input id="billDay" type="number" inputmode="numeric" required min="1" max="31" value="1"></label>
    <label class="field"><span>Bayar dari dompet</span><select id="billWallet">${walletOpts}</select></label>
    <button type="submit" class="btn btn-primary tap" style="margin-top:6px">Simpan tagihan</button>
  </form>`);
  $('#billForm').onsubmit = e => {
    e.preventDefault();
    const name = $('#billName').value.trim();
    const amount = Math.round(+$('#billAmt').value || 0);
    const dueDay = Math.min(31, Math.max(1, Math.round(+$('#billDay').value || 1)));
    const walletId = $('#billWallet').value || state.wallets[0]?.id;
    if (!name || amount <= 0 || !walletId) return toast('Lengkapi data tagihan');
    if (!Array.isArray(state.recurringBills)) state.recurringBills = [];
    const newBill = { id: 'b_' + Date.now(), name, amount, dueDay, walletId, categoryId: 'bills', lastPaidMonth: null }; state.recurringBills.push(newBill); cloudCall(() => window.RupipoyCloud.saveBill(newBill));
    persist(); closePanel(); render(); toast('Tagihan rutin disimpan');
  };
}

async function payBill(id) {
  const b = (state.recurringBills || []).find(x => String(x.id) === String(id));
  if (!b) return;
  if (!await rpConfirm(`Tandai "${b.name}" (${rp(b.amount)}) sebagai lunas dan catat sebagai pengeluaran?`, { title: 'Bayar Tagihan', tone: 'ok', icon: 'check-circle-2', confirmText: 'Tandai Lunas' })) return;
  b.lastPaidMonth = MONTH;
  cloudCall(() => window.RupipoyCloud.updateBill(b.id, MONTH));
  addTx({ type: 'expense', desc: b.name, amount: b.amount, walletId: b.walletId, categoryId: 'bills', source: 'Tagihan Rutin', date: TODAY, time: nowTime() });
  persist(); render(); toast('Tagihan lunas & tercatat!');
}

async function deleteBill(id) {
  if (!await rpConfirm('Jadwal tagihan rutin ini akan dihapus dari daftar.', { title: 'Hapus Tagihan?', tone: 'danger', confirmText: 'Hapus' })) return;
  state.recurringBills = (state.recurringBills || []).filter(x => String(x.id) !== String(id)); cloudCall(() => window.RupipoyCloud.deleteBill(id));
  persist(); render(); toast('Tagihan dihapus');
}

function normalizeWaPhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('0')) d = '62' + d.slice(1);
  return d;
}

function renderDebtsSection(inPanel = false) {
  const tab = ui.debtTab === 'hutang' ? 'hutang' : 'piutang';
  const all = Array.isArray(state.debts) ? state.debts : [];
  const openPiutang = sum(all.filter(d => d.kind === 'piutang' && d.status !== 'paid'), d => d.amount);
  const openHutang = sum(all.filter(d => d.kind === 'hutang' && d.status !== 'paid'), d => d.amount);
  const list = all.filter(d => d.kind === tab).sort((a, b) => (a.status === 'paid') - (b.status === 'paid'));

  return `
    ${inPanel ? '' : `<div class="row between" style="margin-top:10px"><h2 class="h">Hutang &amp; piutang</h2><button class="btn btn-sm btn-soft tap" data-action="add-debt">${icon('plus')} Catat</button></div>`}
    <div class="debt-summary v46-debt-hero num">
      <div class="is-in"><small>↙ Teman pinjam</small><b>${hidden(openPiutang)}</b></div>
      <i class="div"></i>
      <div class="is-out"><small>↗ Saya pinjam</small><b>${hidden(openHutang)}</b></div>
    </div>
    ${(openPiutang > 0 || openHutang > 0) ? `<div class="debt-net num" style="color:var(--ink);border-top:0;background:var(--sunken);padding:7px 12px;border-radius:10px;margin-top:0">Saldo bersih: <b class="${openPiutang - openHutang >= 0 ? 'pos' : 'neg'}">${state.hideBalance ? '••••' : `${openPiutang - openHutang >= 0 ? '+' : '-'}${rp(Math.abs(openPiutang - openHutang))}`}</b></div>` : ''}
    <div class="debt-tabs" role="tablist">
      <button type="button" data-action="debt-tab" data-id="piutang" aria-pressed="${tab === 'piutang'}">Teman pinjam (${all.filter(d => d.kind === 'piutang' && d.status !== 'paid').length})</button>
      <button type="button" data-action="debt-tab" data-id="hutang" aria-pressed="${tab === 'hutang'}">Saya pinjam (${all.filter(d => d.kind === 'hutang' && d.status !== 'paid').length})</button>
    </div>
    ${list.length ? `<div class="card debt-list-wrap">${list.map(d => {
      const paid = d.status === 'paid';
      const initial = esc((d.person || '?').trim()[0].toUpperCase());
      const waPhone = normalizeWaPhone(d.phone);
      const dueTxt = d.dueDate ? shortDate(d.dueDate) : '';
      const waMsg = encodeURIComponent(`Halo ${d.person}, izin mengingatkan secara santai soal catatan ${d.kind === 'piutang' ? 'pinjaman' : 'pembayaran'} sebesar ${rp(d.amount)}${dueTxt ? ' (jatuh tempo ' + dueTxt + ')' : ''}. Terima kasih banyak ya!`);
      const waHref = waPhone ? `https://wa.me/${waPhone}?text=${waMsg}` : `https://wa.me/?text=${waMsg}`;
      return `<div>
        <div class="debt-row">
          <div class="debt-av ${paid ? 'paid' : d.kind}">${initial}</div>
          <div class="debt-meta">
            <p>${esc(d.person)}</p>
            <span>${[dueTxt ? 'Tempo ' + esc(dueTxt) : '', d.note ? esc(d.note) : ''].filter(Boolean).join(' • ') || (paid ? 'Sudah lunas' : 'Belum ada catatan')}</span>
          </div>
          <div class="debt-right">
            <b class="num">${hidden(d.amount)}</b>
            <span class="tag ${paid ? 'tag-ok' : 'tag-warn'}" style="margin-top:3px">${paid ? 'Lunas ✓' : 'Belum'}</span>
          </div>
        </div>
        <div class="debt-acts">
          ${!paid ? `<button type="button" class="debt-chip tap" data-action="cicil-debt" data-id="${esc(d.id)}">Cicil</button><button type="button" class="debt-chip pri tap" data-action="settle-debt" data-id="${esc(d.id)}">Lunas</button>` : ''}
          ${!paid && tab === 'piutang' ? `<a class="debt-chip wa tap" href="${waHref}" target="_blank" rel="noopener">WA</a>` : ''}
          <button type="button" class="debt-chip del tap" data-action="del-debt" data-id="${esc(d.id)}" aria-label="Hapus">Hapus</button>
        </div>
      </div>`;
    }).join('')}</div>` : emptyState(tab === 'piutang' ? 'Belum ada catatan teman yang meminjam uang.' : 'Belum ada catatan hutang.', tab === 'piutang' ? '+ Catat piutang' : '+ Catat hutang', 'add-debt')}`;
}

function openDebtsPanel() {
  openPanel('Hutang & piutang', `<div class="stack-sm" id="debtsPanelBody">${renderDebtsSection(true)}</div>`, {
    tall: true,
    extra: `<button type="button" class="btn btn-sm btn-primary tap" data-action="add-debt" style="height:34px;padding:0 12px">${icon('plus')} Catat</button>`
  });
}

function openDebtModal() {
  openPanel('Catat hutang / piutang', `<form id="debtForm" class="stack-sm">
    <label class="field"><span>Jenis</span><select id="debtKind"><option value="piutang">Teman pinjam uang saya (Piutang)</option><option value="hutang">Saya pinjam uang teman (Hutang)</option></select></label>
    <label class="field"><span>Nama orang</span><input id="debtPerson" required maxlength="40" placeholder="Contoh: Budi"></label>
    <label class="field"><span>Nominal (Rp)</span><input id="debtAmt" type="number" inputmode="numeric" required min="1" placeholder="Contoh: 150000"></label>
    <label class="field"><span>No. WhatsApp (opsional)</span><input id="debtPhone" type="tel" inputmode="tel" maxlength="20" placeholder="Contoh: 081234567890"></label>
    <label class="field"><span>Tanggal jatuh tempo (opsional)</span><input id="debtDue" type="date"></label>
    <label class="field"><span>Catatan singkat (opsional)</span><input id="debtNote" maxlength="60" placeholder="Contoh: Patungan makan / ongkos"></label>
    <button type="submit" class="btn btn-primary tap" style="margin-top:6px">Simpan catatan</button>
  </form>`);
  $('#debtKind').value = ui.debtTab === 'hutang' ? 'hutang' : 'piutang';
  $('#debtForm').onsubmit = e => {
    e.preventDefault();
    const kind = $('#debtKind').value === 'hutang' ? 'hutang' : 'piutang';
    const person = $('#debtPerson').value.trim();
    const amount = Math.round(+$('#debtAmt').value || 0);
    if (!person || amount <= 0) return toast('Isi nama dan nominal yang valid');
    if (!Array.isArray(state.debts)) state.debts = [];
    const newDebt = {
      id: 'd_' + Date.now(), kind, person, amount,
      phone: $('#debtPhone').value.trim(),
      dueDate: $('#debtDue').value || '',
      note: $('#debtNote').value.trim(),
      status: 'open'
    };
    state.debts.push(newDebt);
    cloudCall(() => window.RupipoyCloud.saveDebt(newDebt));
    ui.debtTab = kind;
    persist(); closePanel(); render(); toast('Catatan disimpan');
  };
}

async function settleDebt(id) {
  const d = (state.debts || []).find(x => String(x.id) === String(id));
  if (!d) return;
  const recordTx = await rpConfirm(`Tandai catatan ${d.person} (${rp(d.amount)}) lunas dan ikut catat ke saldo ${state.wallets[0]?.name || 'dompet utama'}?`, { title: 'Lunasi Catatan', tone: 'ok', icon: 'check-circle-2', confirmText: 'Ya, Lunas' });
  if (!recordTx) return;
  d.status = 'paid';
  cloudCall(() => window.RupipoyCloud.updateDebt(d.id, 'paid'));
  if (state.wallets[0]?.id) {
    addTx({
      type: d.kind === 'piutang' ? 'income' : 'expense',
      desc: d.kind === 'piutang' ? `Pelunasan ${d.person}` : `Bayar hutang ${d.person}`,
      amount: d.amount, walletId: state.wallets[0].id,
      categoryId: d.kind === 'piutang' ? 'salary' : 'daily',
      source: 'Hutang/Piutang', date: TODAY, time: nowTime()
    });
  }
  persist(); render(); toast('Ditandai lunas!');
}

async function deleteDebt(id) {
  if (!await rpConfirm('Catatan hutang/piutang ini akan dihapus permanen.', { title: 'Hapus Catatan?', tone: 'danger', confirmText: 'Hapus' })) return;
  state.debts = (state.debts || []).filter(x => String(x.id) !== String(id)); cloudCall(() => window.RupipoyCloud.deleteDebt(id));
  persist(); render(); toast('Catatan dihapus');
}



window.addEventListener('offline', () => toast('Kamu sedang offline — pencatatan lokal tetap aktif'));
window.addEventListener('online', () => { if (cloudMode === 'local') toast('Koneksi kembali! Muat ulang untuk sinkronisasi cloud.'); });

/* ================= 12. OFFLINE AUTO-SYNC QUEUE ================= */
function enqueueOfflineTx(payload) {
  const q = loadSyncQueue();
  q.push({ payload, queuedAt: Date.now() });
  saveSyncQueue(q);
}
let flushingQueue = false;
async function flushSyncQueue() {
  if (flushingQueue || !cloudOk() || !navigator.onLine) return 0;
  const q = loadSyncQueue();
  if (!q.length) return 0;
  flushingQueue = true;
  const left = [];
  let okCount = 0;
  for (const item of q) {
    try {
      await window.RupipoyCloud.addTransaction(item.payload);
      okCount++;
    } catch {
      left.push(item);
    }
  }
  saveSyncQueue(left);
  flushingQueue = false;
  if (okCount > 0) {
    toast(`${okCount} transaksi offline berhasil disinkronkan!`);
    if (state.nav === 'profil') render();
  }
  return okCount;
}


async function handleDeleteAccount() {
  if (!cloudOk()) return toast('Fitur hapus akun khusus akun cloud.');
  const typed = await rpPrompt('Seluruh transaksi, dompet, budget, tagihan, dan foto struk kamu akan dihapus PERMANEN.\nKetik HAPUS untuk melanjutkan.', { title: 'Hapus Akun Permanen', tone: 'danger', icon: 'trash-2', placeholder: 'Ketik HAPUS', confirmText: 'Hapus Akun' });
  if (!typed || typed.trim().toUpperCase() !== 'HAPUS') {
    if (typed !== null) toast('Dibatalkan — teks konfirmasi tidak sesuai');
    return;
  }
  try {
    toast('Menghapus data akun...');
    await window.RupipoyCloud.deleteAccount();
    try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(PIN_KEY); localStorage.removeItem(PIN_LEN_KEY); localStorage.removeItem(SYNC_Q_KEY); } catch {}
    if (window.Clerk) await window.Clerk.signOut({ redirectUrl: location.origin + '/' });
    else location.href = location.origin + '/';
  } catch (e) {
    toast('Gagal menghapus akun. Coba lagi.');
  }
}

async function loadMoreTransactions() {
  if (!cloudOk() || !state.transactions.length) return toast('Tidak ada data tambahan.');
  const oldest = Math.min(...state.transactions.map(t => Number(t.id) || Infinity));
  if (!Number.isFinite(oldest)) return;
  try {
    const res = await window.RupipoyCloud.listTransactionsMore(oldest, 100);
    const items = Array.isArray(res?.transactions) ? res.transactions : [];
    const seen = new Set(state.transactions.map(t => String(t.id)));
    let added = 0;
    for (const it of items) {
      if (!seen.has(String(it.id))) { state.transactions.push(it); added++; }
    }
    state.hasMoreTx = !!res?.hasMore;
    persist(); drawList();
    toast(added ? `${added} transaksi lama dimuat` : 'Semua riwayat sudah ditampilkan');
  } catch {
    toast('Gagal memuat riwayat lama.');
  }
}


/* --- Premium 3D Tilt & Glare for Wallet Cards (v39) --- */
(function initWallet3D() {
  if (typeof window === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  let activeCard = null;
  const resetCard = el => {
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-o', '0');
  };
  document.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.wallet-card');
    if (card !== activeCard) { resetCard(activeCard); activeCard = card; }
    if (!card) return;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    const rx = ((0.5 - py) * 14).toFixed(2);
    const ry = ((px - 0.5) * 16).toFixed(2);
    card.classList.add('is-tilting');
    card.style.setProperty('--rx', rx + 'deg');
    card.style.setProperty('--ry', ry + 'deg');
    card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    card.style.setProperty('--glare-o', '1');
  }, { passive: true });
  document.addEventListener('pointerup', () => resetCard(activeCard), { passive: true });
  document.addEventListener('pointercancel', () => resetCard(activeCard), { passive: true });
  document.addEventListener('pointerleave', () => resetCard(activeCard), { passive: true });
})();

if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1'))navigator.serviceWorker.register('/sw.js').catch(()=>{});

document.querySelectorAll('[data-mascot]').forEach(i => i.src = (window.V52_ICONS && V52_ICONS.appIcon) || ASSETS.head);
(function applyV52NavIcons(){
  if (!window.V52_ICONS) return;
  document.querySelectorAll('[data-bicon]').forEach(el => {
    const k = el.dataset.bicon;
    const key = k === 'mic' ? 'voice' : k;
    if (V52_ICONS[key]) el.innerHTML = `<img class="v52-ic-img v52-nav-ic" src="${V52_ICONS[key]}" alt="">`;
  });
})();
