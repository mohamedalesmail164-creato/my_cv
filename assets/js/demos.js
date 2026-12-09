/* =====================================================================
   العروض المرئية التوضيحية — كل البيانات هنا وهمية ومولّدة عشوائياً
   Demos.thumb(type, project)  → SVG صغير لبطاقة العمل
   Demos.mount(type, el, project) → عرض تفاعلي داخل النافذة، يعيد دالة تنظيف
   ===================================================================== */
(function () {
  const W = 600, H = 340;
  const C = { acc: '#2dd4bf', blue: '#60a5fa', amber: '#f5b85b', red: '#f87171', purple: '#c084fc', line: 'rgba(148,180,220,.14)', muted: '#8fa3bd', card: '#121e33' };
  const NS = 'http://www.w3.org/2000/svg';

  /* مولّد أرقام شبه عشوائية ثابت (نفس الشكل في كل مرة) */
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  // البطاقات المصغّرة: slice (تملأ الإطار). العروض داخل النافذة: meet حتى لا يُقص المفتاح والشارات على الجوال
  const svgOpen = (extra = '', fit = 'slice') => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid ${fit}" xmlns="${NS}" ${extra}>`;
  const svgModal = (extra = '') => svgOpen(extra, 'meet');
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // إزالة حركات SMIL من الصور المصغّرة عند تفضيل تقليل الحركة
  const still = s => reduced() ? s.replace(/<animate(Motion)?\b[^>]*\/>/g, '') : s;
  /* عدّ عربي صحيح: 1، 2، 3–10 جمع، 11–99 مفرد منصوب، 100+ مفرد مجرور */
  function arCount(n, w) {
    const N = n.toLocaleString('ar-SY'), m = n % 100;
    if (n === 0) return w.zero;
    if (n === 1) return w.one;
    if (n === 2) return w.two;
    if (m >= 3 && m <= 10) return `${N} ${w.few}`;
    if (m >= 11) return `${N} ${w.many}`;
    return `${N} ${w.sing}`;
  }
  const esc = s => String(s ?? '').replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

  /* ---------- خريطة أساس وهمية ---------- */
  let UID = 0;
  function baseMap(seed = 7, opts = {}) {
    const r = rng(seed), u = 'bm' + (++UID);
    let s = `<defs>
      <pattern id="g${u}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.line}" stroke-width="1"/></pattern>
      <radialGradient id="land${u}" cx="50%" cy="45%" r="65%"><stop offset="0" stop-color="#16304a"/><stop offset="1" stop-color="#0f1f33"/></radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="#0b1527"/><rect width="${W}" height="${H}" fill="url(#g${u})"/>`;
    // كتلة "يابسة" متموجة
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2, rad = 0.82 + r() * 0.2;
      pts.push([300 + Math.cos(a) * 270 * rad, 170 + Math.sin(a) * 150 * rad]);
    }
    s += `<path d="${smooth(pts, true)}" fill="url(#land${u})" stroke="rgba(45,212,191,.25)" stroke-width="1.2"/>`;
    // طرق
    if (!opts.noRoads) {
      for (let i = 0; i < 5; i++) {
        const road = [];
        let x = 40 + r() * 80, y = 40 + r() * 260;
        for (let k = 0; k < 6; k++) { road.push([x, y]); x += 70 + r() * 40; y += (r() - .5) * 90; }
        s += `<path d="${smooth(road)}" fill="none" stroke="rgba(148,180,220,.18)" stroke-width="${i < 2 ? 2.2 : 1.2}"/>`;
      }
    }
    // نهر
    s += `<path d="M -10 250 C 120 220, 200 290, 320 250 S 520 200, 620 230" fill="none" stroke="rgba(96,165,250,.28)" stroke-width="5" stroke-linecap="round"/>`;
    return s;
  }
  function smooth(p, closed) {
    if (p.length < 2) return '';
    const pts = closed ? [p[p.length - 1], ...p, p[0], p[1]] : [p[0], ...p, p[p.length - 1]];
    let d = `M${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 2; i++) {
      const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)},${c2[0].toFixed(1)} ${c2[1].toFixed(1)},${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + (closed ? 'Z' : '');
  }
  function fakePoints(n, seed) {
    const r = rng(seed), hubs = [[180, 120], [400, 150], [300, 240], [470, 250]], out = [];
    for (let i = 0; i < n; i++) {
      const h = hubs[Math.floor(r() * hubs.length)];
      const a = r() * Math.PI * 2, d = Math.pow(r(), .7) * 85;
      out.push({ x: h[0] + Math.cos(a) * d * 1.3, y: h[1] + Math.sin(a) * d * .8, c: Math.floor(r() * 3), v: r() });
    }
    return out;
  }
  const CLS = [C.acc, C.blue, C.amber];

  /* أدوات مساعدة للعروض التفاعلية */
  function stage(el, bar, caption, tall) {
    el.innerHTML = `<div class="demo-bar">${bar}</div><div class="demo-stage${tall ? ' tall' : ''}"><span class="watermark">بيانات توضيحية</span></div>${caption ? `<div class="demo-caption">${caption}</div>` : ''}`;
    return el.querySelector('.demo-stage');
  }
  function buttons(el, on) {
    const btns = el.querySelectorAll('.demo-bar button[data-m]');
    btns.forEach(b => b.addEventListener('click', () => {
      if (!b.dataset.once) { btns.forEach(x => !x.dataset.once && x.classList.remove('active')); b.classList.add('active'); }
      on(b.dataset.m, b);
    }));
  }
  function svgPoint(svg, e) {
    const pt = svg.createSVGPoint(), m = svg.getScreenCTM(); pt.x = e.clientX; pt.y = e.clientY;
    if (!m) return { x: 0, y: 0 };
    const p = pt.matrixTransform(m.inverse());
    // حصر النقطة داخل إطار العرض حتى لا تخرج الرسومات عن الخريطة عند السحب
    return { x: Math.max(0, Math.min(W, p.x)), y: Math.max(0, Math.min(+svg.viewBox.baseVal.height || H, p.y)) };
  }

  /* =================================================================
     1) خريطة تفاعلية: نقاط / حرارية / تجميع / ثلاثي الأبعاد
     ================================================================= */
  function mapLayer(mode, pts) {
    let s = '';
    if (mode === 'points') {
      pts.forEach((p, i) => s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="${CLS[p.c]}" stroke="#0b1527" stroke-width="1" style="animation:popIn .5s ${i * 4}ms both"/>`);
      s += legend([['فئة أ', CLS[0]], ['فئة ب', CLS[1]], ['فئة ج', CLS[2]]]);
    } else if (mode === 'heat') {
      s += `<defs><radialGradient id="hg"><stop offset="0" stop-color="#fde68a" stop-opacity=".55"/><stop offset=".35" stop-color="#f97316" stop-opacity=".3"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient><filter id="hb"><feGaussianBlur stdDeviation="4"/></filter></defs><g filter="url(#hb)" style="mix-blend-mode:screen">`;
      pts.forEach(p => s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="30" fill="url(#hg)"/>`);
      s += `</g>` + legend([['كثافة منخفضة', '#7c3aed'], ['متوسطة', '#f97316'], ['عالية', '#fde68a']]);
    } else if (mode === 'cluster') {
      const cell = 90, bins = {};
      pts.forEach(p => { const k = Math.floor(p.x / cell) + ':' + Math.floor(p.y / cell); (bins[k] = bins[k] || []).push(p); });
      Object.values(bins).forEach(b => {
        const x = b.reduce((a, p) => a + p.x, 0) / b.length, y = b.reduce((a, p) => a + p.y, 0) / b.length;
        const rr = 12 + Math.sqrt(b.length) * 4.5, col = b.length > 25 ? C.amber : b.length > 10 ? C.acc : C.blue;
        s += `<g style="animation:popIn .5s both"><circle cx="${x}" cy="${y}" r="${rr + 6}" fill="${col}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${rr}" fill="${col}" opacity=".9"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#06231f" font-family="Segoe UI">${b.length}</text></g>`;
      });
      s += legend([['أقل من 10', C.blue], ['10 – 25', C.acc], ['أكثر من 25', C.amber]]);
    }
    return s;
  }
  function legend(items) {
    let s = `<g transform="translate(${W - 150} ${H - 22 - items.length * 20})"><rect x="-10" y="-14" width="150" height="${items.length * 20 + 14}" rx="8" fill="rgba(10,18,32,.85)" stroke="${C.line}"/>`;
    items.forEach((it, i) => s += `<circle cx="122" cy="${i * 20 - 1}" r="5" fill="${it[1]}"/><text x="110" y="${i * 20 + 4}" text-anchor="end" class="svg-text" font-size="12">${it[0]}</text>`);
    return s + '</g>';
  }
  const ANG = -30 * Math.PI / 180;
  function proj(x, y) {
    const dx = x - 300, dy = y - 170;
    return [300 + (dx * Math.cos(ANG) - dy * Math.sin(ANG)) * .85, 205 + (dx * Math.sin(ANG) + dy * Math.cos(ANG)) * .45];
  }
  function map3d(pts, seed) {
    let s = `<rect width="${W}" height="${H}" fill="#0b1527"/><g transform="translate(300 205) scale(.85 .45) rotate(-30) translate(-300 -170)">${baseMap(seed).replace(/<rect width="600" height="340" fill="#0b1527"\/>/, '')}</g>`;
    const cell = 45, bins = {};
    pts.forEach(p => { const k = Math.floor(p.x / cell) + ':' + Math.floor(p.y / cell); (bins[k] = bins[k] || { x: 0, y: 0, n: 0 }); bins[k].x += p.x; bins[k].y += p.y; bins[k].n++; });
    const bars = Object.values(bins).map(b => { const [px, py] = proj(b.x / b.n, b.y / b.n); return { px, py, h: 14 + b.n * 7, n: b.n }; }).sort((a, b) => a.py - b.py);
    s += `<defs><linearGradient id="bar3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.amber}"/><stop offset="1" stop-color="${C.acc}"/></linearGradient></defs>`;
    bars.forEach((b, i) => {
      s += `<g style="transform-origin:${b.px}px ${b.py}px;animation:grow .7s ${i * 30}ms both">
        <ellipse cx="${b.px}" cy="${b.py}" rx="9" ry="4" fill="rgba(0,0,0,.4)"/>
        <rect x="${b.px - 7}" y="${b.py - b.h}" width="14" height="${b.h}" fill="url(#bar3)" opacity=".92"/>
        <rect x="${b.px}" y="${b.py - b.h}" width="7" height="${b.h}" fill="#000" opacity=".22"/>
        <ellipse cx="${b.px}" cy="${b.py - b.h}" rx="7" ry="3" fill="#fde68a"/></g>`;
    });
    return s;
  }
  function mountMap(el) {
    const st = stage(el, `<button class="active" data-m="points">النقاط</button><button data-m="heat">خريطة حرارية</button><button data-m="cluster">تجميع</button><button data-m="3d">عرض 3D</button><button data-m="video">🎬 فيديو من البيانات</button>`,
      'بدّل بين أنماط العرض، وجرّب «فيديو من البيانات»: الإضافة تولّد فيديو إنفوغرافي تلقائياً من بيانات الخريطة نفسها.');
    const pts = fakePoints(140, 11);
    let stop = () => {};
    const draw = m => {
      stop(); stop = () => {};
      st.querySelector('svg')?.remove();
      if (m === 'video') { stop = playDataVideo(st); return; }
      st.insertAdjacentHTML('beforeend', svgModal() + (m === '3d' ? map3d(pts, 3) : baseMap(3) + mapLayer(m, pts)) + '</svg>');
    };
    buttons(el, draw); draw('points');
    return () => stop();
  }

  /* فيديو يتولّد من البيانات: تقسيم زمني، كاميرا تقترب من بؤرة كل فترة، ترجمة محسوبة، وخلاصة */
  function playDataVideo(st) {
    const periods = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران'];
    const zones = ['المنطقة أ', 'المنطقة ب', 'المنطقة ج', 'المنطقة د', 'المنطقة هـ', 'المنطقة و'];
    const hubs = [[170, 120], [420, 140], [300, 240], [470, 250], [200, 250], [380, 90]];
    const r = rng(99), pts = [], counts = [];
    periods.forEach((_, k) => {
      const n = 8 + Math.floor(r() * 16); counts.push(n);
      for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.pow(r(), .7) * 55; pts.push({ x: hubs[k][0] + Math.cos(a) * d * 1.3, y: hubs[k][1] + Math.sin(a) * d * .8, t: k, c: Math.floor(r() * 3) }); }
    });
    const peak = counts.indexOf(Math.max(...counts)), total = pts.length, segW = (W - 40) / periods.length;
    const T = 'font-family="Qomra, sans-serif"';
    st.classList.add('playing');
    st.insertAdjacentHTML('beforeend', svgModal() + `<rect width="${W}" height="${H}" fill="#050b14"/>
      <g id="vCam">${baseMap(17)}<g>${pts.map(p => `<circle class="vp" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="0" fill="${CLS[p.c]}"/>`).join('')}</g>
        <circle id="vRing" r="0" fill="none" stroke="${C.amber}" stroke-width="2"/></g>
      ${periods.map((_, k) => `<rect x="${W - 20 - (k + 1) * segW + 3}" y="12" width="${segW - 6}" height="4" rx="2" fill="rgba(255,255,255,.15)"/><rect class="vSeg" x="${W - 20 - (k + 1) * segW + 3}" y="12" width="0" height="4" rx="2" fill="${C.acc}"/>`).join('')}
      <g id="vLabel" opacity="0"><rect x="${W - 190}" y="26" width="170" height="40" rx="10" fill="rgba(5,11,20,.85)" stroke="${C.acc}"/><text id="vLabelT" x="${W - 32}" y="52" text-anchor="end" fill="#e7eef7" font-size="16" font-weight="700" ${T}></text></g>
      <g id="vCap" opacity="0"><rect x="60" y="${H - 52}" width="${W - 120}" height="34" rx="8" fill="rgba(5,11,20,.85)"/><text id="vCapT" x="${W / 2}" y="${H - 30}" text-anchor="middle" fill="#e7eef7" font-size="14" ${T}></text></g>
      <g id="vIntro"><rect width="${W}" height="${H}" fill="#050b14"/><text x="${W / 2}" y="${H / 2 - 8}" text-anchor="middle" fill="#e7eef7" font-size="26" font-weight="700" ${T}>ملخص السجلات · النصف الأول</text><text x="${W / 2}" y="${H / 2 + 24}" text-anchor="middle" fill="${C.acc}" font-size="14" ${T}>فيديو مولَّد تلقائياً من بيانات الخريطة</text></g>
      <g id="vOut" opacity="0"><rect width="${W}" height="${H}" fill="rgba(5,11,20,.82)"/><text x="${W / 2}" y="${H / 2 - 30}" text-anchor="middle" fill="${C.acc}" font-size="15" ${T}>الخلاصة</text>
        <text x="${W / 2}" y="${H / 2 + 6}" text-anchor="middle" fill="#e7eef7" font-size="24" font-weight="700" ${T}>إجمالي السجلات: ${total.toLocaleString('ar-SY')}</text>
        <text x="${W / 2}" y="${H / 2 + 38}" text-anchor="middle" fill="${C.amber}" font-size="15" ${T}>الذروة في ${periods[peak]} · ${zones[peak]}</text></g></svg>`);
    const svg = st.querySelector('svg'), q = s => svg.querySelector(s);
    const dots = [...svg.querySelectorAll('.vp')], segs = [...svg.querySelectorAll('.vSeg')];
    const cam = q('#vCam'), ring = q('#vRing'), intro = q('#vIntro'), out = q('#vOut'), label = q('#vLabel'), cap = q('#vCap');
    const cents = periods.map((_, k) => { const a = pts.filter(p => p.t === k); return [a.reduce((s, p) => s + p.x, 0) / a.length, a.reduce((s, p) => s + p.y, 0) / a.length]; });
    const INTRO = 1600, PER = 1900, OUT = 2600, END = INTRO + PER * periods.length + OUT;
    let raf = 0, t0 = -1, lastK = -1, alive = true;
    const back = x => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
    const loop = now => {
      if (!alive) return;
      if (t0 < 0) t0 = now; // نبدأ العدّ من أول إطار فعلي
      const el = Math.max(0, now - t0);
      intro.setAttribute('opacity', el < INTRO - 400 ? 1 : Math.max(0, 1 - (el - INTRO + 400) / 400));
      if (el >= INTRO && el < INTRO + PER * periods.length) {
        const k = Math.floor((el - INTRO) / PER), f = ((el - INTRO) % PER) / PER, s = Math.sin(Math.PI * f);
        const [cx, cy] = cents[k], x = 300 + (cx - 300) * s, y = 170 + (cy - 170) * s, z = 1 + .55 * s;
        cam.setAttribute('transform', `translate(300 170) scale(${z}) translate(${-x} ${-y})`);
        dots.forEach((d, i) => { const t = pts[i].t; d.setAttribute('r', t < k ? 3 : t === k ? Math.max(0, 5 * back(Math.min(1, f * 2.5))) : 0); d.setAttribute('opacity', t < k ? .35 : 1); });
        ring.setAttribute('cx', cx); ring.setAttribute('cy', cy); ring.setAttribute('r', 10 + f * 70); ring.setAttribute('opacity', Math.max(0, .9 - f));
        segs.forEach((g, i) => g.setAttribute('width', i < k ? segW - 6 : i === k ? (segW - 6) * f : 0));
        if (k !== lastK) {
          lastK = k; q('#vLabelT').textContent = periods[k] + ' 2026';
          q('#vCapT').textContent = `عدد السجلات: ${counts[k].toLocaleString('ar-SY')} · التركيز الأعلى قرب ${zones[k]}${k === peak ? ' · ذروة الفترة' : ''}`;
        }
        label.setAttribute('opacity', 1); cap.setAttribute('opacity', Math.min(1, f * 5));
      } else if (el >= INTRO + PER * periods.length) {
        cam.setAttribute('transform', ''); dots.forEach(d => { d.setAttribute('r', 3.5); d.setAttribute('opacity', 1); });
        segs.forEach(g => g.setAttribute('width', segW - 6)); ring.setAttribute('opacity', 0);
        label.setAttribute('opacity', 0); cap.setAttribute('opacity', 0);
        out.setAttribute('opacity', Math.min(1, (el - INTRO - PER * periods.length) / 500));
      }
      if (el < END) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(raf); st.classList.remove('playing'); };
  }

  /* =================================================================
     2) القياس والتحديد (Lite)
     ================================================================= */
  function mountMeasure(el) {
    const st = stage(el, `<button class="active" data-m="dist">قياس مسار</button><button data-m="area">قياس مساحة</button><button data-m="select">تحديد بالمستطيل</button><button data-m="clear" data-once="1">مسح</button>`,
      'انقر على الخريطة لإضافة نقاط القياس، أو اسحب مستطيلاً في وضع التحديد.');
    const pts = fakePoints(90, 21);
    st.insertAdjacentHTML('beforeend', svgModal('style="cursor:crosshair;touch-action:none"') + baseMap(5) +
      pts.map(p => `<circle class="mp" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${C.blue}" opacity=".85"/>`).join('') +
      `<g id="mLayer"></g><g id="mInfo"></g></svg>`);
    const svg = st.querySelector('svg'), layer = svg.querySelector('#mLayer'), info = svg.querySelector('#mInfo');
    let mode = 'dist', verts = [], drag = null;
    const KM = 0.045; // كل بكسل = 45 متراً (وهمي)
    const fmt = v => v.toLocaleString('ar-SY', { maximumFractionDigits: 2 });
    const badge = txt => info.innerHTML = `<g transform="translate(16 16)"><rect width="200" height="38" rx="10" fill="rgba(10,18,32,.9)" stroke="${C.acc}"/><text x="186" y="25" text-anchor="end" fill="#e7eef7" font-size="15" font-family="Qomra, sans-serif">${txt}</text></g>`;
    function render() {
      let s = '';
      if (verts.length) {
        const d = verts.map((v, i) => (i ? 'L' : 'M') + v.x.toFixed(1) + ' ' + v.y.toFixed(1)).join(' ');
        if (mode === 'area' && verts.length > 2) s += `<path d="${d}Z" fill="rgba(45,212,191,.18)" stroke="${C.acc}" stroke-width="2"/>`;
        else s += `<path d="${d}" fill="none" stroke="${C.acc}" stroke-width="2.5" stroke-dasharray="7 5"/>`;
        verts.forEach(v => s += `<circle cx="${v.x}" cy="${v.y}" r="5" fill="#0b1527" stroke="${C.amber}" stroke-width="2.5"/>`);
      }
      layer.innerHTML = s;
      if (mode === 'dist') {
        let L = 0; for (let i = 1; i < verts.length; i++) L += Math.hypot(verts[i].x - verts[i - 1].x, verts[i].y - verts[i - 1].y);
        badge(verts.length > 1 ? `المسافة: ${fmt(L * KM)} كم` : 'انقر لبدء القياس');
      } else if (mode === 'area') {
        let A = 0; for (let i = 0; i < verts.length; i++) { const a = verts[i], b = verts[(i + 1) % verts.length]; A += a.x * b.y - b.x * a.y; }
        badge(verts.length > 2 ? `المساحة: ${fmt(Math.abs(A / 2) * KM * KM)} كم²` : 'انقر 3 نقاط على الأقل');
      }
    }
    svg.addEventListener('pointerdown', e => {
      if (e.button > 0 || !e.isPrimary) return; // تجاهل الزر الأيمن واللمس المتعدد
      e.preventDefault();
      const p = svgPoint(svg, e);
      if (mode === 'select') { drag = { x: p.x, y: p.y }; try { svg.setPointerCapture(e.pointerId); } catch (_) {} return; }
      verts.push(p); render();
    });
    svg.addEventListener('pointermove', e => {
      if (!drag) return;
      const p = svgPoint(svg, e), x = Math.min(p.x, drag.x), y = Math.min(p.y, drag.y), w = Math.abs(p.x - drag.x), h = Math.abs(p.y - drag.y);
      layer.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(245,184,91,.12)" stroke="${C.amber}" stroke-dasharray="6 4"/>`;
      let n = 0;
      svg.querySelectorAll('.mp').forEach(c => { const cx = +c.getAttribute('cx'), cy = +c.getAttribute('cy'), inR = cx >= x && cx <= x + w && cy >= y && cy <= y + h; c.setAttribute('fill', inR ? C.amber : C.blue); c.setAttribute('r', inR ? 5 : 3.5); if (inR) n++; });
      badge(n ? 'تم تحديد ' + arCount(n, { one: 'معلم واحد', two: 'معلمَين', few: 'معالم', many: 'معلماً', sing: 'معلم' }) : 'لم يُحدَّد أي معلم');
    });
    const endDrag = () => { drag = null; };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => svg.addEventListener(t, endDrag));
    buttons(el, m => {
      drag = null;
      if (m === 'clear' || m !== mode) { verts = []; svg.querySelectorAll('.mp').forEach(c => { c.setAttribute('fill', C.blue); c.setAttribute('r', 3.5); }); }
      if (m !== 'clear') mode = m;
      if (mode === 'select') { layer.innerHTML = ''; badge('اسحب مستطيلاً للتحديد'); } else render();
    });
    // مثال جاهز عند الفتح
    verts = [{ x: 120, y: 230 }, { x: 220, y: 140 }, { x: 350, y: 170 }, { x: 460, y: 100 }]; render();
    return () => { drag = null; ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => svg.removeEventListener(t, endDrag)); };
  }

  /* =================================================================
     3) أدوات التحرير الذكية: قص / تعبئة فراغ
     ================================================================= */
  function mountEdit(el) {
    const st = stage(el, `<button data-m="cut" data-once="1">✂ قص المضلع</button><button data-m="fill" data-once="1">◧ تعبئة الفراغ</button><button data-m="reset" data-once="1">↺ إعادة</button>`,
      'مضلعان بينهما فراغ ناتج عن رقمنة يدوية. جرّب القص وتعبئة الفراغ.');
    const P = a => a.map(p => p.join(',')).join(' ');
    const A = [[80, 60], [280, 50], [290, 280], [90, 290]], B = [[320, 55], [520, 70], [510, 285], [310, 280]];
    const gap = [[280, 50], [320, 55], [310, 280], [290, 280]];
    const top = [[80, 60], [280, 50], [284.8, 160], [84.7, 169]], bot = [[84.7, 169], [284.8, 160], [290, 280], [90, 290]];
    const draw = (cut, filled) => {
      st.querySelector('svg')?.remove();
      let s = svgModal() + `<rect width="${W}" height="${H}" fill="#0b1527"/><g transform="translate(0 0)">`;
      s += `<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="${C.red}" stroke-width="2" opacity=".55"/></pattern></defs>`;
      if (!filled) s += `<polygon points="${P(gap)}" fill="url(#hatch)"/><text x="300" y="320" text-anchor="middle" fill="${C.red}" font-size="13" font-family="Qomra, sans-serif">فراغ بين المضلعين</text>`;
      else s += `<polygon points="${P(gap)}" fill="${C.purple}" opacity=".75" style="animation:popIn .6s both"/><text x="300" y="320" text-anchor="middle" fill="${C.purple}" font-size="13" font-family="Qomra, sans-serif">تمت التعبئة دون تداخل ✓</text>`;
      if (!cut) s += `<polygon points="${P(A)}" fill="rgba(45,212,191,.28)" stroke="${C.acc}" stroke-width="2"/>`;
      else s += `<polygon points="${P(top)}" fill="rgba(45,212,191,.32)" stroke="${C.acc}" stroke-width="2" style="animation:nudgeUp .6s both"/><polygon points="${P(bot)}" fill="rgba(245,184,91,.3)" stroke="${C.amber}" stroke-width="2" style="animation:nudgeDown .6s both"/>
        <line x1="50" y1="171" x2="320" y2="158" stroke="#fff" stroke-width="2" stroke-dasharray="8 6" style="animation:dash 1s linear both"/>`;
      s += `<polygon points="${P(B)}" fill="rgba(96,165,250,.25)" stroke="${C.blue}" stroke-width="2"/>`;
      [...A, ...B].forEach(p => s += `<rect x="${p[0] - 3.5}" y="${p[1] - 3.5}" width="7" height="7" fill="#0b1527" stroke="#e7eef7" stroke-width="1.5"/>`);
      s += `<text x="185" y="${cut ? 115 : 175}" text-anchor="middle" fill="#e7eef7" font-size="15" font-family="Qomra, sans-serif">${cut ? 'جزء 1' : 'مضلع أ'}</text>`;
      if (cut) s += `<text x="185" y="235" text-anchor="middle" fill="#e7eef7" font-size="15" font-family="Qomra, sans-serif">جزء 2</text>`;
      s += `<text x="415" y="175" text-anchor="middle" fill="#e7eef7" font-size="15" font-family="Qomra, sans-serif">مضلع ب</text></g></svg>`;
      st.insertAdjacentHTML('beforeend', s);
    };
    let cut = false, filled = false;
    buttons(el, m => { if (m === 'cut') cut = true; if (m === 'fill') filled = true; if (m === 'reset') cut = filled = false; draw(cut, filled); });
    draw(false, false);
  }

  /* =================================================================
     4) استوديو العروض: ارسم مساراً فيتحرك العنصر
     ================================================================= */
  function mountBrief(el) {
    const st = stage(el, `<button data-m="play" data-once="1">▶ تشغيل</button><button data-m="reset" data-once="1">↺ من البداية</button><button data-m="clear" data-once="1">مسح الرسم</button>`,
      'اسحب بالفأرة أو بإصبعك على الخريطة لرسم مسار جديد، وعند الإفلات يتحرك العنصر عليه تلقائياً.');
    st.insertAdjacentHTML('beforeend', svgModal('style="cursor:crosshair;touch-action:none"') + baseMap(9) +
      `<path id="bPath" fill="none" stroke="rgba(245,184,91,.35)" stroke-width="2" stroke-dasharray="4 6"/><path id="bTrail" fill="none" stroke="${C.amber}" stroke-width="3" stroke-linecap="round"/>
       <g id="bAsset"><circle r="16" fill="rgba(45,212,191,.18)"/><path d="M-10 -7 L12 0 L-10 7 L-5 0 Z" fill="${C.acc}" stroke="#0b1527" stroke-width="1.5"/></g>
       <g transform="translate(20 ${H - 34})"><rect width="${W - 40}" height="6" rx="3" fill="rgba(255,255,255,.08)"/><rect id="bTime" width="0" height="6" rx="3" fill="${C.acc}"/></g></svg>`);
    const svg = st.querySelector('svg'), path = svg.querySelector('#bPath'), trail = svg.querySelector('#bTrail'), asset = svg.querySelector('#bAsset'), time = svg.querySelector('#bTime');
    let pts = [[70, 250], [150, 190], [250, 210], [330, 130], [430, 150], [530, 90]], raf = 0, t0 = 0, drawing = null, timer = 0, alive = true;
    const setPath = () => { path.setAttribute('d', smooth(pts)); trail.setAttribute('d', ''); };
    const hasPath = () => !!path.getAttribute('d') && path.getTotalLength() > 0;
    function play() {
      cancelAnimationFrame(raf); clearTimeout(timer);
      if (!alive || !hasPath()) return; // لا يوجد مسار (بعد «مسح الرسم») أو أُغلقت النافذة
      const L = path.getTotalLength(), dur = 3200; t0 = performance.now();
      const step = now => {
        if (!alive) return;
        const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const p = path.getPointAtLength(e * L), q = path.getPointAtLength(Math.min(L, e * L + 1));
        asset.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI})`);
        trail.setAttribute('d', path.getAttribute('d')); trail.style.strokeDasharray = L; trail.style.strokeDashoffset = L * (1 - e);
        time.setAttribute('width', (W - 40) * k);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    let cleared = false;
    svg.addEventListener('pointerdown', e => {
      if (e.button > 0 || !e.isPrimary) return;
      e.preventDefault();
      const p = svgPoint(svg, e); drawing = [[p.x, p.y]];
      try { svg.setPointerCapture(e.pointerId); } catch (_) {}
      cancelAnimationFrame(raf); clearTimeout(timer);
    });
    svg.addEventListener('pointermove', e => {
      if (!drawing) return; const p = svgPoint(svg, e), l = drawing[drawing.length - 1];
      if (Math.hypot(p.x - l[0], p.y - l[1]) > 10) { drawing.push([p.x, p.y]); path.setAttribute('d', smooth(drawing)); }
    });
    const finish = () => {
      if (!drawing) return;
      if (drawing.length > 3) { pts = drawing; cleared = false; setPath(); play(); }
      else if (cleared) path.setAttribute('d', ''); // نقرة قصيرة بعد المسح: لا شيء يُرسم
      else setPath(); // نقرة قصيرة: أعد المسار السابق بدل بقايا الرسم
      drawing = null;
    };
    svg.addEventListener('pointerup', finish);
    svg.addEventListener('pointercancel', finish);
    buttons(el, m => {
      if (m === 'play') play();
      if (m === 'reset') {
        cancelAnimationFrame(raf); clearTimeout(timer); time.setAttribute('width', 0);
        if (!hasPath()) return;
        const p = path.getPointAtLength(0); asset.setAttribute('transform', `translate(${p.x} ${p.y})`); trail.style.strokeDashoffset = path.getTotalLength();
      }
      if (m === 'clear') { cancelAnimationFrame(raf); clearTimeout(timer); cleared = true; path.setAttribute('d', ''); trail.setAttribute('d', ''); asset.setAttribute('transform', 'translate(-50 -50)'); time.setAttribute('width', 0); }
    });
    setPath(); asset.setAttribute('transform', `translate(${pts[0][0]} ${pts[0][1]})`); if (!reduced()) timer = setTimeout(play, 300);
    return () => { alive = false; cancelAnimationFrame(raf); clearTimeout(timer); drawing = null; };
  }

  /* =================================================================
     5) لوحة متابعة الأداء
     ================================================================= */
  function mountDashboard(el) {
    const st = stage(el, `<button class="active" data-m="time">متوسط زمن الإنجاز</button><button data-m="count">عدد الطلبات</button>`,
      'اضغط على أي منطقة في المخطط السفلي لترى أداءها عبر الأشهر.', true);
    const regions = ['المنطقة أ', 'المنطقة ب', 'المنطقة ج', 'المنطقة د', 'المنطقة هـ', 'المنطقة و'];
    const r = rng(42), months = ['ك2', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'ت1', 'ت2', 'ك1'];
    const data = regions.map((_, i) => ({ time: months.map((_, m) => 28 + i * 6 + Math.sin(m / 2 + i) * 9 + r() * 8 - m * .9), count: months.map(() => Math.round(60 + r() * 140 + i * 15)) }));
    let metric = 'time', sel = -1;
    const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
    function draw() {
      const series = sel < 0 ? months.map((_, m) => avg(data.map(d => d[metric][m]))) : data[sel][metric];
      const unit = metric === 'time' ? 'دقيقة' : 'طلب';
      const total = metric === 'time' ? avg(series) : series.reduce((a, b) => a + b, 0);
      const last = series[series.length - 1], first = series[0], diff = ((last - first) / first) * 100;
      const good = metric === 'time' ? diff < 0 : diff > 0;
      let s = `<svg viewBox="0 0 600 440" xmlns="${NS}">` + `<rect width="600" height="440" fill="#0b1527"/>`;
      // بطاقات المؤشرات
      const kpis = [[metric === 'time' ? 'المتوسط العام' : 'الإجمالي', Math.round(total).toLocaleString('ar-SY') + ' ' + unit, C.acc], ['التغير خلال السنة', (diff > 0 ? '↑ ' : '↓ ') + Math.abs(Math.round(diff)).toLocaleString('ar-SY') + '٪', good ? C.acc : C.red], ['النطاق', sel < 0 ? 'كل المناطق' : regions[sel], C.amber]];
      kpis.forEach((k, i) => {
        const x = 600 - 20 - (i + 1) * 186 + 6;
        s += `<g transform="translate(${x} 18)"><rect width="180" height="64" rx="12" fill="${C.card}" stroke="${C.line}"/><rect x="176" y="12" width="4" height="40" rx="2" fill="${k[2]}"/>
          <text x="164" y="26" text-anchor="end" class="svg-text" font-size="12">${k[0]}</text><text x="164" y="52" text-anchor="end" fill="#e7eef7" font-size="19" font-weight="700" font-family="Qomra, sans-serif">${k[1]}</text></g>`;
      });
      // المخطط الخطي
      const lx = 40, ly = 100, lw = 540, lh = 140, mx = Math.max(...series) * 1.1, mn = Math.min(...series) * .85;
      const X = i => lx + lw - (i / 11) * lw, Y = v => ly + lh - ((v - mn) / (mx - mn)) * lh;
      for (let g = 0; g <= 3; g++) s += `<line x1="${lx}" x2="${lx + lw}" y1="${ly + g * lh / 3}" y2="${ly + g * lh / 3}" stroke="${C.line}"/>`;
      const line = series.map((v, i) => [X(i), Y(v)]);
      s += `<path d="${smooth(line)} L${X(11)} ${ly + lh} L${X(0)} ${ly + lh}Z" fill="rgba(45,212,191,.1)"/><path d="${smooth(line)}" fill="none" stroke="${C.acc}" stroke-width="2.5" style="stroke-dasharray:1200;animation:draw 1s both"/>`;
      line.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#0b1527" stroke="${C.acc}" stroke-width="2"/>`; if (i % 2 === 0) s += `<text x="${p[0]}" y="${ly + lh + 18}" text-anchor="middle" class="svg-text" font-size="11">${months[i]}</text>`; });
      // أعمدة المناطق
      const by = 290, bh = 120, vals = data.map(d => metric === 'time' ? avg(d.time) : d.count.reduce((a, b) => a + b, 0)), bm = Math.max(...vals);
      const bw = 540 / regions.length;
      vals.forEach((v, i) => {
        const h = (v / bm) * (bh - 24), x = 600 - 40 - (i + 1) * bw + 14, on = sel === i, dim = sel >= 0 && !on;
        s += `<g class="bar" data-i="${i}" style="cursor:pointer"><rect x="${x - 6}" y="${by - 6}" width="${bw - 16}" height="${bh + 26}" fill="transparent"/>
          <rect x="${x}" y="${by + bh - h}" width="${bw - 28}" height="${h}" rx="6" fill="${on ? C.amber : C.blue}" opacity="${dim ? .35 : .9}" style="transform-origin:${x}px ${by + bh}px;animation:growY .6s ${i * 60}ms both"/>
          <text x="${x + (bw - 28) / 2}" y="${by + bh - h - 6}" text-anchor="middle" fill="#e7eef7" font-size="12" font-family="Segoe UI">${Math.round(v)}</text>
          <text x="${x + (bw - 28) / 2}" y="${by + bh + 16}" text-anchor="middle" class="svg-text" font-size="12">${regions[i]}</text></g>`;
      });
      s += '</svg>';
      st.querySelector('svg')?.remove(); st.insertAdjacentHTML('beforeend', s);
      st.querySelectorAll('.bar').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; sel = sel === i ? -1 : i; draw(); }));
    }
    buttons(el, m => { metric = m; draw(); }); draw();
  }

  /* =================================================================
     6) لوحة جودة البيانات
     ================================================================= */
  function mountQuality(el) {
    const st = stage(el, `<button class="active" data-m="all">كل المصادر</button><button data-m="hi">اكتمال 80٪ فأكثر</button><button data-m="lo">أقل من 60٪</button>`,
      'كل عمود يمثل مصدر بيانات: الأخضر موثوق، الكهرماني يحتاج مراجعة، الأحمر ناقص.', true);
    const r = rng(77), src = ['المصدر 1', 'المصدر 2', 'المصدر 3', 'المصدر 4', 'المصدر 5', 'المصدر 6', 'المصدر 7', 'المصدر 8'].map(n => ({ n, v: Math.round(35 + r() * 64), rec: Math.round(200 + r() * 4800) }));
    function draw(f) {
      const rows = src.filter(s => f === 'hi' ? s.v >= 80 : f === 'lo' ? s.v < 60 : true).sort((a, b) => b.v - a.v);
      const avg = rows.length ? Math.round(rows.reduce((a, b) => a + b.v, 0) / rows.length) : 0;
      let s = `<svg viewBox="0 0 600 440" xmlns="${NS}"><rect width="600" height="440" fill="#0b1527"/>`;
      // مؤشر دائري
      const R = 52, Cc = 2 * Math.PI * R;
      s += `<g transform="translate(500 110)"><circle r="${R}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/><circle r="${R}" fill="none" stroke="${avg >= 80 ? C.acc : avg >= 60 ? C.amber : C.red}" stroke-width="12" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc * (1 - avg / 100)}" style="transition:stroke-dashoffset .8s"/>
        <text y="8" text-anchor="middle" fill="#e7eef7" font-size="28" font-weight="700" font-family="Segoe UI">${avg}%</text><text y="${R + 30}" text-anchor="middle" class="svg-text" font-size="13">متوسط الاكتمال</text>
        <text y="${R + 54}" text-anchor="middle" class="svg-text" font-size="13">${arCount(rows.length, { zero: 'لا مصادر', one: 'مصدر واحد', two: 'مصدران', few: 'مصادر', many: 'مصدراً', sing: 'مصدر' })} · ${arCount(rows.reduce((a, b) => a + b.rec, 0), { zero: 'لا سجلات', one: 'سجل واحد', two: 'سجلان', few: 'سجلات', many: 'سجلاً', sing: 'سجل' })}</text></g>`;
      rows.forEach((row, i) => {
        const y = 30 + i * 48, w = (row.v / 100) * 300, col = row.v >= 80 ? C.acc : row.v >= 60 ? C.amber : C.red;
        s += `<text x="400" y="${y + 18}" text-anchor="end" fill="#e7eef7" font-size="14" font-family="Qomra, sans-serif">${row.n}</text>
          <rect x="${400 - 310}" y="${y + 26}" width="300" height="10" rx="5" fill="rgba(255,255,255,.06)"/>
          <rect x="${400 - 10 - w}" y="${y + 26}" width="${w}" height="10" rx="5" fill="${col}" style="transform-origin:390px 0;animation:growX .7s ${i * 60}ms both"/>
          <text x="${400 - 310}" y="${y + 18}" fill="${col}" font-size="13" font-family="Segoe UI">${row.v}%</text>`;
      });
      if (!rows.length) s += `<text x="250" y="200" text-anchor="middle" class="svg-text" font-size="15">لا توجد مصادر ضمن هذا الفلتر</text>`;
      st.querySelector('svg')?.remove(); st.insertAdjacentHTML('beforeend', s + '</svg>');
    }
    buttons(el, draw); draw('all');
  }

  /* =================================================================
     7) التتبع اللحظي
     ================================================================= */
  function mountTracking(el) {
    const st = stage(el, `<button data-m="pause" data-once="1">⏸ إيقاف مؤقت</button><button data-m="speed" data-once="1">⏩ تسريع</button>`,
      'كل نقطة جهاز يرسل موقعه دورياً للخادم، والخريطة تُحدَّث تلقائياً بآخر موقع.');
    const routes = [[[40, 80], [160, 110], [260, 90], [380, 140], [560, 120]], [[60, 280], [180, 230], [300, 250], [420, 200], [560, 230]], [[300, 30], [290, 120], [320, 200], [300, 320]], [[120, 320], [150, 220], [230, 160], [330, 80], [420, 40]], [[560, 300], [470, 260], [400, 300], [300, 270], [200, 300]]];
    const cols = [C.acc, C.amber, C.blue, C.purple, C.red];
    let s = svgModal() + baseMap(13, { noRoads: true });
    routes.forEach((rt, i) => s += `<path id="rt${i}" d="${smooth(rt)}" fill="none" stroke="rgba(148,180,220,.22)" stroke-width="3" stroke-linecap="round"/>`);
    routes.forEach((_, i) => s += `<g id="car${i}"><circle r="14" fill="${cols[i]}" opacity=".18"><animate attributeName="r" values="8;18;8" dur="2s" repeatCount="indefinite"/></circle><circle r="6" fill="${cols[i]}" stroke="#0b1527" stroke-width="2"/><text y="-12" text-anchor="middle" fill="#e7eef7" font-size="11" font-family="Qomra, sans-serif">مركبة ${(i + 1).toLocaleString('ar-SY')}</text></g>`);
    s += `<g transform="translate(14 14)"><rect width="168" height="${routes.length * 22 + 34}" rx="10" fill="rgba(10,18,32,.9)" stroke="${C.line}"/><text x="154" y="22" text-anchor="end" fill="#e7eef7" font-size="13" font-family="Qomra, sans-serif">الأجهزة النشطة</text><g id="tlist"></g></g></svg>`;
    st.insertAdjacentHTML('beforeend', still(s));
    const svg = st.querySelector('svg'), paths = routes.map((_, i) => svg.querySelector('#rt' + i)), cars = routes.map((_, i) => svg.querySelector('#car' + i)), list = svg.querySelector('#tlist');
    const lens = paths.map(p => p.getTotalLength()); // حساب الطول مرة واحدة بدل كل إطار
    const prog = routes.map((_, i) => i * .2), spd = routes.map((_, i) => .0009 + i * .00025);
    let raf = 0, run = !reduced(), mult = 1, last = -1, tick = 0, alive = true;
    let placed = false;
    const loop = now => {
      if (!alive) return;
      // أول إطار: زمن rAF قد يسبق performance.now() فيصبح الفرق سالباً
      const dt = last < 0 ? 0 : Math.max(0, Math.min(50, now - last)); last = now;
      if (run || !placed) paths.forEach((p, i) => { if (run) prog[i] = (prog[i] + spd[i] * dt * mult / 16) % 1; const q = p.getPointAtLength(prog[i] * lens[i]); cars[i].setAttribute('transform', `translate(${q.x} ${q.y})`); });
      placed = true;
      if (now - tick > 500) {
        tick = now;
        list.innerHTML = cars.map((_, i) => `<g transform="translate(0 ${44 + i * 22})"><circle cx="150" cy="-4" r="4" fill="${cols[i]}"/><text x="140" text-anchor="end" fill="#c9d6e6" font-size="12" font-family="Qomra, sans-serif">مركبة ${(i + 1).toLocaleString('ar-SY')}</text><text x="14" fill="${C.muted}" font-size="11" font-family="Qomra, sans-serif">${(run ? Math.round((40 + i * 9 + Math.sin(now / 900 + i) * 8) * mult) : 0).toLocaleString('ar-SY')} كم/س</text></g>`).join('');
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    buttons(el, (m, b) => {
      if (m === 'pause') { run = !run; tick = 0; b.textContent = run ? '⏸ إيقاف مؤقت' : '▶ متابعة'; }
      if (m === 'speed') { mult = mult === 1 ? 3 : 1; tick = 0; b.textContent = mult === 1 ? '⏩ تسريع' : '⏪ سرعة عادية'; }
    });
    if (!run) el.querySelector('[data-m="pause"]').textContent = '▶ متابعة'; // تقليل الحركة: لا تشغيل تلقائي
    return () => { alive = false; cancelAnimationFrame(raf); };
  }

  /* =================================================================
     8) دمج الطبقات
     ================================================================= */
  function mountMerge(el) {
    const st = stage(el, `<button data-m="go" data-once="1">⇢ ادمج الطبقات</button><button data-m="reset" data-once="1">↺ إعادة</button>`, 'ملفات متفرقة تتحول إلى طبقة واحدة موحّدة.');
    const r = rng(5), files = Array.from({ length: 10 }, (_, i) => ({ x: 40 + r() * 470, y: 30 + r() * 230, c: CLS[i % 3] }));
    let s = svgModal() + `<rect width="${W}" height="${H}" fill="#0b1527"/>`;
    files.forEach((f, i) => s += `<g class="mf" style="transform:translate(${f.x}px,${f.y}px);transition:transform .9s cubic-bezier(.6,0,.2,1) ${i * 50}ms, opacity .4s ${900 + i * 50}ms"><rect width="44" height="54" rx="6" fill="${C.card}" stroke="${f.c}" stroke-width="1.5"/><path d="M8 16h28M8 26h28M8 36h18" stroke="${f.c}" stroke-width="2.5" opacity=".6"/></g>`);
    s += `<g id="mOut" style="opacity:0;transition:opacity .5s 1.3s, transform .5s 1.3s;transform:translate(255px,110px) scale(.6);transform-origin:45px 55px"><rect width="90" height="110" rx="10" fill="rgba(45,212,191,.15)" stroke="${C.acc}" stroke-width="2.5"/><path d="M16 30h58M16 48h58M16 66h58M16 84h36" stroke="${C.acc}" stroke-width="3" opacity=".8"/></g>
      <text id="mTxt" x="300" y="310" text-anchor="middle" fill="${C.muted}" font-size="15" font-family="Qomra, sans-serif">10 ملفات متفرقة</text></svg>`;
    st.insertAdjacentHTML('beforeend', s);
    const svg = st.querySelector('svg'), out = svg.querySelector('#mOut'), txt = svg.querySelector('#mTxt');
    let timer = 0;
    buttons(el, m => {
      const go = m === 'go';
      clearTimeout(timer); // نقرات متتالية سريعة: لا يكتب مؤقت قديم نصاً خاطئاً
      svg.querySelectorAll('.mf').forEach((g, i) => { g.style.transform = go ? 'translate(278px,138px) scale(.5)' : `translate(${files[i].x}px,${files[i].y}px)`; g.style.opacity = go ? 0 : 1; });
      out.style.opacity = go ? 1 : 0; out.style.transform = go ? 'translate(255px,95px) scale(1)' : 'translate(255px,110px) scale(.6)';
      const setTxt = () => { txt.textContent = go ? 'طبقة واحدة موحّدة ✓ (10 ملفات في ثانية واحدة)' : '10 ملفات متفرقة'; txt.setAttribute('fill', go ? C.acc : C.muted); };
      if (go) timer = setTimeout(setTxt, 1400); else setTxt();
    });
    return () => clearTimeout(timer);
  }

  /* =================================================================
     9) الخرائط المطبوعة: التسلسل البصري
     ================================================================= */
  function mountPoster(el) {
    const parts = [['title', '١ العنوان', 'الرسالة الأساسية بكلمات قليلة؛ أول ما تراه العين.'], ['map', '٢ الخريطة', 'العنصر الأكبر، وتصنيف لوني واحد يخدم الرسالة.'], ['legend', '٣ المفتاح', 'مختصر وقريب من الخريطة، لا يحتاج القارئ للبحث عنه.'], ['kpi', '٤ المؤشرات', 'أرقام داعمة تؤكد ما تقوله الخريطة.']];
    const st = stage(el, parts.map(p => `<button data-m="${p[0]}">${p[1]}</button>`).join(''), '<span id="pCap">اختر عنصراً لترى دوره في تسلسل القراءة.</span>');
    const r = rng(31);
    let cells = '';
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const v = r(); cells += `<rect x="${200 + i * 36}" y="${70 + j * 36}" width="35" height="35" fill="${v > .75 ? '#0f766e' : v > .45 ? '#14b8a6' : v > .2 ? '#5eead4' : '#ccfbf1'}" opacity=".85"/>`; }
    const s = svgModal() + `<rect width="${W}" height="${H}" fill="#0b1527"/>
      <rect x="40" y="14" width="520" height="314" rx="6" fill="#f8fafc"/>
      <g data-p="title"><rect x="56" y="26" width="488" height="34" rx="4" fill="#0f2a3d"/><rect x="380" y="37" width="150" height="12" rx="3" fill="#fff"/><rect x="300" y="40" width="70" height="7" rx="3" fill="#7dd3fc"/></g>
      <g data-p="map" class="blurred"><rect x="196" y="66" width="332" height="188" fill="#e2e8f0"/>${cells}</g>
      <g data-p="legend"><rect x="56" y="66" width="128" height="110" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>${['#0f766e', '#14b8a6', '#5eead4', '#ccfbf1'].map((c, i) => `<rect x="160" y="${80 + i * 22}" width="14" height="14" fill="${c}"/><rect x="72" y="${83 + i * 22}" width="80" height="7" rx="3" fill="#94a3b8"/>`).join('')}</g>
      <g data-p="kpi">${[0, 1, 2].map(i => `<rect x="${56 + i * 164}" y="262" width="152" height="54" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><rect x="${150 + i * 164}" y="274" width="44" height="14" rx="3" fill="#0f766e"/><rect x="${116 + i * 164}" y="296" width="78" height="7" rx="3" fill="#94a3b8"/>`).join('')}
      <rect x="56" y="182" width="128" height="72" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>${[0, 1, 2, 3].map(i => `<rect x="${70 + i * 28}" y="${240 - (20 + i * 9)}" width="18" height="${20 + i * 9}" fill="#14b8a6"/>`).join('')}</g></svg>`;
    st.insertAdjacentHTML('beforeend', s);
    const cap = el.querySelector('#pCap');
    buttons(el, m => {
      st.querySelectorAll('[data-p]').forEach(g => { g.style.transition = 'opacity .3s'; g.style.opacity = g.dataset.p === m ? 1 : .18; });
      const p = parts.find(x => x[0] === m); cap.innerHTML = `<b style="color:${C.acc}">${p[1]}:</b> ${p[2]}`;
    });
  }

  /* =================================================================
     10) المناهج: رحلة المتدرب
     ================================================================= */
  function mountCurriculum(el, proj) {
    const mods = proj.modules || [];
    el.innerHTML = `<div class="demo-stage" style="aspect-ratio:auto;min-height:340px"><div class="mods"><ul class="mods-list">${mods.map((m, i) => `<li><button data-i="${i}"><i>${(i + 1).toLocaleString('ar-SY')}</i>${esc(m.t)}</button></li>`).join('')}</ul><div class="mods-detail" id="modD"></div></div></div><div class="demo-caption">اضغط على أي وحدة لترى موقعها في رحلة المتدرب.</div>`;
    const btns = el.querySelectorAll('.mods-list button'), d = el.querySelector('#modD');
    const show = i => {
      btns.forEach((b, k) => { b.classList.toggle('active', k === i); b.classList.toggle('done', k < i); });
      const pct = Math.round(((i + 1) / mods.length) * 100);
      d.innerHTML = `<div class="big">${String(i + 1).padStart(2, '0')}</div><h4>${esc(mods[i].t)}</h4><p>${esc(mods[i].d)}</p><div class="mods-bar"><span style="width:${pct}%"></span></div><p class="small">التقدم في المنهاج: ${pct.toLocaleString('ar-SY')}٪</p>`;
    };
    btns.forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
    if (mods.length) show(0); else d.innerHTML = '<p class="small">لا توجد وحدات مضافة لهذا المنهاج بعد.</p>';
  }

  /* =================================================================
     11) عرض عام لأي عمل جديد: مدخل ← معالجة ← مخرج
     ================================================================= */
  const FLOW_DEFAULT = ['المدخل', 'المعالجة', 'المخرج'];
  // قص العنوان الطويل حتى لا يتجاوز المسافة بين الدوائر (170 وحدة)
  const clip = (t, n = 16) => { t = String(t || '').trim(); return t.length > n ? t.slice(0, n - 1).trim() + '…' : t; };
  function flowSvg(steps, animated, fit) {
    steps = Array.isArray(steps) ? steps : [];
    const xs = [470, 300, 130], icons = ['⇣', '⚙', '★'], u = 'gf' + (++UID);
    let s = svgOpen('', fit) + `<rect width="${W}" height="${H}" fill="#0b1527"/><defs><pattern id="${u}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.line}"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#${u})"/>`;
    s += `<path d="M470 170 L130 170" stroke="rgba(45,212,191,.3)" stroke-width="3" stroke-dasharray="8 8"/>`;
    if (animated && !reduced()) [0, 1, 2].forEach(k => s += `<circle r="6" fill="${C.amber}"><animateMotion dur="2.4s" begin="${k * .8}s" repeatCount="indefinite" path="M470 170 L130 170"/></circle>`);
    xs.forEach((x, i) => s += `<g><circle cx="${x}" cy="170" r="48" fill="${C.card}" stroke="${[C.blue, C.acc, C.amber][i]}" stroke-width="2.5"/><text x="${x}" y="182" text-anchor="middle" font-size="32" fill="${[C.blue, C.acc, C.amber][i]}">${icons[i]}</text>
      <text x="${x}" y="250" text-anchor="middle" fill="#e7eef7" font-size="16" font-family="Qomra, sans-serif">${(steps[i] || {}).t ? `<title>${esc(steps[i].t)}</title>` : ''}${esc(clip((steps[i] || {}).t || FLOW_DEFAULT[i]))}</text></g>`);
    return s + '</svg>';
  }
  function mountFlow(el, proj) {
    const st = stage(el, '', 'مسار العمل باختصار: ما يدخل، وما يحدث، وما يخرج.');
    el.querySelector('.demo-bar')?.remove();
    st.insertAdjacentHTML('beforeend', flowSvg((proj || {}).steps, true, 'meet'));
  }

  /* =================================================================
     الصور المصغّرة للبطاقات
     ================================================================= */
  function thumb(type, proj) { return still(thumbRaw(type, proj || {})); }
  function thumbRaw(type, proj) {
    switch (type) {
      case 'map': return svgOpen() + baseMap(3) + mapLayer('cluster', fakePoints(120, 11)).replace(/<g transform="translate\(450[\s\S]*$/, '') + '</svg>';
      case 'measure': {
        const p = [[90, 250], [200, 150], [330, 180], [470, 90]];
        return svgOpen() + baseMap(5) + fakePoints(60, 21).map(q => `<circle cx="${q.x}" cy="${q.y}" r="3" fill="${C.blue}" opacity=".7"/>`).join('') +
          `<path d="M${p.map(q => q.join(' ')).join(' L')}" fill="none" stroke="${C.acc}" stroke-width="3" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1s" repeatCount="indefinite"/></path>` +
          p.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#0b1527" stroke="${C.amber}" stroke-width="3"/>`).join('') +
          `<rect x="380" y="40" width="160" height="34" rx="9" fill="rgba(10,18,32,.9)" stroke="${C.acc}"/><text x="526" y="63" text-anchor="end" fill="#e7eef7" font-size="15" font-family="Qomra, sans-serif">22.4 كم</text></svg>`;
      }
      case 'edit': return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/><polygon points="90,50 280,40 290,170 95,180" fill="rgba(45,212,191,.3)" stroke="${C.acc}" stroke-width="2.5"/><polygon points="95,180 290,170 295,300 100,305" fill="rgba(245,184,91,.28)" stroke="${C.amber}" stroke-width="2.5"/><polygon points="280,40 320,45 312,300 295,300" fill="${C.purple}" opacity=".6"/><polygon points="320,45 510,60 505,300 312,300" fill="rgba(96,165,250,.25)" stroke="${C.blue}" stroke-width="2.5"/><line x1="60" y1="182" x2="320" y2="168" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 7"/><text x="345" y="176" fill="#fff" font-size="26">✂</text></svg>`;
      case 'brief': {
        const d = smooth([[70, 260], [160, 190], [260, 220], [340, 130], [450, 150], [540, 80]]);
        return svgOpen() + baseMap(9) + `<path d="${d}" fill="none" stroke="${C.amber}" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/><g${reduced() ? ' transform="translate(70 260)"' : ''}><path d="M-11 -8 L13 0 L-11 8 L-5 0Z" fill="${C.acc}"/><animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="${d}"/></g><rect x="20" y="312" width="560" height="6" rx="3" fill="rgba(255,255,255,.08)"/><rect x="20" y="312" width="560" height="6" rx="3" fill="${C.acc}"><animate attributeName="width" from="0" to="560" dur="5s" repeatCount="indefinite"/></rect></svg>`;
      }
      case 'dashboard': {
        const r = rng(4); const ln = Array.from({ length: 10 }, (_, i) => [560 - i * 55, 130 - Math.sin(i / 1.5) * 30 - r() * 20]);
        return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/>` + [0, 1, 2].map(i => `<rect x="${404 - i * 182}" y="20" width="170" height="54" rx="10" fill="${C.card}" stroke="${C.line}"/><rect x="${560 - i * 182}" y="32" width="4" height="30" rx="2" fill="${[C.acc, C.amber, C.blue][i]}"/><rect x="${490 - i * 182}" y="34" width="60" height="7" rx="3" fill="${C.muted}" opacity=".6"/><rect x="${470 - i * 182}" y="50" width="80" height="13" rx="3" fill="#e7eef7"/>`).join('') +
          `<path d="${smooth(ln)}" fill="none" stroke="${C.acc}" stroke-width="3"/>` + Array.from({ length: 8 }, (_, i) => { const h = 40 + r() * 80; return `<rect x="${525 - i * 66}" y="${320 - h}" width="40" height="${h}" rx="5" fill="${i === 2 ? C.amber : C.blue}" opacity=".85"/>`; }).join('') + '</svg>';
      }
      case 'quality': {
        const r = rng(77);
        return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/>` + Array.from({ length: 6 }, (_, i) => { const v = 35 + r() * 64, col = v >= 80 ? C.acc : v >= 60 ? C.amber : C.red; return `<rect x="60" y="${40 + i * 44}" width="330" height="12" rx="6" fill="rgba(255,255,255,.06)"/><rect x="${390 - v * 3.3}" y="${40 + i * 44}" width="${v * 3.3}" height="12" rx="6" fill="${col}"/>`; }).join('') +
          `<g transform="translate(490 170)"><circle r="58" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="14"/><circle r="58" fill="none" stroke="${C.acc}" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="364" stroke-dashoffset="98"/><text y="9" text-anchor="middle" fill="#e7eef7" font-size="26" font-weight="700" font-family="Segoe UI">73%</text></g></svg>`;
      }
      case 'tracking': {
        const rts = [[[40, 80], [160, 110], [260, 90], [380, 140], [560, 120]], [[60, 280], [180, 230], [300, 250], [420, 200], [560, 230]], [[300, 30], [290, 120], [320, 200], [300, 320]]];
        return svgOpen() + baseMap(13, { noRoads: true }) + rts.map((rt, i) => { const d = smooth(rt); return `<path d="${d}" fill="none" stroke="rgba(148,180,220,.25)" stroke-width="3"/><g${reduced() ? ` transform="translate(${rt[1][0]} ${rt[1][1]})"` : ''}><circle r="14" fill="${CLS[i]}" opacity=".2"/><circle r="6" fill="${CLS[i]}"/><animateMotion dur="${6 + i * 2}s" repeatCount="indefinite" path="${d}"/></g>`; }).join('') + '</svg>';
      }
      case 'merge': {
        const r = rng(5);
        return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/>` + Array.from({ length: 7 }, (_, i) => { const x = 50 + (i % 4) * 60 + r() * 20, y = 50 + Math.floor(i / 4) * 130 + r() * 40; return `<g transform="translate(${x} ${y})" opacity=".85"><rect width="40" height="50" rx="6" fill="${C.card}" stroke="${CLS[i % 3]}" stroke-width="1.5"/><path d="M8 15h24M8 24h24M8 33h14" stroke="${CLS[i % 3]}" stroke-width="2.5" opacity=".6"/></g><path d="M${x + 44} ${y + 25} Q 360 ${y + 25} 400 170" fill="none" stroke="rgba(45,212,191,.3)" stroke-width="1.5" stroke-dasharray="4 5"/>`; }).join('') +
          `<g transform="translate(400 110)"><rect width="100" height="120" rx="10" fill="rgba(45,212,191,.15)" stroke="${C.acc}" stroke-width="2.5"/><path d="M18 30h64M18 50h64M18 70h64M18 90h40" stroke="${C.acc}" stroke-width="3"/></g></svg>`;
      }
      case 'poster': {
        const r = rng(31); let c = '';
        for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const v = r(); c += `<rect x="${230 + i * 38}" y="${80 + j * 38}" width="37" height="37" fill="${v > .7 ? '#0f766e' : v > .4 ? '#14b8a6' : '#5eead4'}" opacity=".85"/>`; }
        return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/><rect x="60" y="20" width="480" height="300" rx="6" fill="#f8fafc"/><rect x="76" y="34" width="448" height="32" rx="4" fill="#0f2a3d"/><rect x="380" y="45" width="130" height="10" rx="3" fill="#fff"/><g class="blurred">${c}</g><rect x="76" y="80" width="140" height="150" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>${[0, 1, 2].map(i => `<rect x="${76 + i * 152}" y="244" width="140" height="62" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><rect x="${170 + i * 152}" y="258" width="36" height="14" rx="3" fill="#0f766e"/>`).join('')}</svg>`;
      }
      case 'curriculum': {
        const n = Math.max(2, Math.min(8, (proj.modules || []).length || 8)); // n=1 يسبب قسمة على صفر (NaN)
        const pts = Array.from({ length: n }, (_, i) => [540 - i * (480 / (n - 1)), 170 + Math.sin(i * 1.1) * 70]);
        return svgOpen() + `<rect width="${W}" height="${H}" fill="#0b1527"/><path d="${smooth(pts)}" fill="none" stroke="rgba(45,212,191,.35)" stroke-width="3" stroke-dasharray="6 6"/>` +
          pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i === n - 1 ? 22 : 16}" fill="${i < 3 ? C.acc : C.card}" stroke="${i === n - 1 ? C.amber : C.acc}" stroke-width="2.5"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="${i < 3 ? '#052622' : '#e7eef7'}" font-family="Segoe UI">${i === n - 1 ? '★' : i + 1}</text>`).join('') + '</svg>';
      }
      default: return flowSvg(proj.steps || [], true);
    }
  }

  const mounts = { map: mountMap, measure: mountMeasure, edit: mountEdit, brief: mountBrief, dashboard: mountDashboard, quality: mountQuality, tracking: mountTracking, merge: mountMerge, poster: mountPoster, curriculum: mountCurriculum, flow: mountFlow };
  window.Demos = {
    thumb,
    mount(type, el, proj) {
      const c = (mounts[type] || mountFlow)(el, proj || {});
      return typeof c === 'function' ? c : () => {};
    },
    types: Object.keys(mounts)
  };
})();
