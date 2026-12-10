/* ============ CASE STUDY RENDERER — 17 editorial chapters, lazily composed ============ */
(() => {
  'use strict';
  const { t, L, apply } = window.A, { $, $$, burst, Snd } = window.M, U = window.UI, K = window.Mock;
  const P = window.PROJECTS, pk = v => L(v[0], v[1]);
  const id = new URLSearchParams(location.search).get('id');
  const p = P.find(x => x.id === id);
  const root = $('#case');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const H = {
    overview: ['Overview', 'نظرة عامة'], challenge: ['The challenge', 'التحدي'], opportunity: ['The opportunity', 'الفرصة'], strategy: ['Design strategy', 'الاستراتيجية التصميمية'],
    research: ['Research approach', 'منهج البحث'], personas: ['User personas', 'شخصيات المستخدمين'], journey: ['User journey', 'رحلة المستخدم'], ia: ['Information architecture & flows', 'هندسة المعلومات والمسارات'],
    wires: ['Wireframes', 'المخططات الهيكلية'], explore: ['Design exploration', 'استكشاف التصميم'], identity: ['Visual identity & design system', 'الهوية البصرية ونظام التصميم'], final: ['Final interface', 'الواجهة النهائية'],
    proto: ['Interactive prototype', 'النموذج التفاعلي'], responsive: ['Responsive applications', 'التطبيقات المتجاوبة'], decisions: ['Design decisions', 'القرارات التصميمية'], reflect: ['Reflection & what’s next', 'التأمل وما بعده'],
  };
  const T = {
    back: ['Back to the archive', 'العودة إلى الأرشيف'], concept: ['Independent Concept Project', 'مشروع مفاهيمي مستقل'], conceptB: ['Self-Initiated Design Concept', 'مفهوم تصميمي ذاتي'],
    type: ['Discipline', 'التخصص'], tools: ['Built with', 'نُفّذ بـ'], role: ['Role', 'الدور'], roleV: ['Designer & front-end developer', 'مصمّمة ومطوّرة واجهات'], status: ['Status', 'الحالة'], statusV: ['Self-initiated · not client work', 'ذاتي المبادرة · ليس عمل عميل'], year: ['Year', 'السنة'],
    vision: ['Product vision', 'رؤية المنتج'], audience: ['Target audience', 'الجمهور المستهدف'], proposed: ['Proposed — not conducted', 'مقترح — لم يُنفَّذ'], proposedNote: ['These are the methods I would use. No research has been conducted for this concept.', 'هذه الطرق التي سأستخدمها. لم يُجرَ أي بحث لهذا المفهوم.'],
    goal: ['Goal', 'الهدف'], pain: ['Frustration', 'الإحباط'], feel: ['Emotional curve', 'المنحنى العاطفي'], pos: ['Positive', 'إيجابي'], neg: ['Frustrated', 'محبط'], opp: ['Opportunity', 'فرصة'], activity: ['Activity', 'النشاط'],
    sitemap: ['Site map', 'خريطة الموقع'], flows: ['Key user flows', 'مسارات المستخدم الرئيسية'], lofi: ['Low-fidelity structure — generated from the same components as the final UI.', 'هيكل منخفض الدقة — مولَّد من المكوّنات نفسها كالواجهة النهائية.'],
    chosen: ['Chosen direction', 'الاتجاه المختار'], palette: ['Colour palette', 'لوحة الألوان'], typo: ['Typography', 'الطباعة'], comps: ['Components & interaction states', 'المكوّنات وحالات التفاعل'], logo: ['Logo system', 'نظام الشعار'],
    layers: ['Layered screens', 'شاشات متراكبة'], browser: ['Web & mobile', 'ويب وجوال'], store: ['App-store presentation', 'عرض متجر التطبيقات'], social: ['Social campaign', 'حملة تواصل اجتماعي'], stationery: ['Brand stationery & packaging', 'القرطاسية والتغليف'],
    respNote: ['One interface, four compositions. Sidebars collapse, panels stack and density adapts — at 390, 834, 1280 and 1440 px.', 'واجهة واحدة بأربع تركيبات. تنطوي الأشرطة الجانبية وتتكدّس اللوحات وتتكيّف الكثافة — عند 390 و834 و1280 و1440 بكسل.'],
    next: ['Next exhibit', 'المعرض التالي'], reflection: ['Reflection', 'تأمل'], future: ['Future opportunities', 'فرص مستقبلية'],
    primary: ['Primary', 'أساسي'], secondary: ['Secondary', 'ثانوي'], focus: ['Focus', 'تركيز'], loading: ['Loading', 'تحميل'], disabled: ['Disabled', 'معطّل'], def: ['Default', 'افتراضي'], err: ['Error', 'خطأ'], buttons: ['Buttons', 'الأزرار'], inputs: ['Inputs', 'الحقول'], controls: ['Controls', 'عناصر التحكم'], cardsT: ['Card', 'بطاقة'],
    existing: ['Existing work', 'عمل سابق'], work: ['The work', 'العمل'], scrollHint: ['Scroll inside the frame ↓', 'مرّر داخل الإطار ↓'], related: ['Explore the concept projects', 'استكشف المشاريع المفاهيمية'], notaffil: ['Self-directed study — not affiliated with or commissioned by the platform’s owners.', 'دراسة ذاتية — غير مرتبطة بأصحاب المنصة ولا مُكلَّفة منهم.'],
  };
  const tt = k => pk(T[k]);

  /* ------- error state ------- */
  if (!p) {
    document.title = t('err.t') + ' — Asmaa';
    root.innerHTML = `<div class="state"><div><p class="eyebrow" style="justify-content:center">404</p><h1 class="display" style="font-size:var(--t-3xl);margin:1rem 0">${t('err.t')}</h1><p class="lead" style="margin:0 auto 2rem">${t('err.p')}</p><a class="btn btn-primary" href="index.html#work" data-tr="sweep">${t('err.b')}</a></div></div>`;
    window.M.ready(); return;
  }
  document.title = `${pk(p.name)} — ${pk(p.title)} · Asmaa Alkabkabi`;
  document.querySelector('meta[name=description]')?.setAttribute('content', pk(p.kind === 'concept' ? p.overview : p.desc));
  const idx = P.findIndex(x => x.id === p.id), nxt = P[(idx + 1) % P.length];
  const lazyEls = [];

  /* ------- shared builders ------- */
  const compSheet = pid => {
    const s = U.REG[pid], at = Object.entries(s.init || {}).map(([k, v]) => `data-${k}="${v}"`).join(' ');
    return `<div class="ui p-${pid} comp-sheet" ${at}>
      <div><h4>${tt('buttons')}</h4><div class="rowc"><button class="u-btn">${tt('primary')}</button><button class="u-btn ghost">${tt('secondary')}</button><button class="u-btn foc">${tt('focus')}</button><button class="u-btn ld">${tt('loading')}</button><button class="u-btn dis">${tt('disabled')}</button><button class="u-btn sm">Small</button></div></div>
      <div><h4>${tt('inputs')}</h4><div class="rowc"><div class="u-in" style="width:210px">${tt('def')}</div><div class="u-in foc" style="width:210px">${tt('focus')}</div><div class="u-in bad" style="width:210px">${tt('err')}</div></div></div>
      <div><h4>${tt('controls')}</h4><div class="rowc"><span class="u-tog on"></span><span class="u-tog"></span><div class="u-seg"><button aria-pressed="true">A</button><button aria-pressed="false">B</button><button aria-pressed="false">C</button></div><span class="u-chip">Chip</span><span class="u-pill">Pill</span><div class="u-bar" style="width:120px"><i style="width:62%"></i></div><span class="u-ico">${U.ic('spark', 17)}</span></div></div>
      <div><h4>${tt('cardsT')}</h4><div class="u-card" style="max-width:340px"><b>${pk(p.name)}</b><div class="u-mu u-sm" style="margin-top:4px">${pk(p.sub)}</div><div class="u-bar" style="margin-top:12px"><i style="width:70%"></i></div></div></div></div>`;
  };
  const journeySVG = () => {
    const J = p.journey, W = 1000, Hh = 250, xs = J.map((_, i) => 100 + i * 200), pts = J.map((j, i) => [xs[i], 210 - j.e * 170]);
    const d = U.curve(pts);
    return `<svg viewBox="0 0 ${W} ${Hh}" aria-label="${tt('feel')}" role="img"><defs><linearGradient id="jg" x1="0" x2="1"><stop stop-color="#ffa9d6"/><stop offset=".5" stop-color="#9b7dff"/><stop offset="1" stop-color="#a9e6ff"/></linearGradient><linearGradient id="jf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9b7dff" stop-opacity=".3"/><stop offset="1" stop-color="#9b7dff" stop-opacity="0"/></linearGradient></defs>
      <path d="M0 125H1000" stroke="var(--line-strong)" stroke-dasharray="4 6"/><text x="6" y="20" fill="var(--ink-3)" font-size="13" font-family="var(--f-body)">${tt('pos')}</text><text x="6" y="244" fill="var(--ink-3)" font-size="13" font-family="var(--f-body)">${tt('neg')}</text>
      <path d="${d}L${pts[pts.length - 1][0]} 250L${pts[0][0]} 250Z" fill="url(#jf)"/><path d="${d}" fill="none" stroke="url(#jg)" stroke-width="3.5" stroke-linecap="round"/>
      ${pts.map(([x, y], i) => `<g><circle cx="${x}" cy="${y}" r="16" fill="var(--bg-2)" stroke="var(--gold)" stroke-width="1.5"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="var(--gold)" font-size="14" font-family="var(--f-mono)">${i + 1}</text></g>`).join('')}</svg>`;
  };
  const tree = () => {
    const ar = p.ia.ar || {}, lbl = s => L(s, ar[s] || s);
    return `<div class="tree"><div class="root">${pk(p.ia.t)}</div><div class="branches">${p.ia.c.map(b => `<div class="br"><b>${pk(b.t)}</b>${b.c.map(c => `<span>${lbl(c)}</span>`).join('')}</div>`).join('')}</div></div>
      <div class="flows">${p.flows.map(f => `<div class="flow"><h4>${pk(f.n)}</h4><ol>${f.s.map(s => `<li><span>${pk(s)}</span></li>`).join('')}</ol></div>`).join('')}</div>`;
  };
  const wf = () => {
    const s = U.REG[p.id], m = s.mOrder.slice(0, 3), d = s.dOrder[0], a = p.scene.attr ? { attr: p.scene.attr } : {};
    return `<div class="wfpaper"><div class="wfrow">${m.map((id, i) => `<figure>${K.phone(U.render(p.id, 'm', id, { wf: true, ...a }))}<figcaption>0${i + 1} · ${id}</figcaption></figure>`).join('')}</div><figure class="wfrow big" style="display:block">${K.browser(U.render(p.id, 'd', d, { wf: true, ...a }), 'wireframe')}<figcaption style="margin-top:.8rem">${tt('lofi')}</figcaption></figure></div>`;
  };
  const demoBlock = () => {
    const d = p.demo, st = `style="--sbg:${p.scene.bg};--sglow:${p.scene.glow}"`, s = U.REG[p.id];
    if (d.type === 'board') return `<div class="demo-stage" ${st}><p class="hint">${pk(d.hint)}</p><div class="board-w" style="width:100%">${K.brandBoard()}</div><div style="width:100%;max-width:62rem">${K.browser(U.render('hibr', 'd', 'site'), p.url)}</div></div>`;
    const lap = `<div class="lap-w">${K.laptop(U.render(p.id, 'd', d.d || s.dOrder[0]))}</div>`;
    const ph = `<div class="phone-w">${K.phone(U.proto(p.id, 'm', { start: d.start || s.mOrder[0] }))}</div>`;
    if (d.type === 'phone') return `<div class="demo-stage" ${st}><p class="hint">${pk(d.hint)}</p>${ph}</div>`;
    return `<div class="demo-stage" ${st}><p class="hint">${pk(d.hint)}</p>${lap}</div>`;
  };

  /* ------- section map (concept) ------- */
  const sec = {
    overview: () => `<div class="cs-grid lead2"><div style="display:grid;gap:1.6rem"><p class="stmt rv">${pk(p.overview)}</p><div class="rv"><div class="eyebrow" style="margin-bottom:.8rem">${tt('vision')}</div><p class="prose">${pk(p.vision)}</p></div></div>
      <dl class="kv rv"><div><dt>${tt('role')}</dt><dd>${tt('roleV')}</dd></div><div><dt>${tt('type')}</dt><dd>${pk(p.type)}</dd></div><div><dt>${tt('tools')}</dt><dd>${pk(p.tools)}</dd></div><div><dt>${tt('audience')}</dt><dd>${pk(p.audience)}</dd></div><div><dt>${tt('status')}</dt><dd>${tt('statusV')}</dd></div></dl></div>`,
    challenge: () => `<p class="stmt rv">${pk(p.problem)}</p>`,
    opportunity: () => `<p class="stmt rv" style="color:var(--gold)">${pk(p.opportunity)}</p>`,
    strategy: () => `<div class="cs-grid two"><p class="prose rv">${pk(p.strategy)}</p><div class="cards3">${p.decisions.map((d, i) => `<div class="cardx rv" style="--i:${i}"><span class="n">0${i + 1}</span><h3>${pk(d.h)}</h3></div>`).join('')}</div></div>`,
    research: () => `<div class="notice rv" style="margin-bottom:2rem"><b>${tt('proposed')}</b><span>${tt('proposedNote')}</span></div><ol class="methods rv">${p.research.methods.map(m => `<li>${pk(m)}</li>`).join('')}</ol>`,
    personas: () => `<div class="cs-grid two">${p.personas.map((x, i) => `<div class="persona rv" style="--pa:${p.accent};--i:${i}"><div class="av"><b>${pk(x.n).trim().charAt(0)}</b></div><h3>${pk(x.n)}</h3><div class="mono">${pk(x.r)}</div><dl><div><dt>${tt('goal')}</dt><dd>${pk(x.g)}</dd></div><div><dt>${tt('pain')}</dt><dd>${pk(x.f)}</dd></div></dl></div>`).join('')}</div><p class="notice rv" style="margin-top:1.4rem"><span>${pk(p.persona_note)}</span></p>`,
    journey: () => `<div class="journey rv">${journeySVG()}<div class="stages">${p.journey.map((j, i) => `<div class="stg"><span class="mono">0${i + 1}</span><b>${pk(j.s)}</b><span>${pk(j.a)}</span><em>${tt('opp')}: ${pk(j.o)}</em></div>`).join('')}</div></div>`,
    ia: () => tree(),
    wires: () => wf(),
    explore: () => `<div class="expl">${p.explore.map((e, i) => `<div class="dir rv ${e.pick ? 'pick' : ''}" style="--i:${i}"><div class="sw">${e.sw.map(c => `<i style="background:${c}"></i>`).join('')}</div><h3>${pk(e.n)}</h3><p>${pk(e.d)}</p></div>`).join('')}</div>`,
    identity: () => `<div class="sub-h">${tt('palette')}</div><div class="pal rv">${p.palette.map(([a, b, h]) => `<div><i style="background:${h}"></i><span>${L(a, b)}<small>${h}</small></span></div>`).join('')}</div>
      <div class="sub-h">${tt('typo')}</div><div class="cs-grid two"><div class="specimen rv"><div class="big display" style="${p.id === 'tamahhul' ? 'font-family:var(--f-mono);letter-spacing:-.04em' : ''}">Aa أب</div><div class="mono">${p.typo.a}</div><div class="mono">${p.typo.b}</div></div><p class="prose rv">${pk(p.typo.note)}</p></div>
      ${p.id === 'hibr' ? `<div class="sub-h">${tt('logo')}</div>${K.brandBoard()}` : ''}
      <div class="sub-h">${tt('comps')}</div>${compSheet(p.id)}`,
    final: () => `<div class="sub-h">${tt('layers')}</div>${K.S.layers(p)}<div class="sub-h">${tt('browser')}</div>${K.S.browser(p)}<div class="sub-h">${tt('store')}</div>${K.S.store(p)}<div class="sub-h">${tt('social')}</div>${K.S.social(p)}${p.id === 'hibr' ? `<div class="sub-h">${tt('stationery')}</div>${K.brandBoard()}` : ''}`,
    proto: () => demoBlock(),
    responsive: () => `<p class="prose rv" style="margin-bottom:2rem">${tt('respNote')}</p>${K.S.family(p)}`,
    decisions: () => `<div class="dcards">${p.decisions.map((d, i) => `<div class="cardx rv" style="--i:${i}"><span class="n">0${i + 1}</span><h3>${pk(d.h)}</h3><p>${pk(d.p)}</p></div>`).join('')}</div>`,
    reflect: () => `<div class="reflect"><div><div class="eyebrow" style="margin-bottom:1rem">${tt('reflection')}</div><p class="stmt rv">${pk(p.reflect)}</p></div><div><div class="eyebrow" style="margin-bottom:1rem">${tt('future')}</div><ul class="future rv">${p.future.map(f => `<li>${pk(f)}</li>`).join('')}</ul></div></div>`,
  };
  const order = ['overview', 'challenge', 'opportunity', 'strategy', 'research', 'personas', 'journey', 'ia', 'wires', 'explore', 'identity', 'final', 'proto', 'responsive', 'decisions', 'reflect'];
  const light = new Set(['challenge', 'opportunity']);

  /* ------- existing work ------- */
  const existing = () => {
    const frame = p.imgKind === 'long' ? `<div class="frame scroll" data-hint="${tt('scrollHint')}" tabindex="0" role="region" aria-label="${esc(pk(p.title))}"><img src="${p.img}" alt="${esc(pk(p.title))}" loading="lazy" decoding="async"></div>` : `<div class="frame ${p.imgKind === 'cover' ? 'cover' : ''}"><img src="${p.img}" alt="${esc(pk(p.title))}" loading="lazy" decoding="async"></div>`;
    const rel = P.filter(x => x.kind === 'concept').slice(0, 3);
    return `<section class="cs-cover wrap" style="--cbg:${p.bg}">
        <a class="back enter" href="index.html#work" data-tr="sweep"><span class="flip-rtl">←</span> ${tt('back')}</a>
        <div class="cs-title"><span class="badge enter" style="--e:1">${tt('existing')}</span><h1 class="display split">${pk(p.title)}</h1><p class="sub rv">${pk(p.type)}</p></div>
        <dl class="cs-meta rv"><div><dt>${tt('type')}</dt><dd>${pk(p.type)}</dd></div><div><dt>${tt('role')}</dt><dd>${tt('roleV')}</dd></div></dl>
      </section>
      <section class="cs-sec"><div class="wrap"><div class="cs-head"><span class="cs-num">01</span><h2 class="display">${pk(H.overview)}</h2></div><div class="cs-grid lead2"><div style="display:grid;gap:1.4rem"><p class="stmt rv">${pk(p.desc)}</p>${p.body.map(b => `<p class="prose rv">${pk(b)}</p>`).join('')}</div></div></div></section>
      <section class="cs-sec"><div class="wrap"><div class="cs-head"><span class="cs-num">02</span><h2 class="display">${tt('work')}</h2></div><div class="shot rv">${frame}</div></div></section>
      <section class="cs-sec"><div class="wrap"><div class="cs-head"><span class="cs-num">03</span><h2 class="display">${tt('related')}</h2></div><div class="cards3">${rel.map(r => `<a class="cardx rv" href="project.html?id=${r.id}" data-glow><span class="n">${r.num}</span><h3>${pk(r.name)}</h3><p>${pk(r.sub)}</p></a>`).join('')}</div></div></section>`;
  };

  /* ------- compose page ------- */
  if (p.kind === 'work') root.innerHTML = existing() + nextBlock();
  else {
    root.innerHTML = `<section class="cs-cover wrap" style="--cbg:${p.scene.bg}">
        <a class="back enter" href="index.html#work" data-tr="sweep"><span class="flip-rtl">←</span> ${tt('back')}</a>
        <div class="cs-title"><span class="badge enter" style="--e:1">${tt('concept')}</span><h1 class="display split">${pk(p.name)}</h1><p class="sub enter" style="--e:3">${pk(p.title)}</p></div>
        <dl class="cs-meta enter" style="--e:4"><div><dt>${tt('type')}</dt><dd>${pk(p.type)}</dd></div><div><dt>${tt('role')}</dt><dd>${tt('roleV')}</dd></div><div><dt>${tt('tools')}</dt><dd>${pk(p.tools)}</dd></div><div><dt>${tt('status')}</dt><dd>${pk(T.conceptB)}</dd></div></dl>
        <div class="cs-hero-scene enter" style="--e:5">${K.S.hero(p)}</div></section>
      ${order.map((k, i) => `<section class="cs-sec" id="s-${k}" style="${light.has(k) ? 'padding-block:clamp(3rem,6vw,5.5rem)' : ''}"><div class="wrap"><div class="cs-head"><span class="cs-num">${String(i + 1).padStart(2, '0')}</span><h2 class="display">${pk(H[k])}</h2></div><div data-lz="${k}" style="min-height:${light.has(k) ? '4' : '20'}rem"></div></div></section>`).join('')}${nextBlock()}`;
    $$('[data-lz]').forEach(el => lazyEls.push(el));
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target; el.innerHTML = sec[el.dataset.lz](); el.style.minHeight = ''; K.hydrate(el); window.M.reveals(el); apply(el); }), { rootMargin: '700px 0px' });
    lazyEls.forEach(el => io.observe(el));
    // chapter index
    const toc = document.createElement('nav'); toc.className = 'toc enter'; toc.setAttribute('aria-label', 'Chapters');
    toc.innerHTML = order.map((k, i) => `<a href="#s-${k}" data-k="s-${k}" aria-label="${pk(H[k])}"><span>${String(i + 1).padStart(2, '0')} · ${pk(H[k])}</span></a>`).join(''); document.body.append(toc);
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.toc a').forEach(a => a.classList.toggle('on', a.dataset.k === e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.cs-sec[id]').forEach(s => so.observe(s));
  }
  function nextBlock() {
    return `<section class="nextp wrap"><span class="eyebrow" style="justify-content:center;position:relative">${tt('next')} · ${nxt.num}</span><a class="big display" href="project.html?id=${nxt.id}" data-tr="portal">${pk(nxt.name)} →</a><span class="tag ${nxt.kind === 'concept' ? 'tag-gold' : ''}" style="position:relative">${t('kind.' + (nxt.kind === 'concept' ? 'concept' : 'work'))}</span></section>`;
  }
  apply(); window.M.reveals(); K.hydrate(document);
  if (location.hash) setTimeout(() => { const t0 = $(location.hash); if (t0) t0.scrollIntoView(); }, 400);
})();
