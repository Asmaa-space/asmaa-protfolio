/* ============ i18n — Arabic / English ============ */
(() => {
  const saved = localStorage.getItem('lang');
  const lang = saved || 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = localStorage.getItem('theme') || 'night';

  const STR = {
    'skip': ['Skip to content', 'تخطَّ إلى المحتوى'],
    'nav.home': ['Home', 'البداية'], 'nav.about': ['Grimoire', 'الكتاب'], 'nav.work': ['Archive', 'الأرشيف'],
    'nav.skills': ['Craft', 'القدرات'], 'nav.path': ['Path', 'المسار'], 'nav.contact': ['Contact', 'تواصل'],
    'ui.lang': ['العربية', 'EN'], 'ui.langLabel': ['Switch to Arabic', 'التبديل إلى الإنجليزية'],
    'ui.theme': ['Toggle night and day', 'تبديل الليل والنهار'], 'ui.sound': ['Toggle ambient sound', 'تشغيل أو إيقاف الصوت'],
    'ui.menu': ['Open menu', 'فتح القائمة'], 'ui.skipIntro': ['Skip', 'تخطّي'],
    'ui.soundOn': ['Ambient sound on', 'الصوت الهادئ مفعّل'], 'ui.soundOff': ['Sound off', 'الصوت متوقف'],

    'intro.line': ['Every great experience begins with a little magic.', 'كل تجربة عظيمة تبدأ بقليل من السحر.'],
    'intro.sub': ["Asmaa's Magical World", 'عالم أسماء السحري'],

    'hero.eyebrow': ['Asmaa Mohammed Alkabkabi · HCI Designer', 'أسماء محمد الكبكبي · مصممة تفاعل بشري حاسوبي'],
    'hero.h1': ['I design how people <em>meet</em> technology.', 'أصمّم كيف <em>يلتقي</em> الناس بالتقنية.'],
    'hero.sub': ['A multidisciplinary HCI designer between human–computer interaction, product design, creative technology and project leadership — turning understanding into experiences with a little magic.', 'مصممة تفاعل بشري حاسوبي متعددة التخصصات، أعمل بين التفاعل البشري الحاسوبي وتصميم المنتجات والتقنية الإبداعية وإدارة المشاريع — أحوّل الفهم إلى تجارب بقليل من السحر.'],
    'hero.cta1': ['Enter the archive', 'ادخل الأرشيف'], 'hero.cta2': ['Open the grimoire', 'افتح الكتاب'],
    'hero.m1k': ['Studying', 'أدرس'], 'hero.m1v': ['HCI · Umm Al-Qura University', 'التفاعل البشري الحاسوبي · جامعة أم القرى'],
    'hero.m2k': ['Based in', 'من'], 'hero.m2v': ['Makkah, Saudi Arabia', 'مكة المكرمة، السعودية'],
    'hero.m3k': ['Graduating', 'التخرج'], 'hero.m3v': ['June 2027 (expected)', 'يونيو 2027 (متوقع)'],
    'hero.scroll': ['Scroll to turn the page', 'مرّر لتقليب الصفحة'],

    'mq': ['Human-Computer Interaction', 'التفاعل البشري الحاسوبي'],

    'about.eyebrow': ['Chapter I — The Grimoire', 'الفصل الأول — الكتاب'],
    'about.h2': ['The person <em>behind</em> the pages.', 'من <em>خلف</em> الصفحات؟'],
    'about.lead': ['A small book of how I think. Open it.', 'كتاب صغير عن طريقة تفكيري. افتحه.'],
    'book.title': ["Asmaa's Grimoire", 'كتاب أسماء'], 'book.open': ['Open the book', 'افتح الكتاب'], 'book.close': ['Close', 'إغلاق'],
    'book.t1': ['I · Who', 'I · من أنا'], 'book.t2': ['II · How I think', 'II · كيف أفكّر'],
    'book.quote': ['“Small details make a big difference.”', '«التفاصيل الصغيرة تصنع فرقًا كبيرًا.»'],
    'book.who.h': ['Curious by nature. <em>Trained by people.</em>', 'فضول يقودني، <em>والناس يعلّمونني.</em>'],
    'book.who.p1': ["I'm a Human–Computer Interaction student at Umm Al-Qura University in Makkah. I'm drawn to the space between people and technology — how a screen can feel clear, kind and quietly surprising.", 'أنا طالبة في تخصص التفاعل البشري الحاسوبي بجامعة أم القرى في مكة المكرمة. يشدّني ما بين الإنسان والتقنية: كيف تكون الشاشة واضحة ولطيفة ومفاجئة بهدوء.'],
    'book.who.p2': ['I begin with understanding — people, context and the system around them — then design, prototype and refine until the experience feels inevitable.', 'أبدأ بالفهم — الناس والسياق والنظام المحيط — ثم أصمّم وأصنع النماذج وأصقل حتى تبدو التجربة حتمية.'],
    'book.p1h': ['People', 'الناس'], 'book.p1': ['Start with the person, not the screen.', 'نبدأ بالإنسان لا بالشاشة.'],
    'book.p2h': ['Systems', 'الأنظمة'], 'book.p2': ['Every interface lives inside a larger system.', 'كل واجهة تعيش داخل نظام أكبر.'],
    'book.p3h': ['Experiences', 'التجارب'], 'book.p3': ['Trust is built in the smallest details.', 'الثقة تُبنى في أصغر التفاصيل.'],
    'book.p4h': ['The bigger picture', 'الصورة الأكبر'], 'book.p4': ['Great work needs aligned teams, time and intent.', 'العمل العظيم يحتاج فرقًا وزمنًا وغاية متّسقة.'],
    'book.next': ['Turn the page', 'اقلب الصفحة'], 'book.prev': ['Back', 'رجوع'],
    'crystal.label': ['Touch the crystal', 'المس البلورة'],
    'crystal.h': ['Colophon — how this world was made', 'تذييل الكتاب — كيف صُنع هذا العالم'],
    'crystal.1': ['The entrance sigil is an octagram {8/3} — an eight-point star drawn by joining every third point, a geometry shared by many Islamic patterns.', 'رمز المدخل نجمة ثمانية {8/3} تُرسم بوصل كل نقطة ثالثة، هندسة تشترك فيها كثير من الزخارف الإسلامية.'],
    'crystal.2': ['Every project marked “Self-Initiated Design Concept” is an independent exploration. No clients, users, awards or results are claimed.', 'كل مشروع موسوم «مفهوم تصميمي ذاتي» استكشاف مستقل. لا عملاء ولا مستخدمين ولا جوائز ولا نتائج مُدّعاة.'],
    'crystal.3': ['Sound is off by default. Press S, or use the speaker icon. Press M, then A, then G, I, C for a surprise.', 'الصوت متوقف افتراضيًا. اضغط S أو أيقونة السماعة. اكتب MAGIC للمفاجأة.'],

    'work.eyebrow': ['Chapter II — The Archive', 'الفصل الثاني — الأرشيف'],
    'work.h2': ['Selected <em>exhibits.</em>', 'أعمال <em>مختارة.</em>'],
    'work.lead': ['Six self-initiated concept projects, each designed end to end — alongside the earlier work that shaped them.', 'ستة مشاريع مفاهيمية ذاتية صُمّمت من البداية إلى النهاية — بجانب الأعمال السابقة التي شكّلتها.'],
    'work.note': ['“Self-Initiated Design Concept” = independent exploration, not client work.', '«مفهوم تصميمي ذاتي» = استكشاف مستقل وليس عملًا لعميل.'],
    'work.all': ['All', 'الكل'], 'work.empty': ['Nothing in this constellation yet.', 'لا شيء في هذه الكوكبة بعد.'],
    'work.view': ['View case study', 'عرض دراسة الحالة'], 'work.count': ['exhibits', 'عرض'],
    'work.map': ['Celestial map — touch a star to filter', 'الخريطة السماوية — المس نجمة للتصفية'],
    'work.all2': ['All projects', 'كل المشاريع'],
    'cat.ai': ['AI', 'ذكاء اصطناعي'], 'cat.product': ['Product · SaaS', 'منتج · SaaS'], 'cat.mobile': ['Mobile', 'تطبيقات جوال'],
    'cat.hci': ['HCI Experiment', 'تجربة HCI'], 'cat.brand': ['Brand', 'هوية'], 'cat.impact': ['Social impact', 'أثر مجتمعي'],
    'cat.ux': ['UX Research', 'أبحاث UX'], 'cat.challenge': ['Challenges', 'تحديات'], 'cat.visual': ['Visual UI', 'واجهات بصرية'],
    'kind.concept': ['Self-Initiated Design Concept', 'مفهوم تصميمي ذاتي'], 'kind.work': ['Existing work', 'عمل سابق'],

    'skills.eyebrow': ['Chapter III — Craft', 'الفصل الثالث — الحِرفة'],
    'skills.h2': ['A map of <em>capabilities.</em>', 'خريطة <em>قدراتي.</em>'],
    'skills.lead': ['The disciplines I move between to understand a problem, shape a solution and carry it into the world.', 'التخصصات التي أتنقل بينها لفهم المشكلة وصياغة الحل وإيصاله إلى العالم.'],
    's1k': ['01 / Discover', '01 / اكتشاف'], 's1h': ['Understand before designing', 'أفهم قبل أن أصمّم'], 's1p': ['User research, interviews, needs analysis and journey mapping.', 'بحث المستخدم، المقابلات، تحليل الاحتياجات، ورسم رحلات المستخدم.'],
    's2k': ['02 / Design', '02 / تصميم'], 's2h': ['Turn ideas into experiences', 'أحوّل الأفكار إلى تجارب'], 's2p': ['Information architecture, wireframes, prototypes and interface design.', 'هندسة المعلومات، المخططات الهيكلية، النماذج الأولية، وتصميم الواجهات.'],
    's3k': ['03 / Refine', '03 / صقل'], 's3h': ['Care for every detail', 'أهتم بكل تفصيلة'], 's3p': ['Design systems, usability, accessibility and interaction design.', 'أنظمة التصميم، سهولة الاستخدام، إمكانية الوصول، وتصميم التفاعلات.'],
    's4k': ['04 / Lead', '04 / قيادة'], 's4h': ['Build with teams', 'أبني مع الفريق'], 's4p': ['Project management, documentation, planning and cross-discipline communication.', 'إدارة المشاريع، التوثيق، التخطيط، والتواصل بين التخصصات.'],
    'tools.h': ['Inventory — tools I use', 'الأدوات التي أستخدمها'],

    'path.eyebrow': ['Chapter IV — The Path', 'الفصل الرابع — المسار'],
    'path.h2': ['Where I have <em>led and learned.</em>', 'حيث <em>قُدت وتعلّمت.</em>'],
    'path.1h': ['Founder — “Ana Mosamem” (I Am a Designer)', 'مؤسِّسة مبادرة «أنا مصمم»'], 'path.1p': ['Launched and led a community initiative empowering emerging designers with tools and workshops grounded in human-centered principles.', 'أطلقتُ وقدتُ مبادرة مجتمعية لتمكين المصممين الناشئين بالأدوات وورش العمل المبنية على مبادئ التصميم المتمحور حول الإنسان.'],
    'path.2h': ['Lead — Redesigning the Balady platform', 'قيادة — إعادة تصميم منصة بلدي'], 'path.2p': ['A user-research study and interface redesign focused on accessibility and citizen experience.', 'دراسة بحثية وإعادة تصميم للواجهة مع التركيز على إمكانية الوصول وتجربة المواطن.'],
    'path.3h': ['Founder & Manager — uquhci educational website', 'مؤسِّسة ومديرة — موقع uquhci التعليمي'], 'path.3p': ['A specialised platform enriching Arabic HCI content for students at Umm Al-Qura University.', 'منصة متخصصة لإثراء المحتوى العربي في التفاعل البشري الحاسوبي لطلبة جامعة أم القرى.'],
    'path.4h': ['Oracle Academy — Student Ambassador', 'أوراكل أكاديمي — سفيرة الطلاب'], 'path.4p': ['Representing Oracle in the academic environment and sharing technical knowledge and cloud solutions with students.', 'تمثيل أوراكل في البيئة الأكاديمية ونقل المعرفة التقنية والحلول السحابية للطلبة.'],
    'path.5h': ['KBTAR — Head of Events & Vice-Chair of Content', 'نادي KBTAR — رئيسة الفعاليات ونائبة رئيس المحتوى'], 'path.5p': ['Led the planning of major technical events and supervised educational and technical content for the college.', 'قدتُ تخطيط الفعاليات التقنية الكبرى وأشرفتُ على المحتوى التعليمي والتقني للكلية.'],
    'path.6h': ['McKinsey Forward Program', 'برنامج ماكنزي فوروورد'], 'path.6p': ['Completed a professional development programme on leadership, complex problem-solving and digital transformation.', 'أكملتُ برنامج تطوير مهني في القيادة وحل المشكلات المعقدة والتحول الرقمي.'],
    'path.7h': ['B.Sc. Human-Computer Interaction — Umm Al-Qura University', 'بكالوريوس التفاعل البشري الحاسوبي — جامعة أم القرى'], 'path.7p': ["Dean's Honor List (multiple semesters). Expected graduation: June 2027.", 'قائمة عميد الشرف (عدة فصول). التخرج المتوقع: يونيو 2027.'],

    'contact.eyebrow': ['Chapter V — The Next Page', 'الفصل الخامس — الصفحة التالية'],
    'contact.h2': ['What shall we <em>write together?</em>', 'ما الذي <em>سنكتبه معًا؟</em>'],
    'contact.p': ['A project, a collaboration or an idea that deserves to exist — I would love to hear it.', 'مشروع أو تعاون أو فكرة تستحق أن ترى النور — يسعدني أن أسمعها.'],
    'contact.mail': ['Write to me', 'راسلني'], 'contact.wa': ['WhatsApp', 'واتساب'], 'contact.cv': ['Download CV', 'تحميل السيرة الذاتية'],
    'foot.made': ['Made with curiosity and a love of detail. © 2026', 'صُنع بفضول وحبّ للتفاصيل. © 2026'],
    'foot.top': ['Back to top', 'العودة للأعلى'], 'foot.replay': ['Replay the entrance', 'أعد مشهد الدخول'],

    'err.t': ['This page slipped out of the book.', 'هذه الصفحة سقطت من الكتاب.'], 'err.p': ['We could not find that chapter.', 'لم نعثر على هذا الفصل.'], 'err.b': ['Return to the archive', 'العودة إلى الأرشيف'],
    'load.t': ['Opening the chapter…', 'نفتح الفصل…'],
  };

  const L = (en, ar) => (lang === 'ar' ? ar : en);
  const t = k => (STR[k] ? STR[k][lang === 'ar' ? 1 : 0] : k);
  function apply(root = document) {
    root.querySelectorAll('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
    root.querySelectorAll('[data-ih]').forEach(el => { el.innerHTML = t(el.dataset.ih); });
    root.querySelectorAll('[data-ia]').forEach(el => {
      el.dataset.ia.split(';').forEach(p => { const [a, k] = p.split(':'); el.setAttribute(a.trim(), t(k.trim())); });
    });
  }
  window.A = { lang, L, t, STR, apply, isAr: lang === 'ar' };
})();
