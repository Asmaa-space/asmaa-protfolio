/* ============ MAGIC ENGINE — chrome, wand, particles, sound, transitions, reveals ============ */
(() => {
  'use strict';
  const { t, L, lang } = window.A;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isHome = !!$('[data-page="home"]');

  /* ---------- geometry helpers ---------- */
  const octagram = (cx, cy, r, step = 3, n = 8) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = ((i * step) % n) / n * Math.PI * 2 - Math.PI / 2;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(2) + ' ' + (cy + Math.sin(a) * r).toFixed(2);
    }
    return d + 'Z';
  };
  const logo = () => `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><circle cx="16" cy="16" r="14.5" stroke-opacity=".5"/><path d="${octagram(16, 16, 11.5)}" stroke="#f4cd85"/><circle cx="16" cy="16" r="2" fill="#fff" stroke="none"/></svg>`;

  /* ---------- chrome (shared header / footer / layers) ---------- */
  const base = isHome ? '' : 'index.html';
  const navItems = [['home', 'nav.home'], ['about', 'nav.about'], ['work', 'nav.work'], ['skills', 'nav.skills'], ['path', 'nav.path'], ['contact', 'nav.contact']];
  function chrome() {
    const b = document.body;
    b.insertAdjacentHTML('afterbegin', `
      <div class="atmos" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
      <a class="skip" href="#main" data-i="skip"></a>
      <div class="progress" id="progress" aria-hidden="true"></div>
      <header class="topbar enter" id="topbar" style="--e:0">
        <a class="brand" href="${base || 'index.html'}#home" data-tr="sweep" aria-label="Asmaa — home">${logo()}<span>${L('Asmaa', 'أسماء')}</span><small>HCI · ${L('MAGIC', 'سحر')}</small></a>
        <nav class="nav" aria-label="Primary">${navItems.map(([id, k]) => `<a href="${base}#${id}" data-nav="${id}" data-i="${k}"></a>`).join('')}</nav>
        <div class="tools">
          <button class="ibtn" id="soundBtn" aria-pressed="false" data-ia="aria-label:ui.sound;title:ui.sound"><span class="bars"><i></i><i></i><i></i><i></i></span></button>
          <button class="ibtn" id="themeBtn" data-ia="aria-label:ui.theme;title:ui.theme"><svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg></button>
          <button class="ibtn txt" id="langBtn" data-ia="aria-label:ui.langLabel"><span data-i="ui.lang"></span></button>
          <button class="ibtn menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mmenu" data-ia="aria-label:ui.menu"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button>
        </div>
      </header>
      <div class="mmenu" id="mmenu" aria-hidden="true">${navItems.map(([id, k], i) => `<a href="${base}#${id}" data-tr="sweep" tabindex="-1"><small>0${i + 1}</small><span data-i="${k}"></span></a>`).join('')}</div>
      <div class="wand" id="wand" aria-hidden="true"><div class="halo"></div><svg class="star" viewBox="0 0 24 24"><path d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0Z" fill="#fff"/></svg></div>
      <canvas id="fx" aria-hidden="true"></canvas><div id="tr" aria-hidden="true"></div><div id="sweep" aria-hidden="true"></div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
    const f = $('#foot');
    if (f) f.innerHTML = `<footer class="footer"><div class="wrap">
        <a class="brand" href="${base}#home" data-tr="sweep">${logo()}<span>${L('Asmaa', 'أسماء')}</span></a>
        <span data-i="foot.made"></span>
        <span style="display:flex;gap:1.4rem;flex-wrap:wrap"><button id="replay" data-i="foot.replay"></button><a href="${base}#home" data-tr="sweep" data-i="foot.top"></a></span></div></footer>`;
    window.A.apply();
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) { const el = $('#toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }

  /* ---------- particles (single shared canvas, idle = zero cost) ---------- */
  let fx, fctx, W = 0, H = 0, P = [], running = false;
  const sprites = {};
  const sprite = c => sprites[c] || (sprites[c] = (() => {
    const s = document.createElement('canvas'); s.width = s.height = 32; const x = s.getContext('2d');
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(.25, c); g.addColorStop(1, 'transparent');
    x.fillStyle = g; x.fillRect(0, 0, 32, 32); return s;
  })());
  const COLORS = ['#ffffff', '#c9b8ff', '#ffa9d6', '#a9e6ff', '#f4cd85'];
  function sizeFx() { if (!fx) return; const d = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; fx.width = W * d; fx.height = H * d; fctx.setTransform(d, 0, 0, d, 0, 0); }
  function loop() {
    fctx.clearRect(0, 0, W, H);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.life -= p.decay; if (p.life <= 0) { P.splice(i, 1); continue; }
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985;
      const s = p.size * (.4 + p.life); fctx.globalAlpha = Math.min(1, p.life * 1.4);
      fctx.drawImage(sprite(p.c), p.x - s, p.y - s, s * 2, s * 2);
    }
    if (P.length) requestAnimationFrame(loop); else { running = false; fctx.clearRect(0, 0, W, H); }
  }
  function kick() { if (!running && fctx) { running = true; requestAnimationFrame(loop); } }
  function burst(x, y, n = 12, o = {}) {
    if (reduce || !fctx) return;
    n = Math.min(n, 40);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = (o.speed || 2.4) * (.3 + Math.random());
      P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g ?? .02, life: 1, decay: (o.decay || .022) * (.7 + Math.random() * .6), size: (o.size || 7) * (.5 + Math.random()), c: o.c || COLORS[(Math.random() * COLORS.length) | 0] });
    }
    if (P.length > 140) P.splice(0, P.length - 140);
    kick();
  }

  /* ---------- sound (off by default, synthesized — no files) ---------- */
  const Snd = (() => {
    let ctx, master, pad, on = localStorage.getItem('sound') === '1', armed = false;
    const ensure = () => { if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; ctx = new C(); master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination); return true; };
    const note = (f, vol = .05, dur = 1.6, type = 'sine', when = 0) => {
      if (!on || !ctx) return; const n = ctx.currentTime + when, g = ctx.createGain();
      g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(vol, n + .01); g.gain.exponentialRampToValueAtTime(.0001, n + dur);
      g.connect(master);
      [[1, 1], [2.76, .18], [5.4, .05]].forEach(([r, l]) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f * r; const gg = ctx.createGain(); gg.gain.value = l; o.connect(gg).connect(g); o.start(n); o.stop(n + dur + .05); });
    };
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    let step = 0;
    const api = {
      get on() { return on; },
      chime(i) { note(scale[i ?? (step++ % scale.length)], .045, 1.8); },
      tick() { note(1318.5, .018, .25); },
      whoosh() {
        if (!on || !ctx) return; const n = ctx.currentTime, len = ctx.sampleRate * 1.1, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1);
        const s = ctx.createBufferSource(); s.buffer = b; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, n); f.frequency.exponentialRampToValueAtTime(3200, n + .8);
        const g = ctx.createGain(); g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.05, n + .35); g.gain.exponentialRampToValueAtTime(.0001, n + 1.05);
        s.connect(f).connect(g).connect(master); s.start(n);
      },
      swell() { [0, 2, 4].forEach((k, i) => note(scale[k] / 2, .04, 3.2, 'sine', i * .12)); },
      startPad() {
        if (!on || !ctx || pad) return; const g = ctx.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(.022, ctx.currentTime + 4); g.connect(master);
        const os = [130.81, 196, 261.63, 329.63].map((f, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.detune.value = (i - 1.5) * 4; const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .05 + i * .03; lg.gain.value = 3; lfo.connect(lg).connect(o.detune); lfo.start(); o.connect(g); o.start(); return [o, lfo]; });
        pad = { g, os };
      },
      stopPad() { if (!pad) return; const p = pad; pad = null; p.g.gain.cancelScheduledValues(ctx.currentTime); p.g.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); setTimeout(() => p.os.forEach(([o, l]) => { o.stop(); l.stop(); }), 700); },
      set(v, silent) {
        on = v; localStorage.setItem('sound', v ? '1' : '0');
        const b = $('#soundBtn'); if (b) b.setAttribute('aria-pressed', v);
        if (v) { if (ensure()) { api.chime(3); api.startPad(); } if (!silent) toast(t('ui.soundOn')); }
        else { api.stopPad(); if (!silent) toast(t('ui.soundOff')); }
      },
      arm() { // restore stored preference only after a real user gesture (never autoplay)
        if (armed) return; armed = true;
        if (on && ensure()) api.startPad();
      },
    };
    return api;
  })();

  /* ---------- the wand ---------- */
  function wand() {
    fx = $('#fx'); fctx = fx.getContext('2d'); sizeFx(); addEventListener('resize', sizeFx, { passive: true });
    if (reduce) return;
    // touch + pen: visual burst only, never intercepts native behaviour
    addEventListener('pointerdown', e => { burst(e.clientX, e.clientY, e.pointerType === 'touch' ? 6 : 12, { speed: 2.6 }); Snd.arm(); if (e.target.closest('a,button,.chip,[data-glow]')) Snd.tick(); }, { passive: true });
    if (!fine) return;
    const w = $('#wand'), star = $('.star', w); document.documentElement.classList.add('wand-on');
    let tx = -100, ty = -100, x = tx, y = ty, raf = 0, idle = 0, lx = 0, ly = 0;
    const move = () => {
      x += (tx - x) * .28; y += (ty - y) * .28; w.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > .3 || performance.now() - idle < 600) raf = requestAnimationFrame(move); else raf = 0;
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return; tx = e.clientX; ty = e.clientY; w.classList.add('vis'); idle = performance.now(); if (!raf) raf = requestAnimationFrame(move);
      const d = Math.hypot(tx - lx, ty - ly);
      if (d > 22) { lx = tx; ly = ty; burst(tx, ty, 1, { speed: .5, decay: .05, size: 5, g: .01 }); if (Math.random() > .86) Snd.chime(); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => w.classList.remove('vis'));
    addEventListener('pointerdown', () => w.classList.add('down')); addEventListener('pointerup', () => w.classList.remove('down'));
    document.addEventListener('pointerover', e => { w.classList.toggle('hot', !!e.target.closest('a,button,.chip,[data-glow],[role="button"],label,summary')); });
  }

  /* spotlight vars for cards + buttons */
  function spotlights() {
    document.addEventListener('pointermove', e => {
      const el = e.target.closest('[data-glow],.btn'); if (!el) return; const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- transitions ---------- */
  const trEl = () => $('#tr'), swEl = () => $('#sweep');
  let busy = false;
  function go(url, kind = 'sweep', x = innerWidth / 2, y = innerHeight / 2) {
    if (busy) return; busy = true;
    if (reduce) { location.href = url; return; }
    try { sessionStorage.setItem('tr', JSON.stringify({ kind, x, y })); } catch (e) { }
    const tr = trEl(), sw = swEl(); Snd.whoosh(); let dur = 850;
    tr.classList.add('on');
    if (kind === 'portal') {
      tr.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150% at ${x}px ${y}px)` }], { duration: dur, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' });
      burst(x, y, 30, { speed: 5, size: 9 });
    } else {
      dur = 700; tr.style.clipPath = 'circle(150% at 50% 50%)';
      tr.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing: 'ease-in', fill: 'forwards' });
      sw.classList.add('on'); sw.animate([{ transform: 'translateX(-120%)' }, { transform: 'translateX(120%)' }], { duration: dur + 150, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    }
    setTimeout(() => { location.href = url; }, dur + 40);
    setTimeout(() => { busy = false; }, 3000);
  }
  function arrival() {
    const tr = trEl(); document.documentElement.classList.remove('tr-pending');
    let d = null; try { d = JSON.parse(sessionStorage.getItem('tr')); sessionStorage.removeItem('tr'); } catch (e) { }
    $('main')?.classList.add('arrive');
    if (!d || reduce) return;
    tr.classList.add('on');
    if (d.kind === 'portal') {
      tr.style.clipPath = 'circle(0 at 50% 50%)';
      tr.animate([{ clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0px at 50% 50%)' }], { duration: 1100, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'forwards' }).finished.then(() => { tr.classList.remove('on'); }).catch(() => { });
      setTimeout(() => burst(innerWidth / 2, innerHeight / 2, 24, { speed: 4 }), 500);
    } else {
      tr.style.clipPath = 'circle(150% at 50% 50%)';
      tr.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out', fill: 'forwards' }).finished.then(() => { tr.classList.remove('on'); }).catch(() => { });
    }
  }
  // section hop on the same page: a quick light sweep, scroll under cover
  function hop(target) {
    if (reduce || !target) { target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    const sw = swEl(); sw.classList.add('on'); Snd.whoosh();
    const a = sw.animate([{ transform: 'translateX(-120%)' }, { transform: 'translateX(120%)' }], { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)' });
    setTimeout(() => { document.documentElement.style.scrollBehavior = 'auto'; target.scrollIntoView(); document.documentElement.style.scrollBehavior = ''; history.replaceState(null, '', '#' + target.id); }, 330);
    a.finished.then(() => sw.classList.remove('on')).catch(() => { });
  }
  function links() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (/^(mailto:|tel:|https?:)/.test(href)) return;
      const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
      const hash = href.indexOf('#') > -1 ? href.slice(href.indexOf('#')) : '';
      const path = href.split('#')[0];
      const samePage = path === '' || (isHome && (path === 'index.html' || path === './'));
      if (samePage && hash) {
        const tg = $(hash); if (!tg) return; e.preventDefault(); closeMenu();
        if (hash === '#main') { tg.scrollIntoView(); tg.focus?.(); return; }
        hop(tg); return;
      }
      if (/^(project|index)\.html|^\.\/?$/.test(path) || path === '') {
        e.preventDefault(); closeMenu();
        const kind = a.dataset.tr || (path.startsWith('project') ? (isHome ? 'portal' : 'dissolve') : 'sweep');
        go(href, kind === 'dissolve' ? 'sweep' : kind, x, y);
      }
    });
    addEventListener('pageshow', e => { if (e.persisted) { busy = false; const tr = trEl(); tr.classList.remove('on'); tr.getAnimations().forEach(a => a.cancel()); } });
  }

  /* ---------- menu, toggles, header state ---------- */
  function closeMenu() { const m = $('#mmenu'); if (!m) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); $$('a', m).forEach(a => a.tabIndex = -1); $('#menuBtn')?.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  function ui() {
    $('#menuBtn').addEventListener('click', () => {
      const m = $('#mmenu'), open = !m.classList.contains('open'); m.classList.toggle('open', open); m.setAttribute('aria-hidden', !open);
      $$('a', m).forEach(a => a.tabIndex = open ? 0 : -1); $('#menuBtn').setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; if (open) Snd.whoosh();
    });
    $('#themeBtn').addEventListener('click', e => {
      const day = document.documentElement.dataset.theme !== 'day'; document.documentElement.dataset.theme = day ? 'day' : 'night'; localStorage.setItem('theme', day ? 'day' : 'night');
      const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 22, { speed: 3 }); Snd.chime(day ? 5 : 1);
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', day ? '#f3f0fb' : '#060716');
    });
    $('#langBtn').addEventListener('click', e => {
      const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 26, { speed: 3.5 });
      localStorage.setItem('lang', lang === 'ar' ? 'en' : 'ar'); Snd.whoosh(); setTimeout(() => location.reload(), reduce ? 0 : 420);
    });
    $('#soundBtn').setAttribute('aria-pressed', Snd.on); $('#soundBtn').addEventListener('click', () => Snd.set(!Snd.on));
    $('#replay')?.addEventListener('click', () => { sessionStorage.removeItem('introSeen'); location.href = 'index.html'; });
    addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
      if (e.target.matches('input,textarea,select,[contenteditable]')) return;
      if (e.key.toLowerCase() === 's' && !e.metaKey && !e.ctrlKey) Snd.set(!Snd.on);
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === 'magic') { const x = innerWidth / 2, y = innerHeight / 2; burst(x, y, 40, { speed: 7, size: 10 }); setTimeout(() => burst(x, y, 40, { speed: 4, size: 8 }), 180); Snd.swell(); toast(L('✦ Lumos — the stars remember you.', '✦ لوموس — النجوم تتذكّرك.')); }
    });
    let typed = '';
    const tb = $('#topbar'), pr = $('#progress');
    const onScroll = () => { tb.classList.toggle('scrolled', scrollY > 24); const m = document.documentElement.scrollHeight - innerHeight; pr.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // arm audio preference on first gesture only
    addEventListener('pointerdown', () => Snd.arm(), { once: true, passive: true }); addEventListener('keydown', () => Snd.arm(), { once: true });
  }

  /* ---------- reveals ---------- */
  function splitNode(node, counter) {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)) { frag.append(' '); return; }
          const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = w; i.style.setProperty('--i', counter.n++); o.append(i); frag.append(o);
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1 && ch.tagName !== 'BR') splitNode(ch, counter);
    });
  }
  function reveals(root = document) {
    $$('.split:not([data-sp])', root).forEach(el => { el.dataset.sp = 1; splitNode(el, { n: 0 }); });
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      if (!document.body.classList.contains('ready')) return; // wait for the entrance
      en.target.classList.add('in'); io.unobserve(en.target);
    }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    const all = $$('.rv:not([data-ob]),.split:not([data-ob])', root); all.forEach(el => { el.dataset.ob = 1; io.observe(el); });
    window.addEventListener('magic:ready', () => all.forEach(el => { if (!el.classList.contains('in')) { io.unobserve(el); io.observe(el); } }), { once: true });
    return io;
  }

  /* ---------- boot ---------- */
  function ready() { if (document.body.classList.contains('ready')) return; document.body.classList.add('ready'); dispatchEvent(new Event('magic:ready')); }
  chrome(); ui(); wand(); spotlights(); links(); arrival();
  window.M = { $, $$, reduce, fine, burst, Snd, toast, go, hop, reveals, ready, logo, octagram, isHome };
  if (!isHome || reduce) { // sub-pages (and reduced motion) skip the long entrance
    requestAnimationFrame(() => requestAnimationFrame(ready));
  }
})();
