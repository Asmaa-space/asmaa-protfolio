/* ============ THE ENTRANCE — five-stage cinematic intro (plays once per session, always skippable) ============ */
(() => {
  'use strict';
  const intro = document.getElementById('intro');
  if (!intro) return;
  const { t, lang } = window.A, M = window.M;
  const done = () => { intro.classList.add('gone'); intro.remove(); M.ready(); };
  if (document.documentElement.classList.contains('no-intro') || M.reduce) { done(); return; }

  const mobile = innerWidth < 760;
  const oct = M.octagram;
  /* --- original sigil artwork (pure SVG) --- */
  const runes = ['M0 -7V7M0 -2L5 -7M0 2L5 7', 'M-4 -7V7M-4 -7L4 0L-4 7', 'M-5 7L0 -7L5 7M-3 2H3', 'M-4 -7H4M0 -7V7M-4 7H4', 'M-4 -7L4 7M4 -7L-4 7M0 -3V3', 'M0 -7V7M-5 -2L0 2L5 -2'];
  let runeG = '', ticks = '';
  for (let i = 0; i < 12; i++) { const a = i * 30; runeG += `<path class="rune" style="--d:${(i * .18).toFixed(2)}s" d="${runes[i % 6]}" transform="rotate(${a} 200 200) translate(200 ${200 - 163}) scale(.9)"/>`; }
  for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2, r1 = 190, r2 = i % 8 ? 185 : 181; ticks += `M${(200 + Math.cos(a) * r1).toFixed(1)} ${(200 + Math.sin(a) * r1).toFixed(1)}L${(200 + Math.cos(a) * r2).toFixed(1)} ${(200 + Math.sin(a) * r2).toFixed(1)}`; }
  const star = [[200, 128], [250, 160], [232, 214], [176, 240], [150, 188], [188, 172], [215, 262]];
  const con = star.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('') + 'L' + star[1].join(' ');
  const sigil = `<svg viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffffff"/><stop offset=".5" stop-color="#c9b8ff"/><stop offset="1" stop-color="#ffa9d6"/></linearGradient></defs>
    <circle class="ln" pathLength="1" cx="200" cy="200" r="196" style="--d:0s"/><path class="ln" pathLength="1" d="${ticks}" style="--d:.2s"/>
    <circle class="ln" pathLength="1" cx="200" cy="200" r="176" style="--d:.3s"/><circle class="ln" pathLength="1" cx="200" cy="200" r="150" style="--d:.5s"/>
    <g class="rot">${runeG}</g>
    <g class="rot-r"><path class="ln" pathLength="1" d="${oct(200, 200, 148, 3)}" style="--d:.7s"/><path class="ln" pathLength="1" d="${oct(200, 200, 148, 1)}" style="--d:1s"/></g>
    <path class="ln" pathLength="1" d="${oct(200, 200, 112, 3)}" style="--d:1.2s"/><circle class="ln" pathLength="1" cx="200" cy="200" r="86" style="--d:1.5s"/>
    <path class="ln" pathLength="1" d="${con}" style="--d:1.9s;stroke:#a9e6ff"/>${star.map((p, i) => `<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="${i === 0 ? 3.2 : 2.2}" style="--d:${(1.8 + i * .25).toFixed(2)}s"/>`).join('')}
    <path class="pt" style="--d:2.4s" fill="#f4cd85" d="M200 188c.8 7 5 11.2 12 12-7 .8-11.2 5-12 12-.8-7-5-11.2-12-12 7-.8 11.2-5 12-12Z"/></svg>`;
  const words = t('intro.line').split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  intro.innerHTML = `<canvas id="introFx" aria-hidden="true"></canvas><div class="i-glow"></div>
    <div class="sigil">${sigil}</div>
    ${[[34, 7, '#fff'], [41, 11, '#ffa9d6'], [27, 8.5, '#a9e6ff'], [46, 14, '#f4cd85']].map(([r, p, c]) => `<div class="orbiter" style="--r:${r}vmin;--p:${p}s;--c:${c}"><i></i></div>`).join('')}
    <div class="i-pulse"></div><div class="i-ring"></div>
    <div class="i-line"><h1 class="display">${words}</h1><p class="sub">${t('intro.sub')}</p></div>
    <button class="i-skip" type="button">${t('ui.skipIntro')} →</button><div class="i-bar"><i></i></div>`;
  intro.setAttribute('role', 'status'); intro.setAttribute('aria-label', t('intro.sub'));

  /* --- canvas: stars, dust, wand trail, portal particles --- */
  const cv = document.getElementById('introFx'), cx = cv.getContext('2d');
  let W, H, dpr = Math.min(devicePixelRatio || 1, 1.5);
  const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();
  const rnd = (a, b) => a + Math.random() * (b - a);
  const stars = Array.from({ length: mobile ? 70 : 140 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(.4, 1.5), p: rnd(0, 6.28), s: rnd(.6, 2), d: rnd(0, 1800) }));
  const dust = Array.from({ length: mobile ? 22 : 40 }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(1, 2.4), vx: rnd(-.00003, .00003), vy: rnd(-.00006, -.00001), a: rnd(.15, .45) }));
  let trailPts = [], sparks = [], t0 = performance.now(), wandT = null, portalR = -1, maxR = 0, alive = true, raf;
  const col = ['#ffffff', '#c9b8ff', '#ffa9d6', '#a9e6ff', '#f4cd85'];
  const spark = (x, y, n, sp = 1.2, life = 1) => { for (let i = 0; i < n && sparks.length < 220; i++) { const a = rnd(0, 6.28), v = rnd(.1, 1) * sp; sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: life, c: col[(Math.random() * 5) | 0], s: rnd(1, 2.6) }); } };
  const bez = (p, u) => { const m = 1 - u; return [m * m * m * p[0][0] + 3 * m * m * u * p[1][0] + 3 * m * u * u * p[2][0] + u * u * u * p[3][0], m * m * m * p[0][1] + 3 * m * m * u * p[1][1] + 3 * m * u * u * p[2][1] + u * u * u * p[3][1]]; };
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  function frame(now) {
    if (!alive) return; const el = now - t0; cx.clearRect(0, 0, W, H);
    // stars + dust
    const fade = Math.min(1, el / 1800);
    cx.fillStyle = '#fff';
    for (const s of stars) { const tw = .5 + .5 * Math.sin(el / 1000 * s.s + s.p); cx.globalAlpha = Math.max(0, Math.min(1, (el - s.d) / 900)) * fade * (.25 + .75 * tw); cx.beginPath(); cx.arc(s.x * W, s.y * H, s.r, 0, 6.283); cx.fill(); }
    cx.fillStyle = '#c9b8ff';
    for (const d of dust) { d.x += d.vx * 16; d.y += d.vy * 16; if (d.y < -.05) d.y = 1.05; if (d.x < -.05) d.x = 1.05; if (d.x > 1.05) d.x = -.05; cx.globalAlpha = d.a * fade; cx.beginPath(); cx.arc(d.x * W, d.y * H, d.r, 0, 6.283); cx.fill(); }
    // wand
    if (wandT !== null) {
      const u = Math.min(1, (now - wandT) / 1050), p = [[-W * .05, H * .8], [W * .22, H * .02], [W * .78, H * 1.05], [W * .5, H * .5]];
      const [hx, hy] = bez(p, ease(u)); trailPts.push([hx, hy, now]); if (u < 1) spark(hx, hy, 3, 1.3, .9);
      trailPts = trailPts.filter(q => now - q[2] < 520);
      cx.lineCap = 'round';
      for (let i = 1; i < trailPts.length; i++) { const a = trailPts[i - 1], b = trailPts[i], k = 1 - (now - b[2]) / 520; cx.globalAlpha = Math.max(0, k); cx.strokeStyle = i % 2 ? '#ffa9d6' : '#c9b8ff'; cx.lineWidth = 1 + k * 5; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); }
      if (u < 1) { cx.globalAlpha = 1; const g = cx.createRadialGradient(hx, hy, 0, hx, hy, 22); g.addColorStop(0, '#fff'); g.addColorStop(.3, 'rgba(255,169,214,.8)'); g.addColorStop(1, 'transparent'); cx.fillStyle = g; cx.fillRect(hx - 22, hy - 22, 44, 44); }
    }
    // portal edge particles
    if (portalR >= 0) { const c = [W / 2, H / 2]; for (let i = 0; i < (mobile ? 3 : 6); i++) { const a = rnd(0, 6.28); spark(c[0] + Math.cos(a) * portalR, c[1] + Math.sin(a) * portalR, 1, .9, .8); } }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.l -= .014; if (s.l <= 0) { sparks.splice(i, 1); continue; } s.x += s.vx; s.y += s.vy; s.vy -= .004; cx.globalAlpha = s.l; cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x, s.y, s.s * (.5 + s.l), 0, 6.283); cx.fill(); }
    cx.globalAlpha = 1; raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  /* --- timeline --- */
  const timers = []; const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const bar = intro.querySelector('.i-bar i'); bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 8600, fill: 'forwards', easing: 'linear' });
  const cls = c => intro.classList.add(c);
  const ring = intro.querySelector('.i-ring');
  let finished = false;
  function finish(fast) {
    if (finished) return; finished = true; timers.forEach(clearTimeout); try { sessionStorage.setItem('introSeen', '1'); } catch (e) { }
    M.ready();
    if (fast) { intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' }); }
    setTimeout(() => { alive = false; cancelAnimationFrame(raf); intro.remove(); }, fast ? 650 : 400);
  }
  at(350, () => cls('s1'));            // STAGE 1 — the void: stars, dust, a faint glow
  at(1700, () => cls('s2'));           // STAGE 2 — the sigil draws itself, runes ignite
  at(4500, () => { wandT = performance.now(); M.Snd.whoosh(); }); // STAGE 3 — the spell: wand trail
  at(5500, () => { cls('pulse'); cls('s3'); spark(W / 2, H / 2, 40, 4, 1); M.Snd.swell(); });  // pulse + the line of text
  at(7300, () => {                     // STAGE 4 — the portal
    cls('s4'); maxR = Math.hypot(W, H) / 2 + 80; const s = performance.now(), dur = 1700; let revealed = false;
    const step = now => {
      if (finished) return; const u = Math.min(1, (now - s) / dur), e = ease(u); portalR = e * maxR;
      intro.style.setProperty('--hole', (portalR - 100 * (1 - e)) + 'px'); ring.style.width = ring.style.height = portalR * 2 + 'px';
      if (u > .45 && !revealed) { revealed = true; M.ready(); M.Snd.chime(2); setTimeout(() => M.Snd.chime(5), 160); }   // STAGE 5 — reveal begins behind the portal
      if (u < 1) requestAnimationFrame(step); else { portalR = -1; at(1200, () => finish(false)); }
    }; requestAnimationFrame(step);
  });
  at(10000, () => finish(true));       // hard cap: the entrance can never trap a visitor
  intro.querySelector('.i-skip').addEventListener('click', () => finish(true));
  addEventListener('keydown', e => { if (!finished && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) finish(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && !finished) finish(true); });
})();
