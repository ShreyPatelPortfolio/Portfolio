/* Builds a case-study page from content.js. The page's <body data-page="..."> says which block to use
   (fintechPage, chicagoPage, ...). You normally don't need to edit this file. */
(function () {
  const S = window.SITE, P = S[document.body.dataset.page];
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? '' : t);
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const proj = (S.projects || []).find(p => p.link === P.projectLink) || {};

  /* ---------- Header ---------- */
  $('caseHero').innerHTML = `
    <a class="back reveal" href="index.html#work">← Back to projects</a>
    <p class="eyebrow reveal">${esc(P.eyebrow)}</p>
    <h1 class="case-title reveal">${esc(P.title)}</h1>
    <p class="case-sub reveal">${esc(P.subtitle)}</p>
    <div class="chips sm reveal">${P.meta.map(m => `<span>${esc(m)}</span>`).join('')}</div>
    <div class="case-nums">${P.numbers.map(n => `<div class="card reveal"><div class="big">${esc(n.value)}</div><p class="small">${esc(n.label)}</p></div>`).join('')}</div>
    <div class="btns reveal" id="caseBtns"></div>`;

  /* ---------- Buttons (GitHub, PDF) ---------- */
  const btns = [];
  if (P.github) btns.push(`<a class="btn solid" href="${P.github}" target="_blank" rel="noopener">View the code on GitHub ↗</a>`);
  if (P.pdf) btns.push(`<a class="btn pdf-btn" href="${P.pdf}" target="_blank" rel="noopener" hidden>Download ${esc(P.pdfLabel || 'dashboard PDF')} ↓</a>`);
  btns.push(`<a class="btn" href="#caseScreens">See the dashboard ↓</a>`);
  $('caseBtns').innerHTML = btns.join('');
  // show the PDF button only once the file is actually uploaded
  if (P.pdf) fetch(P.pdf, { method: 'HEAD' }).then(r => { if (r.ok) document.querySelectorAll('.pdf-btn').forEach(b => b.hidden = false); }).catch(() => {});

  /* ---------- Live dashboard (only if an embed link is set) ---------- */
  if (P.embed) {
    const L = $('caseLive'); L.hidden = false;
    L.innerHTML = `<p class="eyebrow">Live</p><h2 class="h2-sm">Try the <i>dashboard.</i></h2>
      <div class="card embed reveal"><iframe title="${esc(P.title)} Power BI dashboard" src="${P.embed}" allowfullscreen loading="lazy"></iframe></div>`;
  }

  /* ---------- Screenshot gallery ---------- */
  $('caseScreens').innerHTML = `<p class="eyebrow">The dashboard</p><h2 class="h2-sm">${P.screensTitle || 'Three pages, <i>one story.</i>'}</h2>
    <div class="shots" id="shots">${P.screens.map((s, i) => `
      <button class="card shot reveal" type="button" data-i="${i}" aria-label="Enlarge ${esc(s.title)}">
        <div class="shot-img"><img src="${s.img}" alt="${esc(s.title)} page of the Power BI dashboard" loading="lazy" onerror="this.closest('.shot').classList.add('missing')"><span class="shot-ph">Screenshot coming soon</span></div>
        <div class="shot-body"><p class="lbl">Page ${i + 1}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
      </button>`).join('')}</div>`;

  /* ---------- Before vs after (only if the page has a "compare" block) ---------- */
  const C = P.compare;
  if (C) {
    $('caseCompare').innerHTML = `<p class="eyebrow">${esc(C.eyebrow)}</p><h2 class="h2-sm">${C.title}</h2>
    <div class="card compare reveal">
      <div class="crow head"><span></span><span>${esc(C.cols[0])}</span><span>${esc(C.cols[1])}</span></div>
      ${C.rows.map(r => `<div class="crow"><span>${esc(r[0])}</span><em class="bad">${esc(r[1])}</em><em class="good">${esc(r[2])}</em></div>`).join('')}
      ${C.bar ? `<div class="cbar"><span>${esc(C.bar.label)}</span><div class="track2"><i class="v1" style="--w:${C.bar.before}%"></i></div><div class="track2"><i class="v2" style="--w:${C.bar.after}%"></i></div></div>` : ''}
    </div>`;
  } else $('caseCompare').remove();

  /* ---------- Story ---------- */
  $('caseStory').innerHTML = `<p class="eyebrow">How I did it</p><h2 class="h2-sm">${P.storyTitle || ''}</h2>
    <div class="story-grid">${P.story.map(s => `<div class="card thread-card reveal"><p class="lbl">${esc(s.tag)}</p><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
    ${proj.chips ? `<p class="sublabel" style="margin-top:34px">Tools & techniques</p><div class="chips">${proj.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>` : ''}`;

  /* ---------- End ---------- */
  $('caseEnd').innerHTML = `<div class="card lead hot reveal case-cta"><p class="eyebrow">Next</p><h2 class="h2-sm">Got numbers that <i>don't add up?</i></h2>
    <div class="btns" style="margin-top:10px"><a class="btn solid" href="mailto:${S.email}">${esc(S.email)}</a><a class="btn" href="index.html#work">← More projects</a></div></div>`;
  $('copy').textContent = `© ${new Date().getFullYear()} ${S.name}`;

  /* ---------- Lightbox ---------- */
  const lb = $('lightbox'), lbImg = $('lbImg'), lbCap = $('lbCap');
  let cur = 0;
  const avail = () => [...document.querySelectorAll('.shot:not(.missing)')].map(b => +b.dataset.i);
  const show = (i) => { cur = i; const s = P.screens[i]; lbImg.src = s.img; lbImg.alt = s.title; lbCap.textContent = `${s.title} · ${s.text}`; };
  const step = (d) => { const a = avail(); if (!a.length) return; const k = a.indexOf(cur); show(a[(k + d + a.length) % a.length]); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  document.querySelectorAll('.shot').forEach(b => b.addEventListener('click', () => {
    if (b.classList.contains('missing')) return;
    show(+b.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('lbClose').focus();
  }));
  $('lbClose').addEventListener('click', close);
  $('lbPrev').addEventListener('click', () => step(-1));
  $('lbNext').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
  });

  /* ---------- Shared interactions: theme, spotlight, nav, reveal ---------- */
  $('themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px');
    const card = e.target.closest && e.target.closest('.card');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--x', (e.clientX - r.left) + 'px'); card.style.setProperty('--y', (e.clientY - r.top) + 'px'); }
  }, { passive: true });
  const nav = $('nav'); const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20); onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  const els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(el => el.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }
  // the comparison bars grow when they scroll into view
  const cmp = document.querySelector('.compare');
  if (cmp) { if (reduce || !('IntersectionObserver' in window)) cmp.classList.add('grow'); else new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { cmp.classList.add('grow'); o.disconnect(); } }), { threshold: 0.4 }).observe(cmp); }
})();
