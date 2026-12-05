/* Builds the page from content.js. You normally don't need to edit this file. */
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? '' : t);
  const chips = (list, cls = '') => list && list.length ? `<div class="chips ${cls}">${list.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : '';
  const badge = (x) => (x.logo || x.mono) ? `<span class="logo-badge${x.logoShape === 'round' ? ' round' : ''}"><b>${esc(x.mono || '')}</b>${x.logo ? `<img src="${x.logo}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('round');this.remove()">` : ''}</span>` : '';
  const resumeAttrs = `href="${S.resume}" target="_blank" rel="noopener"`;

  /* ---------- Hero ---------- */
  const H = S.hero;
  $('logo').textContent = S.name;
  $('heroIn').innerHTML = `
    <div class="hero-copy">
      <h1 class="reveal">${esc(H.line1)}<br><i>${esc(H.line2)}</i></h1>
      <p class="desc reveal">${H.description}</p>
      <div class="btns reveal"><a class="btn solid" href="#work">View projects</a><a class="btn" ${resumeAttrs}>Résumé ↓</a></div>
    </div>
    <div class="hero-strip reveal">
      <div class="card glass hot"><p class="lbl">Currently</p><div class="now">${esc(H.currently.title)}<br>${esc(H.currently.place)}</div><p class="sub">${H.currently.next}</p></div>
      <div class="card glass"><div class="big">${esc(H.stat.value)}</div><p class="small">${esc(H.stat.label)}</p></div>
      <div class="card glass"><p class="lbl">Data toolkit</p>${chips(H.toolkit)}<p class="lbl" style="margin-top:14px">Also worked with</p>${chips(H.alsoWorkedWith, 'sm')}</div>
    </div>`;

  /* ---------- About ---------- */
  const AP = S.aboutPhoto;
  $('aboutPhoto').innerHTML = `<img src="${AP.img}" alt="Portrait of ${esc(S.name)}" loading="lazy"><div class="tag"><b>${esc(S.name)}</b>${esc(AP.caption)}</div>`;
  $('story').innerHTML = S.about.map(c => `
    <li class="bio-item ${c.highlight ? 'aha' : ''} reveal">
      <span class="bio-dot">${c.icon || ''}</span>
      <div class="bio-body">${c.when ? `<span class="bio-when">${esc(c.when)}</span>` : ''}<h3>${c.title}</h3><p>${c.text}</p>${chips(c.chips, 'sm')}</div>
    </li>`).join('');

  /* ---------- The thread through my work ---------- */
  const T = S.thread;
  $('thread').innerHTML = `
    <p class="eyebrow reveal">${esc(T.label)}</p>
    <h2 class="thread-h reveal">${esc(T.headline)}</h2>
    <p class="thread-tags reveal">${T.tags.map(esc).join(' · ')}</p>
    <div class="thread-grid">${T.points.map(p => `<div class="card thread-card reveal"><p class="lbl">${esc(p.tag)}</p><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}</div>
    ${T.philosophy ? `<figure class="card philosophy reveal"><span class="qmark" aria-hidden="true">“</span><div><blockquote>${T.philosophy.quote}</blockquote><figcaption class="lbl">${esc(T.philosophy.label)}</figcaption></div></figure>` : ''}`;

  /* ---------- Projects ---------- */
  const thumbs = {
    fintech: () => `<p class="lbl">Rule engine v1 → v2</p>
      <div class="trow"><span>Alerts raised</span><em class="bad">1,403,976</em><em>9,872</em></div>
      <div class="trow"><span>Fraud caught</span><em class="bad">49.8%</em><em class="good">99.4%</em></div>
      <div class="trow"><span>Precision</span><em class="bad">0.29%</em><em class="good">82.7%</em></div>`,
    chicago: () => [['Theft', 113827, 8.8], ['Battery', 90341, 18.8], ['Criminal Damage', 55006, 4.4], ['Assault', 45293, 12.6], ['Motor Vehicle Theft', 37917, 3.4]]
      .map(([k, n, r]) => `<div class="brow"><span>${k}</span><span class="bar"><i style="width:${(n / 113827 * 100).toFixed(1)}%"></i></span><span class="v">${Math.round(n / 1000)}K</span><span class="r ${r < 10 ? 'low' : ''}">${r}%</span></div>`).join('')
  };
  const projCard = (p) => {
    let thumb;
    if (thumbs[p.thumb]) thumb = `<div class="thumb ${p.featured ? 'feat' : ''}">${thumbs[p.thumb]()}</div>`;
    else if (p.thumb) {
      // if the screenshot isn't uploaded yet, swap in the drawn thumbnail (fallback) instead
      const fb = thumbs[p.fallback] ? encodeURIComponent(thumbs[p.fallback]()).replace(/'/g, '%27') : '';
      thumb = `<div class="thumb img"><img src="${p.thumb}" alt="${esc(p.title)} preview" loading="lazy" onerror="var d=this.parentNode;${fb ? `d.className='thumb feat';d.innerHTML=decodeURIComponent('${fb}')` : `d.className='thumb emoji';d.textContent='📊'`}"></div>`;
    }
    else thumb = `<div class="thumb emoji">${p.emoji || '📊'}</div>`;
    const stats = p.stats ? `<div class="pstats">${p.stats.map(s => `<div><b>${esc(s.value)}</b>${esc(s.label)}</div>`).join('')}</div>` : '';
    const ext = /^https?:/.test(p.link || '');
    const link = p.link ? `<a class="more" href="${p.link}"${ext ? ' target="_blank" rel="noopener"' : ''}>Read case study →</a>` : '';
    return `<article class="card proj ${p.featured ? 'hot' : ''}">${thumb}<div class="pbody"><span class="badge ${p.featured ? 'g' : ''}">${esc(p.badge)}</span><h3 class="ptitle">${esc(p.title)}</h3><p class="ptext">${esc(p.text)}</p>${stats}${chips(p.chips, 'sm')}${link}</div></article>`;
  };
  const one = S.projects.map(projCard).join('');
  $('track').innerHTML = one + one.replace(/<article /g, '<article aria-hidden="true" ');   // second copy makes the loop seamless

  /* ---------- Experience ---------- */
  $('exp').innerHTML = S.experience.map(e => {
    if (e.type === 'break') return `<div class="card brk reveal"><p class="lbl">${esc(e.dates)}</p><div class="bt">${e.title}</div><p>${e.text}</p></div>`;
    const body = `<div class="job-head">${badge(e)}<div><p class="lbl">${esc(e.org)} · ${esc(e.dates)}</p><h3>${esc(e.role)}</h3></div></div>${e.subtitle ? `<p class="meta">${esc(e.subtitle)}</p>` : ''}<ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul>${chips(e.chips, 'sm')}`;
    if (e.type === 'featured') {
      const m = (e.metrics || []).map(x => `<div class="card metric"><div class="big">${esc(x.value)}</div><p class="small">${esc(x.label)}</p></div>`).join('');
      const note = e.note ? `<div class="card"><p class="lbl">Tools on the job</p><div class="nda"><b>${esc(e.note.title)}</b><span>${esc(e.note.text)}</span></div></div>` : '';
      return `<div class="card job reveal">${body}</div><div class="metrics reveal">${m}${note}</div>`;
    }
    return `<div class="card job ${e.current ? 'hot' : ''} reveal">${body}</div>`;
  }).join('');

  /* ---------- Education ---------- */
  const eduRow = (x) => `<div class="card ec ${x.inProgress ? 'hot' : ''}">${x.inProgress ? '<span class="st">In progress</span>' : ''}${badge(x)}<div class="ec-txt"><span class="t">${esc(x.title)}</span><span class="w">${esc(x.where)}</span><span class="when">${esc(x.when)}</span></div></div>`;
  $('eduList').innerHTML = S.education.map(eduRow).join('');
  $('certList').innerHTML = S.certifications.map(eduRow).join('');

  /* ---------- Offline: 3 polaroids per string ---------- */
  const rots = [-3, 2, -2, 3, -2, 3];
  let strings = '';
  for (let i = 0; i < S.offline.length; i += 3) {
    const row = S.offline.slice(i, i + 3);
    strings += `<div class="string reveal"><svg viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 Q 500 320 1000 20" stroke-width="1.5" fill="none" vector-effect="non-scaling-stroke"/></svg>` +
      row.map((p, j) => {
        const t = (j + 0.5) / 3, x = (2 * (1 - t) * t * 0.5 + t * t) * 100, y = (1 - t) ** 2 * 20 + 2 * (1 - t) * t * 170 + t * t * 20;
        return `<figure class="pol" style="left:calc(${x.toFixed(2)}% - 125px);top:${(y - 6).toFixed(0)}px;--rot:${rots[(i + j) % rots.length]}deg"><span class="pin"></span><img src="${p.img}" alt="${esc(p.place)}" loading="lazy"><figcaption><div class="pl">${esc(p.place)}</div><div class="pc">${esc(p.caption)}</div></figcaption></figure>`;
      }).join('') + `</div>`;
  }
  $('strings').innerHTML = strings;

  /* ---------- Contact ---------- */
  const C = S.contact;
  const liIcon = '<svg viewBox="0 0 24 24" width="44" height="44" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
  const cvIcon = '<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 11v6"/><path d="M9 14l3 3 3-3"/></svg>';
  const fallsIcon = '<svg viewBox="0 0 120 80" width="120" height="80" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22H30M90 22h26" stroke-width="2"/><path d="M30 22C34 10 86 10 90 22" stroke-width="2.2"/><g stroke-width="1.6" opacity=".9"><path d="M33 19c0 15 1 27 3 37"/><path d="M40 15.5c0 16.5 1 30.5 2 42.5"/><path d="M48 13.5c0 18.5.5 32.5 1 45.5"/><path d="M56 12.6V60"/><path d="M64 12.6V60"/><path d="M72 13.5c0 18.5-.5 32.5-1 45.5"/><path d="M80 15.5c0 16.5-1 30.5-2 42.5"/><path d="M87 19c0 15-1 27-3 37"/></g><path d="M22 62c6-6 14-6 20-1 5-6 14-6 19-1 5-5 14-5 19 0 6-5 14-4 18 2" stroke-width="1.6" opacity=".75"/><path d="M12 72c10-4 20-4 30 0s20 4 30 0 20-4 30 0" stroke-width="1.4" opacity=".45"/></svg>';
  $('contactBox').innerHTML = `
    <div class="card lead hot reveal"><p class="eyebrow">Contact</p><h2>${esc(C.line1)}<br><i>${esc(C.line2)}</i></h2><p>${esc(C.text)}</p><a class="btn solid" href="mailto:${S.email}">${esc(S.email)}</a></div>
    <div class="icons reveal">
      <a class="card ict li" href="${S.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn profile">${liIcon}<span class="il">LinkedIn</span></a>
      <a class="card ict" ${resumeAttrs} aria-label="Open résumé PDF">${cvIcon}<span class="il">Résumé</span></a>
      <div class="card ict loc">${fallsIcon}<span class="place">${esc(S.location.place)}</span><span class="note">${esc(S.location.note)}</span></div>
    </div>`;
  $('copy').textContent = `© ${new Date().getFullYear()} ${S.name}`;

  /* ================= Interactions ================= */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Theme toggle (remembers the choice)
  $('themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Page spotlight + per-card glow follow the cursor
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px');
    const card = e.target.closest && e.target.closest('.card');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--x', (e.clientX - r.left) + 'px'); card.style.setProperty('--y', (e.clientY - r.top) + 'px'); }
  }, { passive: true });

  // Nav background after scrolling + mobile menu
  const nav = $('nav'); const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20); onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  const menu = $('mobileMenu'), menuBtn = $('menuBtn');
  menuBtn.addEventListener('click', () => { const o = menu.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }));

  // Reveal on scroll
  const io = new IntersectionObserver((ents) => ents.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

  // Projects strip: slow auto-scroll, pauses on hover/touch, arrows, drag
  const strip = $('strip'); let paused = false, dragging = false, startX = 0, startLeft = 0, moved = false;
  const half = () => $('track').scrollWidth / 2;
  const wrap = () => { if (strip.scrollLeft >= half()) strip.scrollLeft -= half(); if (strip.scrollLeft < 0) strip.scrollLeft += half(); };
  const step = () => { if (!paused && !dragging && !reduce) { strip.scrollLeft += 0.5; wrap(); } requestAnimationFrame(step); };
  requestAnimationFrame(step);
  strip.addEventListener('pointerenter', () => paused = true);
  strip.addEventListener('pointerleave', () => { paused = false; dragging = false; strip.classList.remove('dragging'); });
  strip.addEventListener('focusin', () => paused = true); strip.addEventListener('focusout', () => paused = false);
  strip.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; dragging = true; moved = false; startX = e.clientX; startLeft = strip.scrollLeft; strip.classList.add('dragging'); });
  window.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true; strip.scrollLeft = startLeft - dx; wrap(); });
  window.addEventListener('pointerup', () => { dragging = false; strip.classList.remove('dragging'); });
  strip.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  const cardW = () => (strip.querySelector('.proj')?.getBoundingClientRect().width || 430) + 20;
  const nudge = (d) => { paused = true; if (d < 0 && strip.scrollLeft < cardW()) strip.scrollLeft += half(); strip.scrollBy({ left: d * cardW(), behavior: 'smooth' }); setTimeout(() => { wrap(); paused = strip.matches(':hover'); }, 600); };
  $('prevProj').addEventListener('click', () => nudge(-1)); $('nextProj').addEventListener('click', () => nudge(1));

  /* ---------- Hero background: connect the dots ---------- */
  (function () {
    const cv = $('dots'); if (!cv) return;
    const ctx = cv.getContext('2d'); const hero = $('hero');
    let W = 0, H = 0, dpr = 1, pts = [], visible = true, raf = 0;
    const mouse = { x: -9999, y: -9999, active: false, last: 0 };
    const wander = { t: Math.random() * 100 };
    const css = (v) => getComputedStyle(root).getPropertyValue(v).trim();
    const rgb = (hex) => { const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };
    let AC = '201,242,107', TX = '242,240,234';
    const readTheme = () => { AC = rgb(css('--ac') || '#c9f26b'); TX = rgb(css('--tx') || '#f2f0ea'); };
    const RADIUS = () => Math.min(260, Math.max(170, W * 0.17));
    function resize() {
      const r = hero.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(460, Math.max(140, (W * H) / 3600)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        d: Math.random() < 0.42 ? String(Math.floor(Math.random() * 10)) : '',
        s: 9 + Math.random() * 5, a: 0.06 + Math.random() * 0.16
      }));
    }
    function frame(animate) {
      ctx.clearRect(0, 0, W, H);
      // when the visitor isn't moving the mouse (or on phones), a virtual cursor wanders
      const idle = !mouse.active || performance.now() - mouse.last > 4000;
      let cx = mouse.x, cy = mouse.y;
      if (idle) { wander.t += animate ? 0.0035 : 0; const m = W < 860; cx = W * (m ? 0.55 + 0.3 * Math.sin(wander.t * 1.3) : 0.62 + 0.2 * Math.sin(wander.t * 1.3)); cy = H * (m ? 0.09 + 0.05 * Math.sin(wander.t * 2.1 + 1) : 0.42 + 0.22 * Math.sin(wander.t * 2.1 + 1)); }
      const R = RADIUS(), near = [];
      ctx.textBaseline = 'middle';
      for (const p of pts) {
        if (animate) { p.x += p.vx; p.y += p.vy; if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10; }
        const d = Math.hypot(p.x - cx, p.y - cy); const k = Math.max(0, 1 - d / R);
        if (k > 0) near.push([p, k]);
        if (p.d) { ctx.font = `${p.s}px ui-monospace, monospace`; ctx.fillStyle = k > 0 ? `rgba(${AC},${0.35 + k * 0.65})` : `rgba(${TX},${p.a})`; ctx.fillText(p.d, p.x, p.y); }
        else { ctx.fillStyle = k > 0 ? `rgba(${AC},${0.4 + k * 0.6})` : `rgba(${TX},${p.a + 0.04})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1 + k * 2.2, 0, 6.283); ctx.fill(); }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
        const [p, k1] = near[i], [q, k2] = near[j]; const L = Math.hypot(p.x - q.x, p.y - q.y);
        if (L < 100) { ctx.strokeStyle = `rgba(${AC},${Math.min(k1, k2) * 0.75 * (1 - L / 140)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      if (near.length > 8 && W >= 860) { ctx.font = '12px ui-monospace, monospace'; ctx.fillStyle = `rgba(${AC},.85)`; ctx.fillText('pattern found', cx + 24, cy - 34); }
    }
    function loop() { if (visible && !document.hidden) frame(true); raf = requestAnimationFrame(loop); }
    readTheme(); resize();
    if (reduce) frame(false); else loop();
    window.addEventListener('resize', () => { resize(); if (reduce) frame(false); });
    hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = e.pointerType === 'mouse'; mouse.last = performance.now(); });
    hero.addEventListener('pointerleave', () => { mouse.active = false; });
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(hero);
    new MutationObserver(() => { readTheme(); if (reduce) frame(false); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  })();
})();
