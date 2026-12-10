/* ============ MOCKUPS — device frames + 3D scenes built from the real interfaces ============ */
(() => {
  'use strict';
  const { L } = window.A, U = window.UI;
  const fitBox = (inner, w, h) => `<div class="fit" data-w="${w}" data-h="${h}" style="--ar:${w}/${h}"><div class="fit-in" style="width:${w}px;height:${h}px">${inner}</div></div>`;
  const phone = inner => `<div class="phone">${fitBox(inner, 390, 844)}<i class="gloss"></i></div>`;
  const tablet = inner => `<div class="tablet">${fitBox(inner, 834, 1112)}<i class="gloss"></i></div>`;
  const laptop = inner => `<div class="laptop"><div class="lid">${fitBox(inner, 1280, 800)}<i class="gloss"></i></div><div class="lbase"></div></div>`;
  const monitor = inner => `<div class="mon"><div class="mon-b">${fitBox(inner, 1440, 900)}</div><div class="mon-st"></div><div class="mon-ft"></div></div>`;
  const browser = (inner, url = 'asmaa.space') => `<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>${url}</span></div>${fitBox(inner, 1280, 800)}</div>`;
  const D = window.PROJECTS;
  const pj = id => D.find(p => p.id === id);
  const m = (pid, id, o) => U.render(pid, 'm', id, o), d = (pid, id, o) => U.render(pid, 'd', id, o);
  const sceneStyle = (p, x = '') => `style="--sbg:${p.scene.bg};--sglow:${p.scene.glow};--glowc:${p.scene.glow};${x}"`;
  const firstD = p => U.REG[p.id].dOrder[0], mo = p => U.REG[p.id].mOrder;
  const attr = p => p.scene.attr ? { attr: p.scene.attr } : {};
  const chips = p => p.scene.chips.map(([a, b, c], i) => `<span class="glass fx-float" style="--ca:${c};--fd:${-i * 1.6}s;${['inset-inline-start:7%;top:7%', 'inset-inline-end:7%;bottom:9%', 'inset-inline-start:38%;bottom:6%'][i]}">${L(a, b)}</span>`).join('');

  const S = {
    hero: (p, o = {}) => `<div class="scene sc-hero tilt auto" data-parallax ${sceneStyle(p)}>
      <div class="dev dv-lap fx-float">${laptop(d(p.id, p.scene.hero?.d || firstD(p), attr(p)))}</div>
      <div class="dev p2 fx-float" style="--fd:-3s">${phone(m(p.id, mo(p)[1] || mo(p)[0], attr(p)))}</div>
      <div class="dev p1 fx-float" style="--fd:-1s">${phone(m(p.id, p.scene.hero?.m || mo(p)[0], attr(p)))}</div>
      ${o.noChips ? '' : chips(p)}</div>`,
    thumb: p => `<div class="scene sc-hero auto" ${sceneStyle(p)}><div class="dev dv-lap">${laptop(d(p.id, firstD(p), attr(p)))}</div><div class="dev p1">${phone(m(p.id, p.scene.hero?.m || mo(p)[0], attr(p)))}</div></div>`,
    layers: p => `<div class="scene sc-layers tilt" data-parallax ${sceneStyle(p)}>${mo(p).slice(0, 3).map((id, i) => `<div class="dev l${i + 1} fx-float" style="--fd:${-i * 1.4}s">${phone(m(p.id, id, attr(p)))}</div>`).join('')}</div>`,
    browser: p => `<div class="scene sc-browser tilt" data-parallax ${sceneStyle(p)}><div class="dev win-w" style="position:absolute;inset-inline-start:6%;top:12%;width:70%;transform:rotateY(calc(-12deg*var(--sg))) rotateX(4deg);--dp:.6">${browser(d(p.id, U.REG[p.id].dOrder[U.REG[p.id].dOrder.length - 1], attr(p)), p.url)}</div><div class="dev p1 fx-float">${phone(m(p.id, mo(p)[0], attr(p)))}</div></div>`,
    family: p => `<div class="scene sc-family tilt" data-parallax ${sceneStyle(p)}><div class="dev dv-mon">${monitor(d(p.id, firstD(p), attr(p)))}</div><div class="dev dv-lap">${laptop(d(p.id, U.REG[p.id].dOrder[U.REG[p.id].dOrder.length - 1], attr(p)))}</div><div class="dev dv-tab fx-float">${tablet(d(p.id, firstD(p), attr(p)))}</div><div class="dev p1 fx-float" style="--fd:-2s">${phone(m(p.id, mo(p)[0], attr(p)))}</div>
      <span class="glass" style="inset-inline-start:5%;bottom:6%;--ca:#a9e6ff">${L('Desktop · 1440', 'سطح المكتب · 1440')}</span><span class="glass" style="inset-inline-end:6%;bottom:6%;--ca:#ffa9d6">${L('Laptop · 1280', 'لابتوب · 1280')}</span><span class="glass" style="inset-inline-start:36%;top:8%;--ca:#f4cd85">${L('Tablet · 834', 'تابلت · 834')}</span><span class="glass" style="inset-inline-start:25%;bottom:2%;--ca:#fff">${L('Phone · 390', 'جوال · 390')}</span></div>`,
    store: p => `<div class="scene sc-store" ${sceneStyle(p)}>${p.scene.store.map(([id, a, b], i) => `<div class="st"><div class="t">${L(a, b)}</div><div class="dev phone-w" style="position:relative;width:100%;display:block;translate:none">${phone(m(p.id, id, attr(p)))}</div></div>`).join('')}</div>`,
    social: p => `<div class="scene" ${sceneStyle(p, 'aspect-ratio:16/8.2')}><div class="social">${p.scene.social.map(([a, b, k], i) => `<div class="tile ${['sq', 'st', 'pt'][i]}" style="--tbg:${p.scene.tiles[i]}"><small>${L('Self-initiated concept', 'مفهوم ذاتي')}</small><b>${L(a, b)}</b>${i === 1 ? `<div class="phone">${fitBox(m(p.id, mo(p)[0], attr(p)), 390, 844)}</div>` : ''}${i === 2 ? `<div class="phone">${fitBox(m(p.id, mo(p)[1] || mo(p)[0], attr(p)), 390, 844)}</div>` : ''}</div>`).join('')}</div></div>`,
  };

  /* Hibr stationery board — pure CSS/SVG */
  const brandBoard = () => {
    const mark = U.logoMark;
    return `<div class="scene" data-parallax style="--sbg:#e9dcc0;--sglow:rgba(255,255,255,.5);aspect-ratio:16/10"><div class="board" data-ink="indigo">
      <div class="paper card-f dev" style="--dp:.8"><div>${mark(26)}</div><div><b style="font:400 1.9cqw var(--f-display)">Asmaa Alkabkabi</b><div style="font:500 .9cqw var(--f-mono);color:#7f6c5f;margin-top:.3cqw">${L('INK STUDIO · MAKKAH', 'مشغل حبر · مكة')}</div></div></div>
      <div class="paper card-b dev" style="--dp:1.2"><div style="text-align:center;color:#f4ecdc"><div style="font:400 3.4cqw var(--f-display)">Hibr</div><div style="font:400 1.9cqw var(--f-ar-display);opacity:.8">حبر</div></div></div>
      <div class="paper letter dev" style="--dp:.5"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e1d3b4;padding-bottom:1cqw">${mark(20)}<span style="font:500 .8cqw var(--f-mono);color:#7f6c5f">10 / 2026</span></div><div style="margin-top:2cqw;display:grid;gap:.9cqw">${[90, 100, 84, 96, 60, 100, 78].map(w => `<i style="display:block;height:.35cqw;width:${w}%;background:#e1d3b4;border-radius:9px"></i>`).join('')}</div><i style="position:absolute;inset-inline-end:2cqw;bottom:2cqw;width:5cqw;height:2.6cqw;background:var(--ink);border-radius:20px 4px 24px 4px/12px 6px 14px 4px;opacity:.85;transition:background .5s"></i></div>
      <div class="paper envelope dev" style="--dp:1"><div style="position:absolute;inset-inline-end:8%;top:12%;width:14%;aspect-ratio:.8;background:var(--ink);opacity:.9;transition:.5s"></div><div style="position:absolute;inset-inline-start:10%;bottom:14%;font:400 1.5cqw var(--f-display);color:#2b1b17">${mark(18)} Hibr</div></div>
      <div class="box dev" style="--dp:1.4">${mark(34)}<div><div style="font:400 3cqw var(--f-display);line-height:1">Hibr</div><div style="font:400 1.3cqw var(--f-ar-display);color:#7f6c5f">${L('Writing ink', 'حبر للكتابة')}</div></div><div style="width:100%;height:3.4cqw;background:var(--ink);transition:.5s;border-radius:2px"></div></div>
      <div class="bt dev" style="--dp:1.8">${U.bottle(200)}</div>
      <div class="sticker dev" style="inset-inline-start:30%;top:46%;--dp:1.6">${mark(26).replace('var(--ink)', '#f4ecdc')}</div>
      <div class="ph dev" style="--dp:2">${phone(m('hibr', 'home'))}</div>
      <div class="pick" role="group" aria-label="ink">${L('Ink', 'الحبر')}: ${['indigo:#243b6b', 'madder:#b5443a', 'walnut:#4a2e22', 'moss:#35563f', 'violet:#5b3a8c'].map(x => { const [k, c] = x.split(':'); return `<button data-inkset="${k}" aria-label="${k}" style="background:${c}"></button>`; }).join('')}</div></div></div>`;
  };

  /* ---- fit + parallax ---- */
  const ro = new ResizeObserver(es => es.forEach(e => { const el = e.target, w = +el.dataset.w; el.style.setProperty('--k', el.clientWidth / w); }));
  function hydrate(root = document) {
    root.querySelectorAll('.fit:not([data-ro])').forEach(el => { el.dataset.ro = 1; ro.observe(el); el.style.setProperty('--k', (el.clientWidth || 1) / +el.dataset.w); });
    U.hydrate(root);
    root.querySelectorAll('.scene[data-parallax]:not([data-pp])').forEach(sc => {
      sc.dataset.pp = 1; if (window.M?.reduce) return;
      sc.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = sc.getBoundingClientRect(); sc.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * -22); sc.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * -16); }, { passive: true });
      sc.addEventListener('pointerleave', () => { sc.style.setProperty('--px', 0); sc.style.setProperty('--py', 0); });
    });
  }
  window.Mock = { fitBox, phone, tablet, laptop, monitor, browser, S, brandBoard, hydrate, pj };
})();
