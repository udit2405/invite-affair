(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA = '919588859960';

  /* ---------- offerings data ---------- */
  const OFFER = [
    { k: 'anim', name: 'Animated wedding invitations', tag: 'NEW', d: 'Your story in motion: florals bloom, names write themselves and your song plays as the pages turn.' },
    { k: 'paper', name: '3D paper-craft invitations', tag: 'NEW', d: 'Layered paper arches, wax seals and pop-up scenes that feel like a real card in your hands.' },
    { k: 'wa', name: 'WhatsApp wedding invitations', d: 'A single link that opens in seconds, right from the chat. Made for the family group.' },
    { k: 'site', name: 'Wedding websites', d: 'Location photos, your story, every function, venues and your family album, published live on your own domain. Domain and hosting included.', price: '₹69,999', sample: 'sample/' },
    { k: 'rsvp', name: 'RSVP management', tag: 'LIVE', d: 'Guests reply in a tap. You watch every yes, headcount and meal choice come in live.' },
    { k: 'itin', name: 'Digital wedding itineraries', d: 'Every function, time and venue in one clear timeline with maps and reminders.' },
    { k: 'std', name: 'Save-the-date videos', tag: 'EXCLUSIVE', d: 'A short cinematic reveal that announces your date months before the invitation.' },
  ];

  const phone = (k, pw) => {
    const t = $('#tpl-' + k).content.cloneNode(true);
    const p = document.createElement('div');
    p.className = 'phone';
    if (pw) p.style.setProperty('--pw', pw + 'px');
    p.appendChild(t);
    return p;
  };

  /* marquee */
  const mq = $('#marquee');
  const mqHTML = OFFER.map(o => `<span>${o.name}</span>`).join('');
  mq.innerHTML = mqHTML + mqHTML + mqHTML + mqHTML;

  /* rail */
  const rail = $('#rail'), dotsEl = $('#railDots');
  OFFER.forEach((o, i) => {
    const c = document.createElement('div');
    c.className = 'card-p';
    c.setAttribute('role', 'group');
    c.setAttribute('aria-label', `${i + 1} of ${OFFER.length}: ${o.name}`);
    c.appendChild(phone(o.k));
    const s = document.createElement('span');
    s.textContent = o.name;
    c.appendChild(s);
    if (o.sample) {
      const a = document.createElement('a');
      a.className = 'card-sample';
      a.href = o.sample;
      a.innerHTML = 'Check sample <span aria-hidden="true">→</span>';
      a.setAttribute('aria-label', 'Check the sample wedding website');
      c.appendChild(a);
    }
    rail.appendChild(c);
    const d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', 'Show ' + o.name);
    d.addEventListener('click', () => { goTo(i); pauseAuto(); });
    dotsEl.appendChild(d);
  });
  const cards = $$('.card-p', rail), dots = $$('button', dotsEl);
  let active = 0;
  const centerOf = el => el.offsetLeft + el.offsetWidth / 2 - rail.clientWidth / 2;
  const goTo = i => { active = (i + cards.length) % cards.length; rail.scrollTo({left: centerOf(cards[active]), behavior: reduce ? 'auto' : 'smooth'}); };
  const markActive = () => {
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0, bd = 1e9;
    cards.forEach((c, i) => {
      const cm = c.offsetLeft + c.offsetWidth / 2, d = Math.abs(cm - mid);
      if (d < bd) { bd = d; best = i; }
      const k = Math.min(1, d / (c.offsetWidth * 1.2));
      c.style.setProperty('--k', k.toFixed(3));
    });
    active = best;
    dots.forEach((d, i) => d.classList.toggle('on', i === best));
    $('#railName').textContent = OFFER[best].name;
  };
  rail.addEventListener('scroll', () => requestAnimationFrame(markActive), {passive: true});
  addEventListener('resize', () => { rail.scrollLeft = centerOf(cards[active]); markActive(); });
  $('#railPrev').addEventListener('click', () => { goTo(active - 1); pauseAuto(); });
  $('#railNext').addEventListener('click', () => { goTo(active + 1); pauseAuto(); });
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { goTo(active + 1); pauseAuto(); } if (e.key === 'ArrowLeft') { goTo(active - 1); pauseAuto(); } });
  cards.forEach((c, i) => c.addEventListener('click', e => { if (e.target.closest('.card-sample')) return; if (i !== active) { goTo(i); pauseAuto(); } }));
  // mouse drag (touch already swipes natively)
  let dragX = null, dragStart = 0, moved = false, downCard = null;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('a, button')) return; dragX = e.clientX; dragStart = rail.scrollLeft; moved = false; downCard = e.target.closest('.card-p'); rail.classList.add('drag'); });
  addEventListener('pointermove', e => { if (dragX === null) return; const dx = e.clientX - dragX; if (Math.abs(dx) > 4) moved = true; rail.scrollLeft = dragStart - dx; });
  addEventListener('pointerup', () => { if (dragX === null) return; dragX = null; rail.classList.remove('drag'); const tapped = !moved && downCard ? cards.indexOf(downCard) : -1; downCard = null; if (tapped >= 0) { goTo(tapped); pauseAuto(); return; } markActive(); goTo(active); });
  rail.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  // gentle autoplay; stops on any interaction for a while, and when off screen
  let autoUntil = 0, railVisible = false;
  const pauseAuto = () => { autoUntil = Date.now() + 12000; };
  ['pointerdown', 'wheel', 'touchstart'].forEach(ev => rail.addEventListener(ev, pauseAuto, {passive: true}));
  rail.addEventListener('mouseenter', pauseAuto);
  new IntersectionObserver(e => railVisible = e[0].isIntersecting, {threshold: .5}).observe(rail);
  if (!reduce) setInterval(() => { if (railVisible && Date.now() > autoUntil && dragX === null) goTo(active + 1); }, 3800);
  requestAnimationFrame(() => { rail.scrollLeft = centerOf(cards[0]); markActive(); });

  /* grid */
  const grid = $('#grid');
  OFFER.forEach((o, i) => {
    const g = document.createElement('article');
    g.className = 'gcard rv';
    g.style.transitionDelay = (i % 4) * 90 + 'ms';
    const img = document.createElement('div');
    img.className = 'gcard-img';
    if (o.tag) img.insertAdjacentHTML('beforeend', `<span class="tag ${o.tag === 'EXCLUSIVE' ? 'ex' : ''}">${o.tag}</span>`);
    img.appendChild(phone(o.k));
    g.appendChild(img);
    const msg = encodeURIComponent(`Hi The Invite Affair, I'd like to know more about: ${o.name}.`);
    g.insertAdjacentHTML('beforeend', `<h4>${o.name}</h4><p>${o.d}</p>${o.price ? `<div class="g-price"><b>${o.price}</b></div>` : '<div class="g-price">From <b>₹9,999</b></div>'}${o.sample ? `<a href="${o.sample}">See a sample website <span>→</span></a>` : `<a href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Enquire <span>→</span></a>`}`);
    grid.appendChild(g);
  });
  // eighth tile: bundle
  grid.insertAdjacentHTML('beforeend', `<article class="gcard rv" style="transition-delay:270ms"><div class="gcard-img" style="background:var(--mar);align-items:center;justify-content:center;padding:30px;text-align:center;color:#fff;flex-direction:column;gap:14px"><span class="eyebrow" style="color:var(--gold-l)">Bundle</span><p style="font:italic 400 30px/1.2 var(--serif);color:#fff;min-height:0;margin:0">One link.<br>Everything inside.</p></div><h4>Build your own bundle</h4><p>Combine an invitation, wedding website, RSVPs and itinerary so guests get everything in one place.</p><div class="g-price">From <b>₹15,999</b></div><a href="#start">Plan my bundle <span>→</span></a></article>`);

  /* ---------- header, menu, sticky CTA ---------- */
  const offStage = $('.off-stage'), wa = $('.wa-float');
  const hdr = $('#hdr'), hero = $('#top'), sticky = $('#stickyCta'), start = $('#start');
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); menu.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; hdr.style.color = o ? '#fff' : ''; };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv, .step').forEach(el => io.observe(el));

  /* counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* typing */
  const tio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, txt = el.dataset.t, delay = (+el.dataset.d || 0) * 1000;
    setTimeout(() => { let i = 0; const id = setInterval(() => { el.firstChild ? el.firstChild.nodeValue = txt.slice(0, ++i) : el.prepend(txt.slice(0, ++i)); if (i >= txt.length) clearInterval(id); }, 45); }, delay + 300);
    tio.unobserve(el);
  }), { threshold: .5 });
  $$('.typ').forEach(el => tio.observe(el));

  /* lazy videos: play only when visible */
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px' });
  $$('video.lazyvid').forEach(v => vio.observe(v));


  /* hero video: sound + play/pause + seek. The video must keep playing when sound is switched on. */
  (() => {
    const v = $('#heroVid'), scr = $('#heroScreen'); if (!v || !scr) return;
    const snd = $('#hvSound');
    let userPaused = false, offscreen = false, soundChoice = null; // soundChoice: null = visitor has not chosen yet
    snd.classList.add('hint', 'muted');
    const syncSound = () => { snd.classList.toggle('muted', v.muted); snd.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off'); };
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    const setMuted = (m) => { v.muted = m; if (!m) v.volume = 1; syncSound(); snd.classList.remove('hint'); if (!userPaused && !offscreen) play(); };
    const toggleSound = (e) => { e.stopPropagation(); soundChoice = v.muted ? 'on' : 'off'; setMuted(!v.muted); };
    snd.addEventListener('click', toggleSound);
    $('#hvVol').addEventListener('click', toggleSound);
    const fsBtn = $('#hvFs');
    const fsActive = () => document.fullscreenElement || document.webkitFullscreenElement;
    let holder = null; // the phone is 3D-tilted, so for a window-filling view the screen is moved to <body> and put back afterwards
    const fakeOff = () => { if (!scr.classList.contains('fake-fs')) return; scr.classList.remove('fake-fs'); document.documentElement.classList.remove('fs-lock'); if (holder) { holder.replaceWith(scr); holder = null; } };
    const fakeOn = () => { holder = document.createComment('hero-screen'); scr.replaceWith(holder); document.body.appendChild(scr); scr.classList.add('fake-fs'); document.documentElement.classList.add('fs-lock'); };
    fsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fsActive()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      if (scr.classList.contains('fake-fs')) { fakeOff(); return; }
      const go = scr.requestFullscreen || scr.webkitRequestFullscreen;
      if (!go) { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); else fakeOn(); return; } // iPhone: the video goes full screen on its own
      let done = false;
      const ok = () => { done = true; document.removeEventListener('fullscreenchange', ok); };
      document.addEventListener('fullscreenchange', ok);
      try { const p = go.call(scr); if (p && p.catch) p.catch(() => { if (!done) fakeOn(); }); } catch (_) { fakeOn(); }
      setTimeout(() => { if (!done && !fsActive()) fakeOn(); }, 500); // browser would not enter real full screen: fill the window instead
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fakeOff(); });
    const togglePlay = (e) => { e.stopPropagation(); if (v.paused) { userPaused = false; play(); } else { userPaused = true; v.pause(); } };
    $('#hvPlay').addEventListener('click', togglePlay);
    scr.addEventListener('click', togglePlay);
    // seek by clicking / dragging on the progress track
    const tr = $('#hvTrack');
    const seek = (e) => { const r = tr.getBoundingClientRect(); if (v.duration) v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration; };
    tr.addEventListener('click', (e) => { e.stopPropagation(); seek(e); });
    tr.addEventListener('pointerdown', (e) => { e.stopPropagation(); tr.setPointerCapture(e.pointerId); tr.onpointermove = seek; });
    tr.addEventListener('pointerup', () => { tr.onpointermove = null; });
    // browsers only allow sound after a gesture: switch it on at the first tap anywhere else on the page
    const first = (e) => {
      if (e.target.closest && e.target.closest('#heroScreen')) return; // the hero controls decide for themselves
      if (soundChoice === null && v.muted) setMuted(false);
      ['pointerdown', 'keydown', 'touchend'].forEach(t => window.removeEventListener(t, first));
    };
    ['pointerdown', 'keydown', 'touchend'].forEach(t => window.addEventListener(t, first, { passive: true }));
    // keep playing: if anything pauses the video and the visitor did not, start it again
    v.addEventListener('pause', () => { if (!userPaused && !offscreen && !document.hidden) setTimeout(() => { if (v.paused && !userPaused && !offscreen) play(); }, 0); });
    new IntersectionObserver(es => es.forEach(e => {
      offscreen = !e.isIntersecting;
      if (offscreen) v.pause(); else if (!userPaused) play();
    }), { threshold: .2 }).observe(scr);
  })();

  /* statement: words light up with scroll */
  const stmts = $$('.stmt-t').map(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(' ');
    return { el, spans: $$('.w', el) };
  });

  /* ---------- hero: petals, parallax, tilt ---------- */
  const cv = $('#petals'), cx = cv.getContext('2d');
  let petals = [], W = 0, H = 0;
  const COL = ['#F2A12B', '#D9657F', '#F7F2EA', '#E9A9B5', '#D9B05A', '#F2A12B'];
  const resize = () => { const r = hero.getBoundingClientRect(); const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = r.width * d; H = cv.height = r.height * d; cv.dataset.d = d; };
  const mk = (init) => ({ x: Math.random() * W, y: init ? Math.random() * H : -40, s: (6 + Math.random() * 10) * (+cv.dataset.d || 1), vy: (.35 + Math.random() * .9) * (+cv.dataset.d || 1), vx: (Math.random() - .5) * .4, a: Math.random() * 6.28, va: (Math.random() - .5) * .03, f: Math.random() * 6.28, vf: .02 + Math.random() * .04, c: COL[(Math.random() * COL.length) | 0], o: .55 + Math.random() * .4 });
  const initPetals = () => { resize(); petals = Array.from({ length: innerWidth < 700 ? 22 : 42 }, () => mk(true)); };
  const drawPetal = p => {
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.f)); cx.globalAlpha = p.o; cx.fillStyle = p.c;
    cx.beginPath(); cx.moveTo(0, -p.s); cx.bezierCurveTo(p.s * .9, -p.s * .5, p.s * .7, p.s * .7, 0, p.s); cx.bezierCurveTo(-p.s * .7, p.s * .7, -p.s * .9, -p.s * .5, 0, -p.s); cx.fill(); cx.restore();
  };
  let heroVisible = true;
  new IntersectionObserver(e => heroVisible = e[0].isIntersecting).observe(hero);
  const loop = () => {
    if (heroVisible) {
      cx.clearRect(0, 0, W, H);
      petals.forEach(p => { p.y += p.vy; p.x += p.vx + Math.sin(p.y / 70 + p.f) * .5; p.a += p.va; p.f += p.vf; if (p.y > H + 40) Object.assign(p, mk(false)); drawPetal(p); });
    }
    requestAnimationFrame(loop);
  };
  initPetals();
  addEventListener('resize', initPetals);
  if (reduce) { cx.clearRect(0, 0, W, H); petals.forEach(drawPetal); } else requestAnimationFrame(loop);

  const heroPhone = $('#heroPhone .phone');
  let tx = 0, ty = 0;
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5); ty = ((e.clientY - r.top) / r.height - .5); applyHero(); });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; applyHero(); });
  const applyHero = () => { const sy = Math.min(scrollY, 900); heroPhone.style.transform = `translateY(${sy * .12}px) rotateY(${tx * 14}deg) rotateX(${-ty * 8}deg) scale(${1 - sy / 4200})`; };

  /* ---------- steps stacking ---------- */
  const steps = $$('.step');
  const stackSteps = () => {
    if (innerWidth <= 900) { steps.forEach(s => { s.style.transform = ''; s.style.filter = ''; }); return; }
    steps.forEach((s, i) => {
      const n = steps[i + 1]; if (!n) return;
      const d = n.getBoundingClientRect().top - s.getBoundingClientRect().top, h = s.offsetHeight + 34;
      const p = Math.max(0, Math.min(1, (h - d) / (h - 26)));
      s.style.transform = `scale(${1 - p * .05})`; s.style.filter = `brightness(${1 - p * .1})`;
    });
  };

  /* ---------- inside: sync phone with list ---------- */
  const feats = $$('#feat li'), screens = $$('.is');
  const setScreen = i => { feats.forEach((f, k) => f.classList.toggle('on', k === i)); screens.forEach((s, k) => s.classList.toggle('on', k === i)); };
  setScreen(0);
  const fio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setScreen(+e.target.dataset.s); }), { rootMargin: '-40% 0px -45% 0px' });
  feats.forEach(f => { fio.observe(f); f.addEventListener('click', () => setScreen(+f.dataset.s)); });

  /* live countdown to the pheras */
  const target = new Date('2027-02-06T21:30:00+05:30').getTime();
  const pad = n => String(n).padStart(2, '0');
  const tickCd = () => {
    let d = Math.max(0, target - Date.now()) / 1000;
    $('#cdD').textContent = pad(Math.floor(d / 86400)); d %= 86400;
    $('#cdH').textContent = pad(Math.floor(d / 3600)); d %= 3600;
    $('#cdM').textContent = pad(Math.floor(d / 60)); $('#cdS').textContent = pad(Math.floor(d % 60));
  };
  tickCd(); setInterval(tickCd, 1000);

  /* scratch card */
  const sc = $('#scratch'), sx = sc.getContext('2d');
  const paintScratch = () => {
    sx.globalCompositeOperation = 'source-over';
    sx.fillStyle = '#C9A24B'; sx.fillRect(0, 0, 400, 260);
    sx.strokeStyle = 'rgba(255,255,255,.35)'; sx.lineWidth = 2;
    for (let i = -260; i < 400; i += 26) { sx.beginPath(); sx.moveTo(i, 260); sx.lineTo(i + 260, 0); sx.stroke(); }
    sx.fillStyle = '#6B2131'; sx.font = '500 26px Montserrat, sans-serif'; sx.textAlign = 'center'; sx.fillText('SCRATCH HERE', 200, 140);
  };
  paintScratch();
  let down = false;
  const scratchAt = e => { const r = sc.getBoundingClientRect(); const x = (e.clientX - r.left) * 400 / r.width, y = (e.clientY - r.top) * 260 / r.height; sx.globalCompositeOperation = 'destination-out'; sx.beginPath(); sx.arc(x, y, 26, 0, 6.3); sx.fill(); };
  sc.addEventListener('pointerdown', e => { down = true; sc.setPointerCapture(e.pointerId); scratchAt(e); });
  sc.addEventListener('pointermove', e => { if (down) scratchAt(e); });
  sc.addEventListener('pointerup', () => down = false);
  sc.addEventListener('dblclick', paintScratch);

  /* plan buttons preselect the plan in the form */
  $$('[data-plan]').forEach(b => b.addEventListener('click', () => { $('#planSel').value = b.dataset.plan; }));

  /* ---------- enquiry form → WhatsApp ---------- */
  $('#enq').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const date = f.get('d') ? new Date(f.get('d')).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'not decided yet';
    const text = `Hi The Invite Affair, we'd like to start our invitation.\n\nNames: ${f.get('n')}\nWedding date: ${date}\nInterested in: ${f.get('f')}\nPlan: ${f.get('p')}\n\nWhen can we talk?`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank');
  });

  /* ---------- scroll handler ---------- */
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    hdr.classList.toggle('solid', y > hero.offsetHeight - 80 && !menu.classList.contains('open'));
    const st = start.getBoundingClientRect().top;
    const os = offStage.getBoundingClientRect();
    const overStage = os.top < vh && os.bottom > vh - 90;
    sticky.classList.toggle('show', y > vh * .9 && st > vh * .6 && !overStage);
    wa.classList.toggle('hide', overStage && innerWidth < 700);
    if (!reduce) applyHero();
    stackSteps();
    stmts.forEach(({ el, spans }) => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .5)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < n));
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
