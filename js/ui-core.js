/* ============ UI CORE — icons, chart helpers, screen renderer, delegated prototype actions ============ */
(() => {
  'use strict';
  const { L } = window.A;
  const P = {
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', check: '<path d="m5 12 5 5 9-10"/>', chev: '<path d="m9 6 6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', back: '<path d="m15 6-6 6 6 6"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', send: '<path d="m4 12 16-8-6 16-3-7z"/>', map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c2-5 5-8 9-10"/>',
    spark: '<path d="M12 3c.6 5 4 8.400 9 9-5 .6-8.400 4-9 9-.6-5-4-8.400-9-9 5-.6 8.400-4 9-9Z"/>', layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="1.500"/><rect x="14" y="3" width="7" height="7" rx="1.500"/><rect x="3" y="14" width="7" height="7" rx="1.500"/><rect x="14" y="14" width="7" height="7" rx="1.500"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', heart: '<path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.500A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11Z"/>', flame: '<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10Z"/>',
    moon: '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    alert: '<path d="M12 3 2 20h20zM12 10v4M12 17v.5"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    share: '<path d="M12 16V4M7 9l5-5 5 5M5 14v5h14v-5"/>', bag: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>', play: '<path d="M7 4v16l13-8z"/>', pause: '<path d="M8 5v14M16 5v14"/>', filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    more: '<circle cx="5" cy="12" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="19" cy="12" r="1.200"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/>',
    route: '<circle cx="6" cy="19" r="2.500"/><circle cx="18" cy="5" r="2.500"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>', access: '<circle cx="12" cy="4.500" r="1.800"/><path d="M5 8.500l7 1.500 7-1.500M12 10v5l-3 6M12 15l3 6"/>', camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="14" r="3.500"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/>', tree: '<path d="M12 21v-6M7 15a5 5 0 1 1 3-9 4 4 0 0 1 7 3 4 4 0 0 1-2 6z"/>', cursor: '<path d="m5 3 14 7-6 2-2 6z"/>', drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2 20a7 7 0 0 1 14 0M16 4.500a3.500 3.500 0 0 1 0 7M18 14a7 7 0 0 1 4 6"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.500a10 10 0 0 1 14 0M8.500 16a5 5 0 0 1 7 0"/>',
  };
  const ic = (n, s = 18, w = 1.8) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  const sb = (cl = '') => `<div class="u-sb ${cl}"><b>9:41</b><span><svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx=".8"/><rect x="4.500" y="4.500" width="3" height="6.500" rx=".8"/><rect x="9" y="2" width="3" height="9" rx=".8"/><rect x="13.500" y="0" width="3" height="11" rx=".8"/></svg><svg width="25" height="12" viewBox="0 0 25 12" fill="none" stroke="currentColor"><rect x=".5" y=".5" width="21" height="11" rx="3.500" opacity=".5"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" stroke="none"/><path d="M23 4v4" stroke-linecap="round" opacity=".6"/></svg></span></div>`;
  const tabs = (items, active, extra = '') => `<div class="u-tab">${items.map(([id, ico, lb]) => `<button data-go="${id}" class="${id === active ? 'on' : ''}" aria-label="${lb}">${ic(ico, 22)}<span>${lb}</span></button>`).join('')}</div>`;
  const ring = (pct, size = 120, sw = 10, col = 'var(--u-ac)', track = 'var(--u-line)') => { const r = (size - sw) / 2, c = 2 * Math.PI * r; return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c * pct / 100} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };
  const smooth = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const curve = (pts) => { let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2; d += `C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`; } return d; };
  const line = (data, w, h, col = 'var(--u-ac)', fill = true, sw = 2.2) => { const mx = Math.max(...data), mn = Math.min(...data), pts = data.map((v, i) => [i / (data.length - 1) * w, h - 4 - (v - mn) / ((mx - mn) || 1) * (h - 8)]); const d = curve(pts); const id = 'g' + Math.random().toString(36).slice(2, 7); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${fill ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${w} ${h}L0 ${h}Z" fill="url(#${id})"/>` : ''}<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/></svg>`; };
  const bars = (data, w, h, col = 'var(--u-ac)', gap = 6, hi = -1) => { const bw = (w - gap * (data.length - 1)) / data.length, mx = Math.max(...data); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${data.map((v, i) => { const bh = Math.max(3, v / mx * (h - 2)); return `<rect x="${i * (bw + gap)}" y="${h - bh}" width="${bw}" height="${bh}" rx="${Math.min(5, bw / 2)}" fill="${i === hi ? 'var(--u-ac2)' : col}" opacity="${i === hi || hi < 0 ? 1 : .55}"/>`; }).join('')}</svg>`; };

  /* ---- registry + renderer ---- */
  const REG = {};
  const attrs = o => Object.entries(o || {}).map(([k, v]) => `data-${k}="${v}"`).join(' ');
  function render(pid, kind, id, o = {}) { // single static screen
    const s = REG[pid], f = s[kind][id];
    return `<div class="ui p-${pid}${o.wf ? ' wf' : ''}" ${attrs({ ...s.init, ...(o.attr || {}) })}><div class="u-screen static" data-id="${id}">${f(o)}</div></div>`;
  }
  function proto(pid, kind = 'm', o = {}) { // clickable multi-screen prototype
    const s = REG[pid], order = s[kind + 'Order'], start = o.start || order[0];
    return `<div class="ui p-${pid}" ${attrs({ ...s.init, ...(o.attr || {}) })} data-proto="1"><div class="u-screens">${order.map(id => `<div class="u-screen ${id === start ? 'active' : ''}" data-id="${id}">${s[kind][id](o)}</div>`).join('')}</div></div>`;
  }
  function hydrate(root = document) {
    root.querySelectorAll('.ui').forEach(ui => ui.querySelectorAll('[data-set]').forEach(b => { const [k, v] = b.dataset.set.split(':'); b.setAttribute('aria-pressed', ui.dataset[k] === v); }));
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-go],[data-set],[data-tog]'); if (!el) return; const ui = el.closest('.ui'); if (!ui) return;
    if (el.dataset.go) { const sc = ui.querySelector('.u-screens'); if (!sc) return; sc.querySelectorAll('.u-screen').forEach(s => s.classList.toggle('active', s.dataset.id === el.dataset.go)); window.M?.Snd.tick(); }
    if (el.dataset.set) { const [k, v] = el.dataset.set.split(':'); ui.dataset[k] = (el.dataset.toggle && ui.dataset[k] === v) ? (el.dataset.toggle) : v; hydrate(ui); window.M?.Snd.tick(); }
    if (el.dataset.tog) { el.classList.toggle('on'); window.M?.Snd.tick(); }
  });
  window.UI = { ic, sb, tabs, ring, line, bars, curve, smooth, REG, render, proto, hydrate, L };
})();
