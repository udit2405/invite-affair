// Re-renders the 3 cards whose image carried the old prices, and writes a CSV for them. Uses installed Chrome only.
const { execFileSync } = require('child_process'); const fs = require('fs');
const T = require('./templates'); const { P } = require('./spec');
const IDS = ['ia-004', 'ia-043', 'ia-044'];
const OUT = __dirname + '/../media/pins/'; const tmp = __dirname + '/.tmp/';
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const q = s => '"' + String(s).replace(/"/g, '""') + '"';
const rows = ['﻿Title,Media URL,Pinterest board,Thumbnail,Description,Link,Publish date,Keywords'];
for (const id of IDS) {
  const p = P.find(x => x.id === id);
  fs.writeFileSync(tmp + 'p.html', T[p.layout](p.data));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1000,1500', '--virtual-time-budget=15000', '--screenshot=' + tmp + 'p.png', 'file://' + tmp + 'p.html'], { stdio: 'ignore' });
  execFileSync('python3', ['-c', "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');im.save(sys.argv[2],'JPEG',quality=88,optimize=True)", tmp + 'p.png', OUT + p.file]);
  console.log(id, p.file, p.mediaUrl);
  rows.push([q(p.title), p.mediaUrl, p.boardName, '', q(p.desc), p.link, '', q(p.kw)].join(','));
}
fs.writeFileSync(__dirname + '/../pins-price-fix.csv', rows.join('\n') + '\n');
