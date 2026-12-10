/* ============ HOME — renders sections, filters, constellation, grimoire ============ */
(() => {
  'use strict';
  const { t, L, apply } = window.A, { $, $$, burst, Snd, reduce } = window.M, U = window.UI, K = window.Mock;
  const P = window.PROJECTS, pk = v => L(v[0], v[1]);
  document.title = L('Asmaa Mohammed Alkabkabi — HCI Designer', 'أسماء محمد الكبكبي — مصممة تفاعل بشري حاسوبي');
  const kindTag = p => `<span class="tag ${p.kind === 'concept' ? 'tag-gold' : ''}">${t('kind.' + (p.kind === 'concept' ? 'concept' : 'work'))}</span>`;
  const catTags = p => p.cats.slice(0, 2).map(c => `<span class="tag">${t('cat.' + c)}</span>`).join('');
  const lazy = (el, fn) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); K.hydrate(el); } }), { rootMargin: '400px' }); io.observe(el); };

  /* ---------- hero stage: a live composition of three different concepts ---------- */
  $('#heroOct').setAttribute('d', window.M.octagram(50, 50, 38, 3)); $('#heroOct2').setAttribute('d', window.M.octagram(50, 50, 28, 1));
  $('#coverOct').setAttribute('d', window.M.octagram(100, 100, 70, 3)); $('#coverOct2').setAttribute('d', window.M.octagram(100, 100, 70, 1));
  $('#heroStage').insertAdjacentHTML('beforeend', `<div class="scene free sc-hero" data-parallax>
    <div class="dev dv-lap fx-float">${K.laptop(U.render('mizan', 'd', 'overview'))}</div>
    <div class="dev p2 fx-float" style="--fd:-3s">${K.phone(U.render('sidra', 'm', 'answer'))}</div>
    <div class="dev p1 fx-float" style="--fd:-1s">${K.phone(U.render('tawazun', 'm', 'today'))}</div>
    <span class="glass fx-float" style="inset-inline-start:2%;top:8%;--ca:#ffa9d6">${L('Self-initiated concepts', 'مفاهيم تصميمية ذاتية')}</span><span class="glass fx-float" style="inset-inline-end:2%;bottom:6%;--ca:#a9e6ff;--fd:-2s">${L('Designed end to end', 'مصمّمة من البداية للنهاية')}</span></div>`);

  /* ---------- marquee ---------- */
  const words = [['Human-Computer Interaction', 'التفاعل البشري الحاسوبي'], ['User Experience', 'تجربة المستخدم'], ['Product Design', 'تصميم المنتجات'], ['Creative Technology', 'التقنية الإبداعية'], ['Project Management', 'إدارة المشاريع'], ['Innovation', 'الابتكار']];
  const row = `<span>${words.map(w => `${pk(w)}<b>✦</b>`).join('')}</span>`; $('#mq').innerHTML = row + row;

  /* ---------- grimoire ---------- */
  const book = $('#book'), cover = $('#bookCover');
  const setBook = open => { book.classList.toggle('open', open); cover.setAttribute('aria-expanded', open); if (open) { const r = book.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 30, { speed: 4 }); Snd.swell(); } else Snd.whoosh(); };
  cover.addEventListener('click', () => { if (!book.classList.contains('open')) setBook(true); });
  $('#bookClose').addEventListener('click', () => setBook(false));
  const chap = n => { $$('.chap').forEach(c => c.classList.toggle('on', c.dataset.chap === String(n))); $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.ch === String(n))); Snd.chime(n === 1 ? 2 : 4); };
  $$('.tabs button').forEach(b => b.addEventListener('click', () => chap(b.dataset.ch))); $$('[data-next]').forEach(b => b.addEventListener('click', () => chap(b.dataset.next)));
  const crystal = $('#crystal'), cc = $('#crystalCard');
  const setCrystal = o => { cc.classList.toggle('open', o); crystal.setAttribute('aria-expanded', o); if (o) { const r = crystal.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 18, { speed: 3 }); Snd.chime(6); } };
  crystal.addEventListener('click', e => { e.stopPropagation(); setCrystal(!cc.classList.contains('open')); });
  document.addEventListener('click', e => { if (!e.target.closest('#crystalCard')) setCrystal(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setCrystal(false); });

  /* ---------- featured exhibits ---------- */
  $('#feats').innerHTML = P.filter(p => p.feat).map((p, i) => `<a class="feat rv" href="project.html?id=${p.id}" data-id="${p.id}" aria-label="${pk(p.name)} — ${pk(p.title)}">
      <div class="fscene" style="--fglow:${p.scene.glow}" data-lazy></div>
      <div class="meta"><span class="num">${p.num}</span><div class="tags">${kindTag(p)}${catTags(p)}</div><h3 class="display">${pk(p.name)}</h3><p class="sub">${pk(p.title)}</p><p style="color:var(--ink-3);font-size:.92rem;max-width:30rem">${pk(p.overview).split(/[.。]/)[0]}.</p><span class="go"><span>${t('work.view')}</span><i><span class="arr flip-rtl">→</span></i></span></div></a>`).join('');
  $$('#feats .feat').forEach(a => { const p = P.find(x => x.id === a.dataset.id), box = $('.fscene', a); lazy(box, () => { box.innerHTML = K.S.hero(p); }); });

  /* ---------- archive: grid + filters + celestial map ---------- */
  const order = ['all', 'ai', 'product', 'mobile', 'hci', 'brand', 'impact', 'ux', 'visual', 'challenge'];
  $('#filters').innerHTML = order.map(c => `<button class="chip" data-f="${c}" aria-pressed="${c === 'all'}">${c === 'all' ? t('work.all') : t('cat.' + c)}</button>`).join('');
  $('#grid').innerHTML = P.map(p => `<a class="acard" href="project.html?id=${p.id}" data-id="${p.id}" data-cats="${p.cats.join(' ')}" data-glow>
      <div class="thumb" style="--tb:${p.kind === 'concept' ? p.scene.bg : p.bg};--ac:${p.accent}88">${p.kind === 'concept' ? '' : `<img src="${p.img}" alt="${pk(p.title)}" loading="lazy" decoding="async" class="${p.imgKind === 'cover' ? 'contain' : ''}">`}</div>
      <div class="abody"><div class="row"><span class="n">${p.num}</span>${kindTag(p)}</div><h4>${pk(p.name)}</h4><p>${p.kind === 'concept' ? pk(p.sub) : pk(p.desc)}</p><div class="tags">${catTags(p)}</div></div></a>`).join('');
  $$('#grid .acard').forEach(a => { const p = P.find(x => x.id === a.dataset.id); if (p.kind !== 'concept') return; const th = $('.thumb', a); lazy(th, () => { th.innerHTML = K.S.thumb(p); }); });

  const POS = { sidra: [180, 120], tamahhul: [400, 62], mizan: [610, 150], tawazun: [330, 235], masar: [560, 305], 'uqu-dine': [190, 335], balady: [820, 262], hibr: [790, 80], glassmorphism: [930, 168], 'artathon-1': [80, 235], 'artathon-5': [700, 375] };
  const svg = $('#cmap svg'); let s = '';
  let rng = 7; const rnd = () => (rng = (rng * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) s += `<circle cx="${(rnd() * 1000) | 0}" cy="${(rnd() * 420) | 0}" r="${(.4 + rnd() * .9).toFixed(1)}" fill="#fff" opacity="${(.15 + rnd() * .4).toFixed(2)}"/>`;
  order.slice(1).forEach(c => { const ids = P.filter(p => p.cats.includes(c)).map(p => p.id); s += `<g class="cl" data-cat="${c}">${ids.slice(1).map((id, i) => `<line x1="${POS[ids[i]][0]}" y1="${POS[ids[i]][1]}" x2="${POS[id][0]}" y2="${POS[id][1]}"/>`).join('')}</g>`; });
  P.forEach(p => { const [x, y] = POS[p.id], lab = pk(p.name); s += `<g class="st ${p.kind === 'concept' ? 'concept' : ''}" data-id="${p.id}" data-cats="${p.cats.join(' ')}" tabindex="0" role="link" aria-label="${lab}"><circle class="h" cx="${x}" cy="${y}" r="20"/><circle class="c" cx="${x}" cy="${y}" r="4.5"/><text x="${x}" y="${y - 16}" text-anchor="middle">${lab}</text></g>`; });
  svg.innerHTML = s;
  svg.addEventListener('click', e => { const st = e.target.closest('.st'); if (!st) return; const r = st.getBoundingClientRect(); window.M.go('project.html?id=' + st.dataset.id, 'portal', r.left + r.width / 2, r.top + r.height / 2); });
  svg.addEventListener('keydown', e => { if (e.key === 'Enter') e.target.closest('.st')?.dispatchEvent(new MouseEvent('click', { bubbles: true })); });
  svg.addEventListener('pointerover', e => { if (e.target.closest('.st')) Snd.chime(); });

  let cur = 'all';
  function setFilter(c) {
    cur = c; $$('#filters .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === c));
    const cm = $('#cmap'); cm.classList.toggle('f-active', c !== 'all');
    $$('.cl', cm).forEach(g => g.classList.toggle('on', g.dataset.cat === c)); $$('.st', cm).forEach(g => g.classList.toggle('on', c !== 'all' && g.dataset.cats.split(' ').includes(c)));
    let n = 0; const cards = $$('#grid .acard');
    cards.forEach(a => { const ok = c === 'all' || a.dataset.cats.split(' ').includes(c); if (ok) n++; if (ok) { a.hidden = false; requestAnimationFrame(() => a.classList.remove('out')); } else { a.classList.add('out'); setTimeout(() => { if (a.classList.contains('out')) a.hidden = true; }, reduce ? 0 : 420); } });
    $('#count').textContent = n + ' ' + t('work.count'); $('#empty').classList.toggle('show', n === 0);
  }
  $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; setFilter(b.dataset.f); Snd.chime(); const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 10, { speed: 2 }); });
  setFilter('all');

  /* ---------- craft ---------- */
  const ab = [['search', 's1'], ['layers', 's2'], ['spark', 's3'], ['users', 's4']];
  $('#abil').innerHTML = ab.map(([i, k], n) => `<article class="acell rv" style="--i:${n}" data-glow><span class="ico">${U.ic(i, 22, 1.5)}</span><span class="k">${t(k + 'k')}</span><h3 class="display">${t(k + 'h')}</h3><p>${t(k + 'p')}</p></article>`).join('');

  /* ---------- path ---------- */
  $('#pl').innerHTML = [1, 2, 3, 4, 5, 6, 7].map(n => `<div class="pi rv" style="--i:${n % 3}"><h3>${t('path.' + n + 'h')}</h3><p>${t('path.' + n + 'p')}</p></div>`).join('');

  /* ---------- celestial navigation ---------- */
  const secs = [['home', 'nav.home'], ['about', 'nav.about'], ['work', 'nav.work'], ['skills', 'nav.skills'], ['path', 'nav.path'], ['contact', 'nav.contact']];
  $('#starnav').innerHTML = secs.map(([id, k]) => `<a href="#${id}" data-star="${id}" aria-label="${t(k)}"><span>${t(k)}</span></a>`).join('');
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const id = en.target.id; $$('[data-nav]').forEach(a => a.classList.toggle('current', a.dataset.nav === id)); $$('[data-star]').forEach(a => a.classList.toggle('on', a.dataset.star === id)); } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(([id]) => io.observe($('#' + id)));

  apply(); window.M.reveals(); K.hydrate(document);
  if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 50);
})();
