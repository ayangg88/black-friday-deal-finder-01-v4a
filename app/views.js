// PriceLedger Ultra: page templates. One function per page; every value escaped.
import { STORES, CATS, VERDICTS, SOURCES, CHECK_DAY, VERDICT_NOTE, storeLink } from './deals.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => '$' + n.toLocaleString('en-US');
export const off = (d) => Math.round((1 - d[4] / d[5]) * 100);
export const save = (d) => d[5] - d[4];
export const dealId = (d) => `${d[0]}-${d[2]}`;
export const titleOf = (d) => d[1];
export const storeOf = (d) => STORES[d[2]];

function badge(d) {
  return `<span class="v v${d[6]}">${VERDICTS[d[6]]}</span>`;
}

export function dealRow(d) {
  return `<tr><td>${badge(d)}</td><td class="t"><a href="#/deal/${dealId(d)}">${esc(d[1])}</a> <span class="m">${CATS[d[3]]} · 28 Nov ${esc(d[7])} WIB · ${esc(SOURCES[d[8]])}</span></td><td>${esc(STORES[d[2]])}</td><td class="n b">${usd(d[4])}</td><td class="n"><s>${usd(d[5])}</s></td><td class="n b">−${off(d)}%</td><td class="n">${usd(save(d))}</td><td><a class="shop" href="${esc(storeLink(d[2], d[1]))}" target="_blank" rel="noopener">Shop →</a></td></tr>`;
}

export function dealRows(deals) {
  return deals.length ? deals.map(dealRow).join('') : '<tr><td colspan="8" class="none">No deal matches — clear the search or a filter.</td></tr>';
}

export function statsStrip(s) {
  return `<p class="stats"><b>${s.n} deals</b> · <b class="g">${s.low} NEW LOW</b> · ${s.stores} stores · <b>${s.show} showdowns</b> · avg −${s.avg}% · total saved <b>${usd(s.save)}</b> · deepest −${s.deep}%</p>`;
}

export function toolbar(state) {
  const opt = (list, cur, all) => `<option value="-1"${cur < 0 ? ' selected' : ''}>${all}</option>` + list.map((x, i) => `<option value="${i}"${cur === i ? ' selected' : ''}>${esc(x)}</option>`).join('');
  return `<div class="bar"><input id="q" type="search" placeholder="Search ${state.total} deals — try “OLED”, “Dyson”, “LEGO”…" value="${esc(state.q)}" aria-label="Search deals"><select id="fcat" aria-label="Category">${opt(CATS, state.cat, 'All categories')}</select><select id="fstore" aria-label="Store">${opt(STORES, state.store, 'All stores')}</select><select id="fmin" aria-label="Minimum discount"><option value="0">Any discount</option><option value="20"${state.min === 20 ? ' selected' : ''}>20%+ off</option><option value="35"${state.min === 35 ? ' selected' : ''}>35%+ off</option><option value="50"${state.min === 50 ? ' selected' : ''}>50%+ off</option></select><select id="fsort" aria-label="Sort"><option value="best"${state.sort === 'best' ? ' selected' : ''}>Best first</option><option value="pct"${state.sort === 'pct' ? ' selected' : ''}>Biggest %</option><option value="save"${state.sort === 'save' ? ' selected' : ''}>Biggest saving</option><option value="low"${state.sort === 'low' ? ' selected' : ''}>Lowest price</option></select><span id="count" class="count"></span></div>`;
}

export function showdownStrip(groups) {
  const cards = groups.slice(0, 3).map((g) => {
    const best = g.reduce((a, b) => (b[4] < a[4] ? b : a));
    const worst = g.reduce((a, b) => (b[4] > a[4] ? b : a));
    const tie = best[4] === worst[4];
    const line = tie ? `${usd(best[4])} everywhere — tie` : `${usd(best[4])} at ${esc(STORES[best[2]])} beats ${usd(worst[4])} by ${usd(worst[4] - best[4])}`;
    return `<a class="sd" href="#/showdowns"><b>${esc(g[0][1])}</b><span>${line}</span></a>`;
  }).join('');
  return `<div class="sds"><span class="sdh">CROSS-STORE&nbsp;WINNERS</span>${cards}<a class="sd more" href="#/showdowns"><b>All 16 showdowns →</b><span>same product, every store</span></a></div>`;
}

