// Usage: node render.js samples   (renders samples.js)
//        node render.js all       (renders all 60 from spec.js)
// Writes JPGs (<1 MB) to pinterest/media/ in this repo (the website is not touched).
const { chromium } = require('playwright-core');
const { execFileSync } = require('child_process');
const fs = require('fs');
const T = require('./templates');
const OUT = __dirname + '/../media/';
const tmp = __dirname + '/.tmp/';

const toJpg = (png, jpg) => execFileSync('python3', ['-c', `
import sys,os
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB')
q=90
while True:
  im.save(sys.argv[2],'JPEG',quality=q,optimize=True,progressive=True)
  if os.path.getsize(sys.argv[2])<950_000 or q<=60: break
  q-=5
print(sys.argv[2],im.size,os.path.getsize(sys.argv[2])//1024,'KB q',q)`, png, jpg], { stdio: 'inherit' });

(async () => {
  const mode = process.argv[2] || 'samples';
  const set = mode === 'all' ? { pins: require('./spec').P, cover: require('./samples').cover } : require('./samples');
  fs.mkdirSync(OUT + 'pins', { recursive: true }); fs.mkdirSync(OUT + 'profile', { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
  const b = await chromium.launch({ channel: 'chrome' });
  const shoot = async (html, w, h, jpg) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    fs.writeFileSync(tmp + 'p.html', html);
    await p.goto('file://' + tmp + 'p.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: tmp + 'p.png' }); await p.close();
    toJpg(tmp + 'p.png', jpg);
  };
  for (const pin of set.pins) await shoot(T[pin.layout](pin.data), 1000, 1500, OUT + 'pins/' + pin.file);
  // Profile picture and cover come from the supplied logo, so only samples render the old ones.
  if (set.cover && mode !== 'all') {
    await shoot(T.avatar(), 1000, 1000, OUT + 'profile/sample-profile.jpg');
    await shoot(T.cover(set.cover), 1920, 1080, OUT + 'profile/sample-cover.jpg');
  }
  await b.close();
})();
