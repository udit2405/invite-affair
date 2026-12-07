const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const base = 'file:///Users/uditsahai/groomfit-website/invite-affair/';
  // 1. phone templates from landing page, rendered standalone at high DPR
  const p = await b.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 2.5 });
  await p.goto(base + 'index.html'); await p.waitForTimeout(1500);
  for (const k of ['wa','rsvp','itin','site','paper']) {
    await p.evaluate(k => {
      document.querySelectorAll('.capbox').forEach(e => e.remove());
      const box = document.createElement('div'); box.className='capbox';
      box.style.cssText='position:fixed;left:0;top:0;z-index:9999;padding:0;background:transparent';
      const ph = document.createElement('div'); ph.className='phone'; ph.style.setProperty('--pw','300px');
      ph.appendChild(document.getElementById('tpl-'+k).content.cloneNode(true));
      box.appendChild(ph); document.body.appendChild(box);
      document.querySelectorAll('.capbox .rv, .capbox *').forEach(e=>e.classList.add('in'));
    }, k);
    await p.waitForTimeout(4500);
    await p.locator('.capbox .phone .screen').screenshot({ path: `shots/tpl-${k}.png` });
  }
  // 2. sample website, mobile
  const m = await b.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2.5 });
  await m.goto(base + 'sample/index.html'); await m.waitForTimeout(2500);
  await m.addStyleTag({content:'.js .rv{opacity:1!important;transform:none!important}.demo-bar{display:none!important}'});
  for (const id of ['top','couple','story','celebrations','venues','album','locker','rsvp']) {
    const el = m.locator('#'+id); await el.scrollIntoViewIfNeeded(); await m.waitForTimeout(1200);
    await m.screenshot({ path: `shots/site-${id}.png` });
  }
  await b.close();
})();