export function listPage(state, s, groups) {
  return `${statsStrip(s)}${toolbar(state)}${showdownStrip(groups)}<p class="colnote">Every row: product, store, sale price, usual price, discount, saving, store link, and the time + source the price was checked.</p><table class="board"><thead><tr><th>Verdict</th><th>Deal</th><th>Store</th><th class="n">Sale</th><th class="n">Usual</th><th class="n">Off</th><th class="n">You save</th><th></th></tr></thead><tbody id="rows"></tbody></table><p class="foot">Every price checked ${CHECK_DAY} (WIB) against live roundups — The Shortcut, CNN Underscored, PopSci, Yahoo Shopping, Tom's Guide, NY Post, WalletHub. “Usual” is the real list price; FAKE SALE flags an inflated “was”. Store links open the store's search for that product.</p>`;
}

export function detailPage(d, siblings) {
  const sib = siblings.filter((x) => x !== d).map((x) => `<tr><td>${esc(STORES[x[2]])}</td><td class="n b">${usd(x[4])}</td><td class="n"><s>${usd(x[5])}</s></td><td class="n b">−${off(x)}%</td><td>${badge(x)}</td><td><a class="shop" href="${esc(storeLink(x[2], x[1]))}" target="_blank" rel="noopener">Shop →</a></td></tr>`).join('');
  return `<p class="back"><a href="#/">← All deals</a></p><h1>${esc(d[1])}</h1><div class="detail"><div class="price"><div class="big">${usd(d[4])}</div><div>usually <s>${usd(d[5])}</s> · <b>−${off(d)}% · save ${usd(save(d))}</b></div><div class="m">at ${esc(STORES[d[2]])} · checked ${CHECK_DAY} ${esc(d[7])} WIB · read in ${esc(SOURCES[d[8]])}</div><p><a class="buy" href="${esc(storeLink(d[2], d[1]))}" target="_blank" rel="noopener">Shop at ${esc(STORES[d[2]])} →</a></p></div><div class="why"><div>${badge(d)}</div><p>${VERDICT_NOTE[d[6]]}</p>${d[6] === 4 ? `<p><b>Caught out:</b> the store claims “was $219”, but this speaker's real list price is $80 — at $84 it is not a deal at all.</p>` : ''}<p class="m">Category ${CATS[d[3]]} · ${esc(d[1])} · ${esc(STORES[d[2]])}</p></div></div>${sib ? `<h2>Same product, other stores</h2><table><thead><tr><th>Store</th><th class="n">Sale</th><th class="n">Usual</th><th class="n">Off</th><th>Verdict</th><th></th></tr></thead><tbody>${sib}</tbody></table>` : `<p class="m">No other store in this board lists this exact product — its price stands alone.</p>`}<h2>How to read a verdict</h2><p class="legend">${VERDICTS.map((v, i) => `<span class="v v${i}">${v}</span> ${VERDICT_NOTE[i]}`).join('<br>')}</p>`;
}

export function showdownsPage(groups) {
  const rows = groups.map((g) => {
    const best = g.reduce((a, b) => (b[4] < a[4] ? b : a));
    const worst = g.reduce((a, b) => (b[4] > a[4] ? b : a));
    const others = g.map((x) => `${esc(STORES[x[2]])} ${usd(x[4])}`).join(' · ');
    const verdict = best[4] === worst[4] ? 'Tie — same price everywhere' : `Best: ${esc(STORES[best[2]])} ${usd(best[4])} — beats worst by ${usd(worst[4] - best[4])}`;
    return `<tr><td class="tw"><a href="#/deal/${dealId(best)}">${esc(g[0][1])}</a></td><td>${others}</td><td class="b">${verdict}</td></tr>`;
  }).join('');
  return `<p class="back"><a href="#/">← All deals</a></p><h1>Cross-store showdowns</h1><p class="sub">The same product at two or three stores, priced side by side — so a “deal” at one store can't hide a cheaper price at another. ${groups.length} products compared.</p><table><thead><tr><th>Product</th><th>Price at each store</th><th>Winner</th></tr></thead><tbody>${rows}</tbody></table>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
