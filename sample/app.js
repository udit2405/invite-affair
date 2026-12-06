(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- hero: film first, then the location photos ---------- */
  const slides = $$('.slide'), dots = $('#slideDots'), place = $('#place');
  const hv = $('#heroVid'), snd = $('#heroSnd');
  let cur = 0, timer, soundChoice = null; // soundChoice: null until the visitor decides
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', s.dataset.place);
    b.onclick = () => { show(i); };
    dots.appendChild(b);
  });
  const syncSnd = () => { snd.classList.toggle('muted', hv.muted); snd.setAttribute('aria-label', hv.muted ? 'Turn sound on' : 'Turn sound off'); };
  const playVid = () => { hv.currentTime = 0; const p = hv.play(); if (p && p.catch) p.catch(() => { hv.muted = true; syncSnd(); hv.play().catch(() => {}); }); };
  function schedule() {
    clearTimeout(timer);
    if (slides[cur].dataset.video) timer = setTimeout(() => show(cur + 1), 20000); // fallback; the film's end moves on
    else timer = setTimeout(() => show(cur + 1), 6000);
  }
  function show(i) {
    slides[cur].classList.remove('on'); dots.children[cur].classList.remove('on');
    if (slides[cur].dataset.video) hv.pause();
    cur = (i + slides.length) % slides.length;
    const s = slides[cur];
    s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
    dots.children[cur].classList.add('on');
    snd.hidden = !s.dataset.video;
    if (s.dataset.video) playVid();
    place.style.opacity = 0;
    setTimeout(() => { place.textContent = s.dataset.place; place.style.opacity = .9; }, 300);
    schedule();
  }
  hv.addEventListener('ended', () => { if (cur === 0) show(1); });
  // autoplay: try with sound; phones refuse, so it plays muted and the first tap switches sound on
  hv.muted = false;
  const first = hv.play();
  if (first && first.then) first.then(() => { if (!hv.muted) snd.classList.remove('hint'); });
  if (first && first.catch) first.catch(() => { hv.muted = true; syncSnd(); hv.play().catch(() => {}); });
  syncSnd();
  const setSound = on => { soundChoice = on ? 'on' : 'off'; hv.muted = !on; if (on) { hv.volume = 1; if (hv.paused && cur === 0) hv.play().catch(() => {}); } snd.classList.remove('hint'); syncSnd(); };
  snd.addEventListener('click', e => { e.stopPropagation(); setSound(hv.muted); });
  const firstTap = e => {
    if (e.target.closest && e.target.closest('#heroSnd')) return;
    if (soundChoice === null && hv.muted && cur === 0) setSound(true);
    ['pointerdown', 'keydown', 'touchend'].forEach(t => removeEventListener(t, firstTap));
  };
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, firstTap, { passive: true }));
  dots.children[0].classList.add('on'); schedule();
  // pause the film when the hero is off screen
  new IntersectionObserver(es => es.forEach(x => { if (cur === 0) { if (x.isIntersecting) hv.play().catch(() => {}); else hv.pause(); } }), { threshold: .2 }).observe($('#top'));

  /* ---------- countdown ---------- */
  const WED = new Date('2027-02-06T21:30:00+05:30').getTime();
  const pad = n => String(n).padStart(2, '0');
  (function tick() {
    let d = Math.max(0, WED - Date.now()) / 1000;
    $('#cdD').textContent = Math.floor(d / 86400);
    $('#cdH').textContent = pad(Math.floor(d % 86400 / 3600));
    $('#cdM').textContent = pad(Math.floor(d % 3600 / 60));
    $('#cdS').textContent = pad(Math.floor(d % 60));
    setTimeout(tick, 1000);
  })();

  /* ---------- nav ---------- */
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  const onScroll = () => nav.classList.toggle('solid', scrollY > innerHeight * .6 || links.classList.contains('open'));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.onclick = () => {
    const o = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', o); onScroll();
  };
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); onScroll(); } });

  /* ---------- celebrations ---------- */
  const EVENTS = [
    { n: 'Haldi', d: '4', m: 'Feb', day: 'Thursday', t: '10:30 AM', s: '2027-02-04T10:30', e: '2027-02-04T13:30', img: 'img/g-haldi.jpg', at: 'Aangan Lawns, Lake Pichola', p: 'Turmeric, marigolds and a lot of laughter. Wear something you don’t mind getting yellow.', dress: 'Yellow, white or anything you can get messy in' },
    { n: 'Mehendi', d: '4', m: 'Feb', day: 'Thursday', t: '4:00 PM', s: '2027-02-04T16:00', e: '2027-02-04T20:00', img: 'img/g-mehendi.jpg', at: 'Sheesh Mahal Courtyard, City Palace', p: 'Henna, folk music and chaat stalls as the sun sets over the old city.', dress: 'Greens, florals and comfortable flats' },
    { n: 'Sangeet', d: '5', m: 'Feb', day: 'Friday', t: '7:30 PM', s: '2027-02-05T19:30', e: '2027-02-06T00:30', img: 'img/g-sangeet.jpg', at: 'Gangaur Ghat terrace', p: 'Both families take the stage. Expect rehearsed dances, unrehearsed uncles and a DJ till late.', dress: 'Indo-western glam, sparkle encouraged' },
    { n: 'Pheras', d: '6', m: 'Feb', day: 'Saturday', t: 'Baraat 7:00 PM · Pheras 9:30 PM', s: '2027-02-06T19:00', e: '2027-02-07T00:30', img: 'img/g-phere.jpg', at: 'Jag Mandir, the island palace', p: 'Boats leave from the City Palace jetty every 15 minutes from 6:30 PM. Dinner follows on the island.', dress: 'Traditional: lehengas, sarees, sherwanis and safas' }
  ];
  $('#evGrid').innerHTML = EVENTS.map((e, i) => `
    <article class="ev rv">
      <div class="ev-img"><img src="${e.img}" alt="${e.n}" loading="lazy"><b><span>${e.d}</span>${e.m}</b></div>
      <div class="ev-body">
        <h3>${e.n}</h3>
        <div class="ev-t">${e.day} · ${e.t}</div>
        <p><b>${e.at}.</b> ${e.p}</p>
        <div class="ev-dress"><b>Dress code:</b> ${e.dress}</div>
        <button class="ev-cal" data-i="${i}">+ Add to calendar</button>
      </div>
    </article>`).join('');
  const icsDate = s => new Date(s + ':00+05:30').toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  $('#evGrid').addEventListener('click', ev => {
    const b = ev.target.closest('.ev-cal'); if (!b) return;
    const e = EVENTS[b.dataset.i];
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Invite Affair//Sample//EN', 'BEGIN:VEVENT',
      `UID:${e.n.toLowerCase()}-vivaan-kavya@inviteaffair`, `DTSTAMP:${icsDate('2026-12-01T10:00')}`,
      `DTSTART:${icsDate(e.s)}`, `DTEND:${icsDate(e.e)}`,
      `SUMMARY:${e.n} · Vivaan & Kavya`, `LOCATION:${e.at}\\, Udaipur`, `DESCRIPTION:Dress code: ${e.dress}`,
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `${e.n}-Vivaan-Kavya.ics`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  /* ---------- venues ---------- */
  const VENUES = [
    { n: 'Jag Mandir', f: 'Pheras & dinner', img: 'img/loc-jagmandir.jpg', p: 'The 17th-century island palace on Lake Pichola. Reached only by boat from the City Palace jetty.', q: 'Jag Mandir Udaipur' },
    { n: 'City Palace', f: 'Mehendi', img: 'img/loc-citypalace.jpg', p: 'City Palace Complex, Old City. Enter by the Badi Pol gate; parking at the Jagdish Chowk side.', q: 'City Palace Udaipur' },
    { n: 'Gangaur Ghat', f: 'Haldi & Sangeet', img: 'img/loc-ghat.jpg', p: 'On the lake’s edge by Bagore Ki Haveli, a short walk through the old city lanes from the palace.', q: 'Gangaur Ghat Udaipur' }
  ];
  $('#venGrid').innerHTML = VENUES.map(v => `
    <article class="ven rv">
      <div class="v-img"><img src="${v.img}" alt="${v.n}" loading="lazy"></div>
      <h3>${v.n}</h3><div class="v-for">${v.f}</div>
      <p>${v.p}</p>
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.q)}" target="_blank" rel="noopener">Open in Google Maps →</a>
    </article>`).join('');

  /* ---------- album ---------- */
  const SAMPLE = [
    ['img/couple.jpg', 'Wedding', 'Ritika (bride’s cousin)'],
    ['v/w_couple_dance.mp4', 'Sangeet', 'Arjun', 'img/g-dance.jpg'],
    ['img/g-mehendi.jpg', 'Mehendi', 'Kavya’s mom'],
    ['img/g-safa.jpg', 'Wedding', 'Rohan'],
    ['v/w_ghoomar.mp4', 'Mehendi', 'Simran', 'img/g-ghoomar.jpg'],
    ['img/g-henna.jpg', 'Mehendi', 'Priya'],
    ['v/w_haldi.mp4', 'Haldi', 'Tanya', 'img/g-haldi.jpg'],
    ['img/g-mandap.jpg', 'Wedding', 'Photographer'],
    ['img/g-veil.jpg', 'Wedding', 'Ananya'],
    ['img/g-rings.jpg', 'Wedding', 'Vivaan'],
    ['v/w_phere.mp4', 'Wedding', 'Photographer', 'img/g-phere.jpg'],
    ['v/w_sangeet.mp4', 'Sangeet', 'Dev', 'img/g-sangeet.jpg']
  ].map(([src, cat, by, poster]) => ({ src, cat, by, poster, video: src.endsWith('.mp4') }));

  let mine = [], filter = 'All', view = [];
  const CATS = ['All', 'Haldi', 'Mehendi', 'Sangeet', 'Wedding'];
  $('#chips').innerHTML = CATS.map(c => `<button data-c="${c}"${c === 'All' ? ' class="on"' : ''}>${c}</button>`).join('');
  $('#chips').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.c;
    $$('#chips button').forEach(x => x.classList.toggle('on', x === b));
    render();
  };

  function render() {
    const all = [...mine, ...SAMPLE];
    view = filter === 'All' ? all : all.filter(x => x.cat === filter);
    const ph = view.filter(x => !x.video).length, vi = view.length - ph;
    $('#albumCount').textContent = `${ph} photo${ph === 1 ? '' : 's'} · ${vi} video${vi === 1 ? '' : 's'}`;
    $('#masonry').innerHTML = view.map((x, i) => `
      <button class="tile${x.mine ? ' new' : ''}" data-i="${i}" aria-label="Open ${x.video ? 'video' : 'photo'} from ${esc(x.by)}">
        ${x.video && !x.poster ? `<video src="${x.src}" muted playsinline preload="metadata"></video>` : `<img src="${x.video ? x.poster : x.src}" alt="" loading="lazy">`}
        ${x.video ? '<span class="play">▶</span>' : ''}
        <span class="by">${esc(x.cat)} · from ${esc(x.by)}</span>
      </button>`).join('');
  }
  $('#masonry').onclick = e => { const t = e.target.closest('.tile'); if (t) openLb(+t.dataset.i, view); };

  /* lightbox */
  const lb = $('#lb'), lbMedia = $('#lbMedia');
  let li = 0, lbList = [];
  function openLb(i, list) {
    if (list) lbList = list;
    li = (i + lbList.length) % lbList.length;
    const x = lbList[li];
    lbMedia.innerHTML = x.video ? `<video src="${x.src}" controls autoplay playsinline></video>` : `<img src="${x.src}" alt="">`;
    $('#lbCap').textContent = `${x.cat} · from ${x.by} · ${li + 1} of ${lbList.length}`;
    lb.hidden = false; document.body.style.overflow = 'hidden';
  }
  const closeLb = () => { lb.hidden = true; lbMedia.innerHTML = ''; document.body.style.overflow = ''; };
  $('#lbX').onclick = closeLb;
  $('#lbP').onclick = () => openLb(li - 1);
  $('#lbN').onclick = () => openLb(li + 1);
  lb.onclick = e => { if (e.target === lb) closeLb(); };
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(li - 1);
    if (e.key === 'ArrowRight') openLb(li + 1);
  });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) openLb(li + (dx < 0 ? 1 : -1));
  });

  render();

  /* ---------- private family locker (4-digit PIN) ---------- */
  const PIN = '2027';
  const PRIVATE = [
    ['img/g-family.jpg', 'Family', 'Mehta family'],
    ['img/g-bride2.jpg', 'Family', 'Kavya’s sister'],
    ['img/groom2.jpg', 'Family', 'Kabir'],
    ['img/g-lehenga.jpg', 'Family', 'Ishita'],
    ['img/g-ring2.jpg', 'Family', 'Meera'],
    ['img/bride.jpg', 'Family', 'Kavya’s mom']
  ].map(([src, cat, by]) => ({ src, cat, by, video: false }));
  const lk = $('#locker'), dotsL = $$('#pinDots i'), msg = $('#pinMsg');
  let entry = '';
  const paintPin = () => dotsL.forEach((d, i) => d.classList.toggle('on', i < entry.length));
  function unlock() {
    lk.classList.add('open');
    $('#privGrid').innerHTML = PRIVATE.map((x, i) => `<button class="tile" data-i="${i}" aria-label="Open private photo from ${esc(x.by)}"><img src="${x.src}" alt="" loading="lazy"><span class="by">Family only · from ${esc(x.by)}</span></button>`).join('');
    $('#lockPanel').hidden = true; $('#privWrap').hidden = false;
    $('#privWrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function enter(d) {
    if (lk.classList.contains('open') || entry.length >= 4) return;
    entry += d; paintPin(); msg.textContent = '';
    if (entry.length === 4) setTimeout(() => {
      if (entry === PIN) unlock();
      else { lk.classList.add('shake'); msg.textContent = 'That PIN is not right. Try again.'; setTimeout(() => { lk.classList.remove('shake'); entry = ''; paintPin(); }, 450); }
    }, 180);
  }
  $('#keypad').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k === 'del') { entry = entry.slice(0, -1); paintPin(); msg.textContent = ''; }
    else enter(b.dataset.k);
  });
  addEventListener('keydown', e => {
    if (!lb.hidden || lk.classList.contains('open')) return;
    if (!lk.matches(':hover') && !lk.contains(document.activeElement)) return;
    if (/^\d$/.test(e.key)) enter(e.key);
    if (e.key === 'Backspace') { entry = entry.slice(0, -1); paintPin(); }
  });
  $('#privGrid').onclick = e => { const t = e.target.closest('.tile'); if (t) openLb(+t.dataset.i, PRIVATE); };
  $('#relock').onclick = () => { lk.classList.remove('open'); entry = ''; paintPin(); msg.textContent = ''; $('#lockPanel').hidden = false; $('#privWrap').hidden = true; $('#privGrid').innerHTML = ''; };
  $('#pinHint').onclick = () => { entry = ''; paintPin(); [...PIN].forEach((d, i) => setTimeout(() => enter(d), 160 * (i + 1))); };


  /* ---------- rsvp ---------- */
  $('#rsvpForm').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const name = f.get('name').trim().split(' ')[0] || 'friend';
    $('#rsvpMsg').textContent = f.get('att') === 'yes'
      ? `We can’t wait to see you in Udaipur, ${name}. We’ve noted ${f.get('n')} guest${f.get('n') === '1' ? '' : 's'}, ${f.get('meal').toLowerCase()}.`
      : `We’ll miss you, ${name}. Thank you for letting us know, and do add your wishes to the album.`;
    e.target.hidden = true; $('#rsvpDone').hidden = false;
  };

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));
})();
