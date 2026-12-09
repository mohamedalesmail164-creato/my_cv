/* =====================================================================
   الترجمة: العربية (الأصل في index.html) ↔ الإنجليزية (القاموس أدناه)
   ---------------------------------------------------------------------
   - كل عنصر يحمل data-i18n="key" يُستبدل محتواه بـ EN[key] في الوضع الإنجليزي،
     ويُحفظ نصه العربي الأصلي تلقائياً للرجوع إليه.
   - data-i18n-attr="aria-label:key;placeholder:key2" لترجمة الخصائص.
   - data-href-en="..." رابط بديل في الوضع الإنجليزي (مثل ملف السيرة الإنجليزي).
   - الاختيار يُحفظ في localStorage ('siteLang')، ويمكن فرضه بالرابط ?lang=en
   - يُطلق الحدث 'langchange' على window عند التبديل (يستمع له main.js).
   ===================================================================== */
(function () {
  const KEY = 'siteLang';
  const EN = {
    'meta.title': 'Mohammad Abdullah Saddour · GIS Trainer & QGIS Plugin Developer',
    'meta.desc': 'Mohammad Abdullah Saddour, GIS trainer and QGIS plugin developer. I turn geospatial data into interactive maps and dashboards that support decision-making.',

    'nav.home': 'Home', 'nav.services': 'Services', 'nav.work': 'Work', 'nav.log': 'Achievements',
    'nav.experience': 'Experience', 'nav.skills': 'Skills', 'nav.contact': 'Contact',
    'nav.cv': 'Download CV', 'nav.menu': 'Menu', 'brand.name': 'Mohammad Abdullah Saddour',

    'layer.hero': 'Home', 'layer.services': 'Services', 'layer.work': 'My work', 'layer.log': 'Achievements',
    'layer.experience': 'Experience', 'layer.skills': 'Skills', 'layer.about': 'About', 'layer.contact': 'Contact',

    'hero.eyebrow': '<span class="dot"></span> Available for training and projects',
    'hero.h1': 'Mohammad Abdullah <span class="hl">Saddour</span>',
    'hero.role': 'GIS Trainer · QGIS Plugin Developer',
    'hero.lead': 'I turn complex geospatial data into <b>interactive maps</b> and <b>analytical dashboards</b> that are quick to read and support decision-making.',
    'hero.cta': 'See my work <span class="arr">→</span>',
    'hero.cv': 'Download CV',
    'hero.s1': 'trainee cohorts', 'hero.s2': 'training workshops', 'hero.s3': 'plugin releases',
    'hero.photo': 'Photo of Mohammad Abdullah Saddour', 'hero.scroll': 'Scroll down',

    'srv.h': 'What I offer', 'srv.p': 'Three areas I know well, all serving one goal: clearer data and faster decisions.',
    'srv.1h': 'GIS training', 'srv.1p': 'Hands-on QGIS courses from zero to a professional map, using curricula I wrote myself.',
    'srv.1a': '5 trainee cohorts', 'srv.1b': 'Two training curricula',
    'srv.2h': 'QGIS plugin development', 'srv.2p': 'Python and JavaScript tools that save hours of work and turn layers into interactive web maps.',
    'srv.2b': 'Work offline',
    'srv.3h': 'Data & analytical dashboards', 'srv.3p': 'Database management and dashboards that show data quality and performance at a glance.',
    'srv.3a': 'Interactive dashboards and reports',
    'srv.4h': 'Websites &amp; visual identity', 'srv.4p': 'Modern, interactive websites, plus CVs and complete visual identities that reflect character and read at first glance.',
    'srv.4a': 'Responsive, interactive websites', 'srv.4b': 'CVs · logo · identity guide',
    'work.f.design': 'Design',
    'exp.4d': '2019 — Present', 'exp.4h': 'Web, CV &amp; Visual Identity Design', 'exp.4o': 'Freelance · individuals, companies, commercial and service offices',
    'exp.4l0': 'Design and build modern, interactive websites that adapt to every screen: personal sites, company profiles and data dashboards, with fast performance and a clear user experience.',
    'exp.4l1': 'Design professional CVs with a clear visual hierarchy that highlights strengths, in Arabic and English versions ready to print and send.',
    'exp.4l2': 'Create complete visual identities for companies and commercial and service offices: logo, colors, typefaces and stationery.',
    'exp.4l3': 'Prepare identity usage guides so the brand appears consistently across print and digital platforms.',
    'sk.ident': 'Visual identity design', 'sk.cvd': 'CV design', 'sk.guide': 'Brand guidelines', 'sk.web': 'Modern web development', 'sk.ux': 'User experience (UX)', 'sk.resp': 'Responsive design',

    'work.h': 'My work', 'work.p': 'Click any project to see its benefit and how it works in a short interactive demo.',
    'work.notice': 'All data in the demos is <b>illustrative, not real</b>. Each tool can be explained in detail on request.',
    'work.f.all': 'All', 'work.f.dev': 'Development', 'work.f.data': 'Data & dashboards', 'work.f.maps': 'Maps', 'work.f.training': 'Training',

    'log.h': 'Achievements log', 'log.p': 'What I delivered month by month, newest first.',

    'exp.h': 'Work experience', 'exp.p': 'My career path at a glance.',
    'exp.1d': '2025 — Present', 'exp.1b': 'Current role', 'exp.1h': 'Head of Database Management Office',
    'exp.1o': 'Government entity · Technical Support and Analysis',
    'exp.1l1': 'Supervise the office and organize its workflow.',
    'exp.1l2': 'Manage data, keeping it accurate and up to date.',
    'exp.1l3': 'Prepare data and reports to support decision-making.',
    'exp.2h': 'GIS and Office Applications Trainer', 'exp.gis': 'GIS Section',
    'exp.2l1': 'Trained <b>five cohorts</b> in QGIS, Excel and Word, and delivered <b>two</b> Interactive Report Design courses through to graduation.',
    'exp.2l2': 'Prepared training content and exercises, and assessed practical projects.',
    'exp.3h': 'QGIS Plugin and Spatial Data App Development',
    'exp.3l1': 'Interactive Map Exporter in two editions (Premium and Lite) across 40+ releases: 2D and 3D, reports and infographic video, and encryption.',
    'exp.3l2': 'Smart Edit Tools, and the Field Studio touch app for presentations.',
    'exp.3l4': 'Using AI tools to speed up coding, review code, and write documentation and training content.',
    'exp.3l3': 'A service request analysis system (React · TypeScript) and a real-time tracking system (FastAPI · PostGIS).',
    'exp.older': 'Earlier experience <span>(2013 — 2020)</span>',
    'exp.o1h': 'Freelance Data Modeler – COVID-19 Response', 'exp.o1o': 'Maharat Organization · Freelance · 6 months',
    'exp.o2h': 'AI Training Data Specialist', 'exp.o2o': 'Subul Organization · 4 months',
    'exp.o3h': 'Head of General Procurement Committee', 'exp.o3o': 'Khair &amp; Naqaa Association · 1 year',
    'exp.o4h': 'Member', 'exp.o4o': 'Youth of Change Team',
    'exp.o5h': 'Logistics Assistant (part-time)', 'exp.o5o': 'Doctors Without Borders (MSF) · 6 months',

    'sk.h': 'Skills', 'sk.p': 'The tools I use every day, grouped by purpose.',
    'sk.g1': 'Mapping &amp; spatial analysis', 'sk.g2': 'Programming &amp; development', 'sk.g3': 'Data &amp; databases', 'sk.g4': 'Design &amp; training',
    'sk.qgis': 'Advanced QGIS', 'sk.spatial': 'Spatial analysis', 'sk.dist': 'Distribution maps', 'sk.digit': 'Digitizing &amp; editing',
    'sk.crs': 'Coordinate systems', 'sk.db': 'Database management', 'sk.viz': 'Data analysis &amp; visualization', 'sk.aes': 'AES-GCM encryption',
    'sk.g5': 'AI tools', 'sk.ai1': 'AI-assisted programming', 'sk.ai2': 'Prompt engineering', 'sk.ai3': 'AI training data preparation', 'sk.ai4': 'Task automation &amp; document analysis', 'sk.ai5': 'Image &amp; visual content generation',
    'sk.present': 'Presentation', 'sk.curr': 'Curriculum writing',
    'sk.edu': 'Education', 'sk.eduT': 'Bachelor of Informatics Engineering', 'sk.eduS': 'Idlib University · 4th-year student (in progress)',
    'sk.lang': 'Languages', 'sk.ar': 'Arabic', 'sk.arL': 'Native', 'sk.en': 'English', 'sk.enL': 'Very good · technical',
    'sk.soft': 'Soft skills',
    'sk.softT': 'Presentation and classroom management · Explaining technical concepts simply · Curriculum writing · Scientific research · Leadership and teamwork',
    'sk.certs': 'Certificates &amp; courses',
    'c.1': 'Emergency Care for War Casualties', 'c.1o': 'Orange Organization',
    'c.2o': 'Martyr Abdulbaset Al-Sarout Center', 'c.pro': 'Professional Training Center',
    'c.5': 'Nursing', 'c.5o': 'Youth of Change League &amp; Arab Women League',

    'ab.quote': '“The best part of my work is watching a trainee master a tool they did not know before.”',
    'ab.text': 'I love turning complex data into maps the eye understands at a glance. Chess and puzzles give me the same joy as data analysis: finding the pattern and thinking several moves ahead. For me, training is a human relationship before it is a transfer of information.',
    'ab.i1': '♟ Chess', 'ab.i2': '🧩 Science puzzles', 'ab.i3': '📚 Reading', 'ab.i4': '⚽ Football', 'ab.i5': '🤝 Volunteering', 'ab.i6': '🌿 Nature',

    'ct.h': 'Let’s work together', 'ct.p': 'Write your message here and send it via WhatsApp or email in one click. I reply quickly.',
    'ct.about': 'Regarding', 'ct.t1': '🎓 Training course', 'ct.t2': '🧩 Project or tool', 'ct.t3': '💼 Job opportunity', 'ct.t4': '💬 Inquiry',
    'ct.name': 'Your name', 'ct.namePh': 'e.g. Ahmad', 'ct.msg': 'Your message *', 'ct.msgPh': 'Briefly describe what you need…',
    'ct.err': 'Please write your message first 🙂', 'ct.wa': 'Send via WhatsApp', 'ct.mail': 'Send by email',
    'ct.cvH': 'CV', 'ct.cvP': 'A concise PDF with experience, skills and education only, ready to print or attach to a job application.',
    'ct.cvAr': '⬇ Arabic', 'ct.waD': 'WhatsApp', 'ct.mailD': 'Email', 'ct.loc': '📍 Syria',
    'wa.float': 'Message me', 'wa.aria': 'Message me on WhatsApp',

    'ft.name': 'Mohammad Abdullah Saddour', 'ft.note': 'Designed like a map: every section is a layer.',
    'sb.layer': 'Layer', 'sb.coords': 'Coordinates', 'sb.scale': 'Scale',
    'modal.close': 'Close',
    'lang.btn': 'ع', 'lang.aria': 'التبديل إلى العربية'
  };

  const AR = {}; // يُملأ تلقائياً من نصوص الصفحة الأصلية
  const qs = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  let lang = (qs === 'en' || qs === 'ar') ? qs : (saved === 'en' ? 'en' : 'ar');

  const $$ = s => [...document.querySelectorAll(s)];
  function capture() {
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in AR)) AR[k] = el.innerHTML; });
    $$('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(p => {
      const [a, k] = p.split(':').map(x => x.trim()); if (a && k && !(('@' + k) in AR)) AR['@' + k] = el.getAttribute(a) || '';
    }));
    $$('[data-href-en]').forEach(el => { if (!el.dataset.hrefAr) el.dataset.hrefAr = el.getAttribute('href'); });
    if (!('meta.title' in AR)) { AR['meta.title'] = document.title; AR['meta.desc'] = (document.querySelector('meta[name="description"]') || {}).content || ''; }
  }

  function apply() {
    capture();
    const en = lang === 'en', html = document.documentElement;
    html.lang = en ? 'en' : 'ar'; html.dir = en ? 'ltr' : 'rtl';
    $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n, v = en ? EN[k] : AR[k]; if (v != null && el.innerHTML !== v) el.innerHTML = v; });
    $$('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(p => {
      const [a, k] = p.split(':').map(x => x.trim()); if (!a || !k) return;
      const v = en ? EN[k] : AR['@' + k]; if (v != null) el.setAttribute(a, v);
    }));
    $$('[data-href-en]').forEach(el => el.setAttribute('href', en ? el.dataset.hrefEn : el.dataset.hrefAr));
    document.title = en ? EN['meta.title'] : AR['meta.title'];
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = en ? EN['meta.desc'] : AR['meta.desc'];
  }

  function set(l) {
    if (l !== 'en' && l !== 'ar') return;
    lang = l; try { localStorage.setItem(KEY, l); } catch (e) {}
    apply();
    dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  window.I18N = {
    get lang() { return lang; },
    get en() { return lang === 'en'; },
    /** يعيد الحقل الإنجليزي (field_en) إن وُجد في الوضع الإنجليزي، وإلا العربي */
    pick(obj, field) { if (!obj) return ''; return (lang === 'en' && obj[field + '_en'] != null && obj[field + '_en'] !== '') ? obj[field + '_en'] : obj[field]; },
    t(key) { return lang === 'en' ? EN[key] : AR[key]; },
    set, toggle() { set(lang === 'en' ? 'ar' : 'en'); }
  };

  apply();
  const btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', () => window.I18N.toggle());
})();
