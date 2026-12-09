/* =====================================================================
   تشغيل الموقع: التنقل، الظهور التدريجي، الأعمال، سجل الإنجازات، شريط الحالة
   اللغة: يعتمد على window.I18N (assets/js/i18n.js) ويعيد الرسم عند حدث 'langchange'
   ===================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let DATA = window.SITE_DATA || {};
  // وضع المعاينة من لوحة الإدارة: يعرض المسودة المحفوظة في المتصفح
  if (/[?&]preview=1/.test(location.search)) {
    try { const d = JSON.parse(localStorage.getItem('siteDraft')); if (d && d.base === DATA.updated && d.data && Array.isArray(d.data.projects) && Array.isArray(d.data.achievements)) DATA = d.data; } catch (e) {}
  }
  const PROJECTS = DATA.projects || [], ACH = DATA.achievements || [];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  // نص مختلط (عربي + لاتيني): يُعزل الجزء اللاتيني داخل <bdi> كي لا ينقلب ترتيب الكلمات
  const LATIN = /([A-Za-z0-9][A-Za-z0-9 .+\/:#&'\-]*[A-Za-z0-9+]|[A-Za-z0-9])/;
  const bidi = s => (window.I18N && I18N.lang === 'en') ? esc(s)
    : String(s ?? '').split(LATIN).map((part, i) => (i % 2 && /[A-Za-z]/.test(part)) ? `<bdi>${esc(part)}</bdi>` : esc(part)).join('');

  /* ---------- اللغة ---------- */
  const I = window.I18N || { lang: 'ar', en: false, pick: (o, f) => (o ? o[f] : '') };
  const isEn = () => I.lang === 'en';
  const tr = (ar, en) => (isEn() ? en : ar);
  const L = (o, f) => I.pick(o, f);                       // الحقل الإنجليزي إن وُجد وإلا العربي
  const CATS = {
    dev: { n: 'برمجة وتطوير', e: 'Development', c: '#2dd4bf' }, data: { n: 'بيانات ولوحات', e: 'Data & dashboards', c: '#60a5fa' },
    maps: { n: 'خرائط', e: 'Maps', c: '#f5b85b' }, training: { n: 'تدريب', e: 'Training', c: '#c084fc' },
    curriculum: { n: 'منهاج', e: 'Curriculum', c: '#f472b6' }, career: { n: 'مسار مهني', e: 'Career', c: '#f5b85b' },
    design: { n: 'تصميم وهوية', e: 'Design & identity', c: '#c084fc' }
  };
  const catName = c => { const k = CATS[c]; return k ? tr(k.n, k.e) : (c || ''); };
  const MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
  const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const monthName = m => (isEn() ? MONTHS_EN : MONTHS)[m - 1] || '';
  /* نسخة مترجمة من العمل تُمرَّر للعروض المرئية (الخطوات والوحدات) */
  const localize = p => !isEn() ? p : Object.assign({}, p, {
    title: L(p, 'title'), subtitle: L(p, 'subtitle'),
    steps: (p.steps || []).map(s => ({ t: L(s, 't'), d: L(s, 'd') })),
    modules: p.modules && p.modules.map(s => ({ t: L(s, 't'), d: L(s, 'd') }))
  });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- التنقل وشريط التقدم ---------- */
  const nav = $('#nav'), bar = $('#progressBar'), menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  const onScroll = () => {
    const h = document.documentElement, p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.width = (p * 100).toFixed(2) + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 30);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => { navLinks.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- القسم الحالي (يظهر في التنقل وشريط الحالة) ---------- */
  const sbLayer = $('#sbLayer'), sbScale = $('#sbScale');
  const scales = ['1:25,000', '1:10,000', '1:5,000', '1:2,500', '1:1,000', '1:500', '1:250', '1:100'];
  const sections = $$('section[data-layer]');
  const layerName = el => (isEn() && el.dataset.layerEn) || el.dataset.layer;
  let curSection = sections[0];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      curSection = e.target; const i = sections.indexOf(e.target);
      sbLayer.textContent = layerName(e.target); sbScale.textContent = scales[Math.min(i, scales.length - 1)];
      $$('a', navLinks).forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
  if (curSection) sbLayer.textContent = layerName(curSection);

  /* ---------- إحداثيات المؤشر (شبكة وهمية، للزينة فقط) ---------- */
  const sbC = $('#sbCoords');
  let docH = document.documentElement.scrollHeight;
  addEventListener('resize', () => { docH = document.documentElement.scrollHeight; }, { passive: true });
  addEventListener('load', () => { docH = document.documentElement.scrollHeight; });
  addEventListener('pointermove', e => {
    // إحداثيات شبكة محلية وهمية (ليست موقعاً حقيقياً)
    const lon = (e.clientX / innerWidth) * 5000, lat = ((e.clientY + scrollY) / docH) * 5000;
    sbC.textContent = `X ${lon.toFixed(1)} · Y ${lat.toFixed(1)}`;
  }, { passive: true });

  /* ---------- خطوط الكنتور في الواجهة ---------- */
  function contours() {
    const svg = $('#contours'); if (!svg) return;
    const w = svg.clientWidth || innerWidth, h = svg.clientHeight || innerHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    let out = '';
    [[w * .78, h * .35, 15], [w * .12, h * .85, 9]].forEach(([cx, cy, n], k) => {
      for (let i = 1; i <= n; i++) {
        const R = i * 38, pts = [];
        for (let a = 0; a <= 64; a++) {
          const t = a / 64 * Math.PI * 2, wob = 1 + Math.sin(t * 3 + i * .7 + k) * .08 + Math.cos(t * 5 - i * .4) * .05;
          pts.push(`${(cx + Math.cos(t) * R * wob * 1.25).toFixed(1)},${(cy + Math.sin(t) * R * wob).toFixed(1)}`);
        }
        out += `<path class="${i % 5 === 0 ? 'major' : ''}" d="M${pts.join('L')}Z"/>`;
      }
    });
    svg.innerHTML = out;
  }
  contours();
  let ctTimer = 0;
  addEventListener('resize', () => { clearTimeout(ctTimer); ctTimer = setTimeout(contours, 150); });

  /* ---------- الظهور التدريجي ---------- */
  const rev = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
  }), { threshold: .12 });
  const observeReveal = root => $$('.reveal:not(.in)', root).forEach((el, i) => { el.style.transitionDelay = Math.min(i % 6, 5) * 70 + 'ms'; rev.observe(el); });

  /* ---------- العدّادات ---------- */
  const cnt = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return; cnt.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, t0 = performance.now(), d = reduce ? 0 : 1400;
    const step = now => { const k = d ? Math.max(0, Math.min(1, (now - t0) / d)) : 1; el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('.count').forEach(c => cnt.observe(c));

  /* ---------- تأثير الكروت (يُربط بعد كل رسم) ---------- */
  const fx = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce;
  const CARD_SEL = '.work, .service, .skill-group, .cv-box, .t-card, .mini, .cert';
  const bindCard = c => {
    if (!fx || c.dataset.fx) return; c.dataset.fx = 1; c.classList.add('fx-card');
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) / r.width * 100 + '%'); c.style.setProperty('--my', (e.clientY - r.top) / r.height * 100 + '%');
      c.classList.add('tilting');
    });
    c.addEventListener('pointerleave', () => c.classList.remove('tilting'));
  };
  const bindCards = root => $$(CARD_SEL, root).forEach(bindCard);

  /* ---------- الأعمال ---------- */
  const works = $('#works');
  const projects = [...PROJECTS].sort((a, b) => (b.featured === true) - (a.featured === true));
  let workFilter = 'all';
  function renderWorks() {
    works.innerHTML = projects.map(p => `
      <article class="work reveal${p.featured ? ' featured' : ''}${workFilter !== 'all' && p.category !== workFilter ? ' hide' : ''}" data-id="${esc(p.id)}" data-cat="${esc(p.category)}">
        <div class="work-visual" aria-hidden="true">${window.Demos ? Demos.thumb(p.demo, localize(p)) : ''}</div>
        <div class="work-body">
          <span class="work-cat">${esc(catName(p.category))}</span>
          <h3><button type="button" class="work-open" aria-haspopup="dialog">${bidi(L(p, 'title'))}</button></h3>
          <p>${bidi(L(p, 'oneLiner'))}</p>
          <div class="work-foot"><span class="work-more">${tr('كيف يعمل؟ ←', 'How it works →')}</span><span class="lock">${tr('🔒 بيانات توضيحية', '🔒 Illustrative data')}</span></div>
        </div>
      </article>`).join('');
    observeReveal(works); bindCards(works);
  }
  $('#workFilters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#workFilters button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    workFilter = b.dataset.f;
    $$('.work', works).forEach(w => w.classList.toggle('hide', workFilter !== 'all' && w.dataset.cat !== workFilter));
  });
  works.addEventListener('click', e => { const w = e.target.closest('.work'); if (w) openProject(w.dataset.id); });

  /* ---------- نافذة تفاصيل العمل ---------- */
  const modal = $('#modal'), body = $('#modalBody');
  const BG = () => $$('header.nav, main, footer, .statusbar, .wa-float, .progress');
  let cleanup = () => {}, lastFocus = null, openId = null;
  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id); if (!p) return;
    if (!modal.classList.contains('open')) lastFocus = document.activeElement;
    cleanup(); cleanup = () => {};
    openId = id;
    body.innerHTML = `
      <div class="m-head"><span class="work-cat">${esc(catName(p.category))}</span><h2 id="mTitle">${bidi(L(p, 'title'))}</h2><p class="m-sub">${bidi(L(p, 'subtitle') || '')}</p></div>
      <div class="m-grid">
        <div class="m-block problem"><h4>${tr('المشكلة', 'The problem')}</h4><p>${bidi(L(p, 'problem'))}</p></div>
        <div class="m-block benefit"><h4>${tr('الفائدة', 'The benefit')}</h4><p>${bidi(L(p, 'benefit'))}</p></div>
      </div>
      <div class="m-section-title">${tr('كيف يعمل؟', 'How it works')}</div>
      <div class="steps">${(p.steps || []).map((s, i) => `<div class="step" data-s="${i}"><span class="step-n">${i + 1}</span><h5>${bidi(L(s, 't'))}</h5><p>${bidi(L(s, 'd'))}</p></div>`).join('')}</div>
      <div class="m-section-title">${tr('جرّبه بنفسك', 'Try it yourself')} <span class="lock">${tr('🔒 البيانات توضيحية، ويمكن شرح الأداة بالتفصيل عند الطلب', '🔒 Illustrative data; the tool can be explained in detail on request')}</span></div>
      <div class="demo" id="demoBox"></div>
      ${p.stats ? `<div class="m-stats">${p.stats.map(s => `<div class="m-stat"><b>${bidi(L(s, 'n'))}</b><span>${bidi(L(s, 'l'))}</span></div>`).join('')}</div>` : ''}
      <div class="m-tech tags">${(L(p, 'tech') || []).map(t => `<span class="tag strong">${esc(t)}</span>`).join('')}</div>`;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    BG().forEach(el => { el.inert = true; });
    $('.modal-box').scrollTop = 0;
    const demoClean = window.Demos ? Demos.mount(p.demo, $('#demoBox'), localize(p)) : () => {};
    // إضاءة الخطوات بالتتابع (تُلغى عند تقليل الحركة)
    let stepTimer = 0;
    if (!reduce) {
      const steps = $$('.step', body); let k = 0;
      if (steps.length) stepTimer = setInterval(() => { steps.forEach((s, i) => s.classList.toggle('on', i === k % steps.length)); k++; }, 1600);
    }
    cleanup = () => { clearInterval(stepTimer); demoClean && demoClean(); };
    $('.modal-close').focus();
  }
  function closeModal() {
    if (!modal.classList.contains('open')) return;
    cleanup(); cleanup = () => {}; openId = null;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    BG().forEach(el => { el.inert = false; });
    setTimeout(() => { if (!modal.classList.contains('open')) body.innerHTML = ''; }, 350);
    lastFocus && lastFocus.focus();
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); if (navLinks.classList.contains('open')) setMenu(false); }
    // حصر التنقل بالمفتاح Tab داخل النافذة
    if (e.key === 'Tab' && modal.classList.contains('open')) {
      const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', $('.modal-box')).filter(x => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- سجل الإنجازات ---------- */
  const logList = $('#logList'), logFilters = $('#logFilters');
  const ach = [...ACH].sort((a, b) => (b.year - a.year) || ((b.month || 0) - (a.month || 0)));
  const usedCats = [...new Set(ach.map(a => a.category))];
  let logCat = 'all', logAll = false;
  const LIMIT = 8;
  function renderLogFilters() {
    const btn = (c, label, n) => `<button type="button" class="${logCat === c ? 'active' : ''}" aria-pressed="${logCat === c}" data-c="${esc(c)}">${esc(label)} <small>(${n})</small></button>`;
    logFilters.innerHTML = btn('all', tr('الكل', 'All'), ach.length) + usedCats.map(c => btn(c, catName(c), ach.filter(a => a.category === c).length)).join('');
  }
  const countLabel = n => isEn() ? (n === 1 ? '1 achievement' : n + ' achievements')
    : (n === 1 ? 'إنجاز واحد' : n === 2 ? 'إنجازان' : n + (n <= 10 ? ' إنجازات' : ' إنجازاً'));
  function renderLog() {
    const list = ach.filter(a => logCat === 'all' || a.category === logCat);
    const shown = logAll ? list : list.slice(0, LIMIT);
    const years = [...new Set(shown.map(a => a.year))];
    logList.innerHTML = years.map(y => {
      const items = shown.filter(a => a.year === y), total = list.filter(a => a.year === y).length;
      return `<div class="log-year reveal"><div class="log-year-label">${esc(y)}<small>${countLabel(total)}</small></div><div class="log-items">` +
        items.map(a => { const cat = CATS[a.category] || { c: '#2dd4bf' }, tags = L(a, 'tags') || []; return `
          <article class="log-item" style="--c:${cat.c}">
            <div class="log-top"><span class="log-cat">${esc(catName(a.category))}</span>${a.month ? `<span class="log-month">${monthName(a.month)} ${esc(a.year)}</span>` : ''}</div>
            <h3>${bidi(L(a, 'title'))}</h3>${L(a, 'desc') ? `<p>${bidi(L(a, 'desc'))}</p>` : ''}
            ${tags.length ? `<div class="log-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
          </article>`; }).join('') + `</div></div>`;
    }).join('') + (list.length > LIMIT ? `<button type="button" class="btn btn-ghost btn-sm log-more" id="logMore" aria-expanded="${logAll}">${logAll ? tr('عرض أقل', 'Show less') : tr(`عرض كل الإنجازات (${list.length})`, `Show all achievements (${list.length})`)}</button>` : '');
    const more = $('#logMore'); if (more) more.addEventListener('click', () => { logAll = !logAll; renderLog(); if (!logAll) $('#log').scrollIntoView(); });
    observeReveal(logList); bindCards(logList); refreshBtns();
  }
  logFilters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    logCat = b.dataset.c; logAll = false; renderLogFilters(); renderLog();
  });

  /* ---------- أزرار تحميل السيرة: الإنجليزية أولاً في الوضع الإنجليزي ---------- */
  function syncCv() {
    const box = $('#cvBtns'); if (!box) return;
    const ar = $('[data-cv="ar"]', box), en = $('[data-cv="en"]', box), first = isEn() ? en : ar, second = isEn() ? ar : en;
    box.prepend(first);
    first.classList.add('btn-primary'); first.classList.remove('btn-ghost');
    second.classList.add('btn-ghost'); second.classList.remove('btn-primary');
  }

  /* ---------- التواصل: إرسال الرسالة عبر واتساب أو الإيميل ---------- */
  const PHONE = '963968621228', EMAIL = 'saddoursyr@gmail.com';
  const form = $('#msgForm');
  if (form) {
    let topicBtn = $('#topics button.active');
    $('#topics').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('#topics button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); }); topicBtn = b;
    });
    const setErr = on => { form.text.classList.toggle('bad', on); form.text.setAttribute('aria-invalid', String(on)); $('#mErr').hidden = !on; };
    form.text.addEventListener('input', () => setErr(false));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const via = (e.submitter && e.submitter.dataset.via) || 'wa';
      const name = form.name.value.trim(), msg = form.text.value.trim();
      if (!msg) { setErr(true); form.text.focus(); return; }
      const topic = topicBtn ? (isEn() ? topicBtn.dataset.tEn : topicBtn.dataset.t) : '';
      const body = isEn()
        ? `Hello Mohammad,\n${name ? `I am ${name}.\n` : ''}Regarding: ${topic}\n\n${msg}\n\n— Sent from your website`
        : `مرحباً أستاذ محمد،\n${name ? `أنا ${name}.\n` : ''}بخصوص: ${topic}\n\n${msg}\n\n— أُرسلت من موقعك الشخصي`;
      const subject = tr('رسالة من الموقع: ', 'Message from the website: ') + topic;
      if (via === 'wa') window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(body)}`, '_blank', 'noopener');
      else location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* زر واتساب العائم: يظهر بعد الواجهة ويختفي عند الوصول لقسم التواصل */
  const waF = $('#waFloat'), contactSec = $('#contact'), heroSec = $('.hero');
  if (waF && contactSec && heroSec) {
    let pastHero = false, atContact = false;
    const upd = () => waF.classList.toggle('show', pastHero && !atContact);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; upd(); }, { threshold: .2 }).observe(heroSec);
    new IntersectionObserver(([e]) => { atContact = e.isIntersecting; upd(); }, { threshold: .15 }).observe(contactSec);
  }

  /* ---------- الأزرار تنجذب للمؤشر (أجهزة الفأرة فقط) ---------- */
  let btns = [];
  function refreshBtns() { btns = $$('.btn'); }
  if (fx) {
    const RANGE = 70, PULL = .28, MAX = 8;
    let frame = 0;
    addEventListener('pointermove', e => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // قراءة كل المقاسات أولاً ثم الكتابة، لتجنّب إعادة حساب التخطيط مع كل زر
        const rects = btns.map(b => b.getBoundingClientRect());
        btns.forEach((b, i) => {
          const r = rects[i];
          if (r.bottom < -RANGE || r.top > innerHeight + RANGE || !r.width) return;
          const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
          const dist = Math.hypot(Math.max(0, Math.abs(dx) - r.width / 2), Math.max(0, Math.abs(dy) - r.height / 2));
          if (dist < RANGE) {
            const k = 1 - dist / RANGE;
            b.style.setProperty('--tx', Math.max(-MAX, Math.min(MAX, dx * PULL * k)) + 'px');
            b.style.setProperty('--ty', Math.max(-MAX, Math.min(MAX, dy * PULL * k)) + 'px');
            b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
            b.classList.add('near');
          } else if (b.classList.contains('near')) {
            b.classList.remove('near'); b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px');
          }
        });
      });
    }, { passive: true });
  }

  /* ---------- الرسم الأول وإعادة الرسم عند تبديل اللغة ---------- */
  function renderAll() {
    renderWorks(); renderLogFilters(); renderLog(); syncCv();
    if (curSection) sbLayer.textContent = layerName(curSection);
    refreshBtns();
  }
  renderAll();
  addEventListener('langchange', () => {
    renderAll();
    if (openId) openProject(openId);
    contours(); docH = document.documentElement.scrollHeight;
  });

  bindCards(document);
  observeReveal(document);
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- الوضع النهاري / الليلي ---------- */
  const themeBtn = $('#themeBtn');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';
  const syncThemeBtn = () => {
    if (!themeBtn) return;
    const en = document.documentElement.lang === 'en', light = isLight();
    themeBtn.setAttribute('aria-pressed', String(light));
    themeBtn.setAttribute('aria-label', light ? (en ? 'Switch to night mode' : 'التبديل إلى الوضع الليلي')
                                              : (en ? 'Switch to day mode' : 'التبديل إلى الوضع النهاري'));
    themeBtn.title = themeBtn.getAttribute('aria-label');
    if (metaTheme) metaTheme.content = light ? '#f6f3ec' : '#0a1220';
  };
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const root = document.documentElement, light = !isLight();
      if (!reduce) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 450); }
      if (light) root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
      try { localStorage.setItem('siteTheme', light ? 'light' : 'dark'); } catch (e) {}
      syncThemeBtn();
    });
    addEventListener('langchange', syncThemeBtn);
    syncThemeBtn();
  }
})();
