/* ============ DEMOS — live behaviours for the interactive prototypes ============ */
(() => {
  'use strict';
  const { L } = window.A, U = window.UI;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Tawazun — focus timer */
  const timers = new WeakMap();
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-timer]'); if (!b) return; const ui = b.closest('.ui'); if (!ui) return;
    let st = timers.get(ui); if (!st) { st = { left: 15 * 60, id: 0 }; timers.set(ui, st); }
    const out = ui.querySelector('[data-timer-out]');
    if (st.id) { clearInterval(st.id); st.id = 0; b.innerHTML = U.ic('play', 26); return; }
    b.innerHTML = U.ic('pause', 26);
    st.id = setInterval(() => { st.left = Math.max(0, st.left - 1); out.textContent = fmt(st.left); if (!st.left) { clearInterval(st.id); st.id = 0; b.innerHTML = U.ic('check', 26); window.M?.Snd.chime(5); } }, 1000);
  });

  /* Hibr — ink selection re-inks the whole identity */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-inkset],[data-set^="ink:"]'); if (!el) return;
    const k = el.dataset.inkset || el.dataset.set.split(':')[1];
    $$('.board,.p-hibr').forEach(n => { n.dataset.ink = k; });
    $$('[data-inkset]').forEach(b => b.setAttribute('aria-pressed', b.dataset.inkset === k));
    $$('.ui.p-hibr').forEach(U.hydrate); window.M?.Snd.chime(); 
  });

  /* Tamahhul — a genuine, on-device hesitation instrument */
  const live = new WeakMap();
  const hints = { name: L('Use your name exactly as it appears on your ID.', 'اكتب اسمك كما يظهر في هويتك تمامًا.'), ins: L('Taking a moment? Your insurance number is on the back of your card — 9 digits.', 'تحتاج لحظة؟ رقم التأمين على ظهر بطاقتك — 9 أرقام.'), date: L('Not sure? “Next Sunday” works — you can change it later.', 'غير متأكد؟ «الأحد القادم» مناسب — ويمكنك تغييره لاحقًا.') };
  const names = { name: L('Full name', 'الاسم الكامل'), ins: L('Insurance number', 'رقم التأمين'), date: L('Preferred date', 'التاريخ المفضل') };
  function state(ui) {
    let s = live.get(ui); if (s) return s;
    s = { last: performance.now(), field: null, pts: [], score: 0, hinted: false, id: 0, lx: 0, ly: 0, log: [] }; live.set(ui, s);
    const meter = ui.querySelector('[data-meter]'), score = ui.querySelector('[data-score]'), hint = ui.querySelector('[data-hint]'), ht = ui.querySelector('[data-hint-t]'), logEl = ui.querySelector('[data-log]'), line = ui.querySelector('[data-trace-line]'), dot = ui.querySelector('[data-trace-dot]');
    const log = m => { s.log.unshift('› ' + m); s.log = s.log.slice(0, 7); if (logEl) logEl.innerHTML = s.log.map(x => `<span>${x}</span>`).join(''); };
    s.log_ = log;
    s.tick = () => {
      const idle = performance.now() - s.last; const target = s.field ? Math.min(1, Math.max(0, (idle - 800) / 3200)) : 0;
      s.score += (target - s.score) * .35; if (meter) meter.style.setProperty('--v', (s.score * 100).toFixed(0) + '%'); if (score) score.textContent = s.score.toFixed(2);
      if (s.score > .85 && !s.hinted && s.field) { s.hinted = true; if (hint) { ht.textContent = hints[s.field]; hint.style.display = 'flex'; } ui.dataset.hes = '1'; log(L('hesitation ' + s.score.toFixed(2) + ' on “' + names[s.field] + '” → hint', 'تردد ' + s.score.toFixed(2) + ' عند «' + names[s.field] + '» ← تلميح')); window.M?.Snd.chime(4); }
      if (idle > 45000) { clearInterval(s.id); s.id = 0; }
    };
    return s;
  }
  const start = s => { if (!s.id) s.id = setInterval(s.tick, 120); };
  document.addEventListener('focusin', e => { const f = e.target.closest('[data-field]'); if (!f) return; const ui = f.closest('.ui'); const s = state(ui); s.field = f.dataset.field; s.last = performance.now(); s.hinted = false; f.closest('.field').classList.add('live'); s.log_(L('focus → ' + names[s.field], 'تركيز ← ' + names[s.field])); start(s); });
  document.addEventListener('focusout', e => { const f = e.target.closest('[data-field]'); if (!f) return; const ui = f.closest('.ui'); const s = state(ui); f.closest('.field').classList.remove('live'); s.field = null; const h = ui.querySelector('[data-hint]'); if (h && ui.dataset.proto !== '1') { /* keep hint visible after blur only if static scene */ } });
  document.addEventListener('input', e => { const f = e.target.closest('[data-field]'); if (!f) return; const ui = f.closest('.ui'), s = state(ui); s.last = performance.now(); if (s.hinted) { s.hinted = false; const h = ui.querySelector('[data-hint]'); if (h) h.style.display = 'none'; ui.dataset.hes = '0'; s.log_(L('typing → hint dismissed, signal cleared', 'كتابة ← زال التلميح ومُسحت الإشارة')); } });
  document.addEventListener('pointermove', e => {
    const ui = e.target.closest?.('.ui.p-tamahhul'); if (!ui || !ui.querySelector('[data-trace]')) return; const s = state(ui); const r = ui.getBoundingClientRect(), k = 1280 / r.width;
    const x = (e.clientX - r.left) / r.width * 400, y = (e.clientY - r.top) / r.height * 250;
    if (Math.hypot(e.clientX - s.lx, e.clientY - s.ly) > 28) { s.last = performance.now(); s.lx = e.clientX; s.ly = e.clientY; }
    s.pts.push([Math.max(0, Math.min(400, x)), Math.max(0, Math.min(250, y))]); if (s.pts.length > 70) s.pts.shift();
    const line = ui.querySelector('[data-trace-line]'), dot = ui.querySelector('[data-trace-dot]'); if (line) { line.setAttribute('points', s.pts.map(p => p.map(v => v.toFixed(0)).join(',')).join(' ')); const l = s.pts[s.pts.length - 1]; dot.setAttribute('cx', l[0]); dot.setAttribute('cy', l[1]); }
    start(s);
  }, { passive: true });
})();
