const { chromium } = require('playwright-core');
const { P } = require('./spec');
const BASE = 'http://127.0.0.1:8765/invite-affair/';
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  // 1. anchors from every pin link
  const combos = [...new Set(P.map(p => p.link.replace('https://www.groomfit.in/invite-affair/', '')))];
  const seen = new Set();
  for (const c of combos) {
    const [pathq, hash] = c.split('#'); const key = pathq.split('?')[0] + '#' + (hash || '');
    if (seen.has(key)) continue; seen.add(key);
    for (const vp of [{ width: 390, height: 844 }, { width: 1366, height: 800 }]) {
      const ctx = await b.newContext({ viewport: vp }); const pg = await ctx.newPage();
      pg.on('pageerror', e => errors.push(key + ' ' + e.message));
      pg.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_|404|favicon|openstreetmap/i.test(m.text())) errors.push(key + ' console ' + m.text()); });
      await pg.goto(BASE + c, { waitUntil: 'load' }); await pg.waitForTimeout(3500);
      const r = await pg.evaluate(h => { if (!h) return { top: Math.round(scrollY), ok: scrollY < 5 }; const el = document.getElementById(h); if (!el) return { missing: true }; const t = el.getBoundingClientRect().top; return { top: Math.round(t), ok: t > -5 && t < 160 }; }, hash);
      console.log((r.ok ? 'OK  ' : 'FAIL') + ' anchor ' + key.padEnd(28) + ` ${vp.width}px top=${r.top}${r.missing ? ' MISSING' : ''}`);
      await ctx.close();
    }
  }
  // 2. WhatsApp prefill
  const waHrefs = pg => pg.evaluate(() => [...document.querySelectorAll('a[href*="wa.me/"]')].map(a => decodeURIComponent((a.href.split('text=')[1] || '').replace(/\+/g, '%20'))));
  let ctx = await b.newContext(); let pg = await ctx.newPage();
  await pg.goto(BASE + '?utm_source=pinterest&utm_medium=pin&utm_content=ia-014#pricing'); await pg.waitForTimeout(800);
  let h = await waHrefs(pg);
  console.log('pinterest index: ' + h.length + ' wa links, tagged ' + h.filter(t => t.startsWith('Hi, I found you on Pinterest (ref ia-014). ')).length);
  console.log('  e.g. ' + h[0]); console.log('  e.g. ' + h[h.length - 1]);
  await pg.evaluate(() => { window.__opened = null; window.open = u => { window.__opened = u; }; });
  await pg.fill('#enq input[name=n]', 'Test & Couple'); await pg.click('#enq button[type=submit]');
  console.log('  form -> ' + decodeURIComponent((await pg.evaluate(() => window.__opened)).split('text=')[1]).split('\n')[0]);
  // grid "Enquire" link built by main.js, tagged on click
  const g = await pg.evaluate(() => { const a = [...document.querySelectorAll('#grid a[href*="wa.me"]')][0]; a.addEventListener('click', e => e.preventDefault()); a.click(); return decodeURIComponent(a.href.split('text=')[1]); });
  console.log('  grid enquire -> ' + g);
  for (const path of ['designs/', 'sample/', 'refund-policy/']) {
    await pg.goto(BASE + path); await pg.waitForTimeout(600); h = await waHrefs(pg);
    console.log(`  later visit ${path} (no utm): ${h.filter(t => t.startsWith('Hi, I found you on Pinterest')).length}/${h.length} tagged; e.g. ${h[0]}`);
  }
  await pg.goto(BASE + '?utm_source=instagram'); await pg.waitForTimeout(500); h = await waHrefs(pg);
  console.log('  then utm_source=instagram: tagged ' + h.filter(t => t.includes('Pinterest')).length + ' (expect 0)');
  await ctx.close();
  ctx = await b.newContext(); pg = await ctx.newPage();
  await pg.goto(BASE); await pg.waitForTimeout(600); h = await waHrefs(pg);
  console.log('normal visitor: tagged ' + h.filter(t => t.includes('Pinterest')).length + ' of ' + h.length + ' (expect 0); e.g. ' + h[0]);
  await pg.evaluate(() => { window.open = u => { window.__opened = u; }; });
  await pg.fill('#enq input[name=n]', 'A & B'); await pg.click('#enq button[type=submit]');
  console.log('  form -> ' + decodeURIComponent((await pg.evaluate(() => window.__opened)).split('text=')[1]).split('\n')[0]);
  await ctx.close();
  console.log('JS errors: ' + (errors.length ? '\n' + [...new Set(errors)].join('\n') : 'none'));
  await b.close();
})();
