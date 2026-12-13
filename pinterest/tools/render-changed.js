// Re-renders only the cards whose text or file name differs from the last commit. Uses installed Chrome only.
// Usage: node render-changed.js <folder holding the committed copies of the spec files>
const { execFileSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const T = require('./templates');
const tmp = __dirname + '/.tmp/'; fs.mkdirSync(tmp, { recursive: true });
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
for (const [spec, dir] of [['spec', 'pins'], ['spec-extras', 'pins-extra'], ['spec-more', 'pins-more']]) {
  const now = require('./' + spec).P, was = require(path.resolve(process.argv[2], spec)).P;
  now.forEach((p, i) => {
    if (p.file === was[i].file && JSON.stringify(p.data) === JSON.stringify(was[i].data)) return;
    const out = `${__dirname}/../media/${dir}/`;
    fs.writeFileSync(tmp + 'p.html', T[p.layout](p.data));
    execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1000,1500', '--virtual-time-budget=15000', '--screenshot=' + tmp + 'p.png', 'file://' + tmp + 'p.html'], { stdio: 'ignore' });
    execFileSync('python3', ['-c', "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],'JPEG',quality=88,optimize=True)", tmp + 'p.png', out + p.file]);
    if (p.file !== was[i].file) fs.rmSync(out + was[i].file, { force: true });
    console.log(dir + '/' + p.file);
  });
}
