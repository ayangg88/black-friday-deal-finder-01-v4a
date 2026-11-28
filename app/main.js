// PriceLedger Ultra: routes, filters and rendering. Deals load after first paint
// (dynamic import), so the first load stays small; the table renders once they arrive.
//
//   #/                 the board, best deals first
//   #/showdowns        same product, every store
//   #/deal/<key>-<n>   one deal, with its cross-store prices
//   #/f/<cat>          the board filtered to one category
//   #/q/<words>        the board with a search filled in
import { listPage, detailPage, showdownsPage, missingPage, dealRows, off, save, dealId } from './views.js';

const app = document.getElementById('app');
let DEALS = null, MOD = null;

const state = { q: '', cat: -1, store: -1, min: 0, sort: 'best' };

function groupsOf(deals) {
  const by = new Map();
  for (const d of deals) {
    if (!by.has(d[0])) by.set(d[0], []);
    by.get(d[0]).push(d);
  }
  return [...by.values()].filter((g) => g.length > 1).sort((a, b) => (b[0][5] - b[0][4]) - (a[0][5] - a[0][4]));
}

function boardStats(deals) {
  const low = deals.filter((d) => d[6] === 0).length;
  const avg = Math.round(deals.reduce((s, d) => s + (1 - d[4] / d[5]), 0) / deals.length * 100);
  return { n: deals.length, low, stores: new Set(deals.map((d) => d[2])).size, show: groupsOf(deals).length, avg, save: deals.reduce((s, d) => s + (d[5] - d[4]), 0), deep: Math.round(Math.max(...deals.map((d) => 1 - d[4] / d[5])) * 100) };
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let out = DEALS.filter((d) =>
    (state.cat < 0 || d[3] === state.cat) &&
    (state.store < 0 || d[2] === state.store) &&
    off(d) >= state.min &&
    (q === '' || `${d[1]} ${MOD.STORES[d[2]]} ${MOD.CATS[d[3]]}`.toLowerCase().includes(q)));
  const rank = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 };
  const by = {
    best: (a, b) => rank[a[6]] - rank[b[6]] || off(b) - off(a),
    pct: (a, b) => off(b) - off(a),
    save: (a, b) => save(b) - save(a),
    low: (a, b) => a[4] - b[4],
  };
  return out.sort(by[state.sort]);
}

function paintRows() {
  const rows = filtered();
  const body = document.getElementById('rows');
  if (body) body.innerHTML = dealRows(rows);
  const count = document.getElementById('count');
  if (count) count.textContent = `Showing ${rows.length} of ${DEALS.length}`;
}

function wireToolbar() {
  const q = document.getElementById('q');
  q.addEventListener('input', () => { state.q = q.value; paintRows(); });
  const bind = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', () => { state[key] = Number(el.value) || el.value; paintRows(); });
  };
  bind('fcat', 'cat'); bind('fstore', 'store'); bind('fmin', 'min'); bind('fsort', 'sort');
}

function render() {
  window.__shotReady = false;
  if (!DEALS) { app.innerHTML = '<p class="loading">Loading the checked board…</p>'; return; }
  const hash = location.hash || '#/';
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = DEALS.find((d) => dealId(d) === decodeURIComponent(dealMatch[1]));
    document.title = found ? `${found[1]} — PriceLedger Ultra` : 'Not found — PriceLedger Ultra';
    app.innerHTML = found ? detailPage(found, DEALS.filter((d) => d[0] === found[0])) : missingPage();
  } else if (hash.startsWith('#/showdowns')) {
    document.title = 'Cross-store showdowns — PriceLedger Ultra';
    app.innerHTML = showdownsPage(groupsOf(DEALS));
  } else {
    const catMatch = hash.match(/^#\/f\/(\d+)/);
    const qMatch = hash.match(/^#\/q\/(.+)/);
    if (catMatch) state.cat = Number(catMatch[1]);
    if (qMatch) state.q = decodeURIComponent(qMatch[1]);
    document.title = 'PriceLedger Ultra — Black Friday 2026';
    app.innerHTML = listPage({ ...state, total: DEALS.length }, boardStats(DEALS), groupsOf(DEALS));
    wireToolbar();
    paintRows();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
import('./deals.js').then((m) => { MOD = m; DEALS = m.DEALS; render(); });
render();
