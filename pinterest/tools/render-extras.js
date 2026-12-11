// Renders spec-extras.js with the installed Chrome (headless), no npm packages needed.
const { execFileSync } = require('child_process'); const fs = require('fs');
const T = require('./templates'); const { P } = require('./spec-extras');
const OUT = __dirname + '/../media/pins-extra/'; const tmp = __dirname + '/.tmp/';
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
for (const p of P) {
  fs.writeFileSync(tmp + 'p.html', T[p.layout](p.data));
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1000,1500', '--virtual-time-budget=15000', '--screenshot=' + tmp + 'p.png', 'file://' + tmp + 'p.html'], { stdio: 'ignore' });
  execFileSync('python3', ['-c', "import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert('RGB');print(sys.argv[2],im.size);im.save(sys.argv[2],'JPEG',quality=88,optimize=True)", tmp + 'p.png', OUT + p.file], { stdio: 'inherit' });
}
