// Builds 6 vertical video pins (720x1280, 30fps, H.264, no audio) from the site's own MP4s:
// trimmed clip + headline overlay for the first 3.5 s + 2.5 s branded end card.
// Audio is removed on purpose: the rights to the music in the sample films are not documented.
const { chromium } = require('playwright-core');
const { execFileSync } = require('child_process');
const fs = require('fs');
const SITE = '/Users/uditsahai/groomfit-website/invite-affair/';
const OUT = SITE + 'assets/pinterest/videos/';
const tmp = __dirname + '/.tmp/v/';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });

const V = [
  { id: 'iv-01', file: 'haldi-invitation-video', src: ['assets/v/design7.mp4'], ss: 0, t: 12, eyebrow: 'Haldi invitation video', head: 'Your haldi, <em>in a turmeric card</em>' },
  { id: 'iv-02', file: 'sangeet-invitation-video', src: ['assets/v/design8.mp4'], ss: 0, t: 12, eyebrow: 'Sangeet invitation video', head: 'Your sangeet, <em>in deep plum</em>' },
  { id: 'iv-03', file: 'shaadi-invitation-video', src: ['assets/v/design9.mp4'], ss: 0, t: 12, eyebrow: 'Shaadi invitation video', head: 'A royal maroon <em>wedding invite</em>' },
  { id: 'iv-04', file: 'whatsapp-wedding-invitation-demo', src: ['assets/v/invite.mp4'], ss: 0, t: 14, eyebrow: 'WhatsApp wedding invitation', head: 'One link. <em>Every function.</em>' },
  { id: 'iv-05', file: 'wedding-invitation-video-ceremony-film', src: ['assets/v/design1.mp4'], ss: 0, t: 12, eyebrow: 'Wedding invitation video', head: 'Your film, <em>in a gold frame</em>' },
  { id: 'iv-06', file: 'save-the-date-video-themes', src: ['assets/v/w_haldi.mp4', 'assets/v/w_mehendi.mp4', 'assets/v/w_rings.mp4', 'assets/v/w_sangeet.mp4'], ss: 0, t: 3, eyebrow: 'Save the date video', head: '4 ways to <em>save the date</em>' },
];

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&family=Playfair+Display:ital,wght@0,500;1,400&display=block');
*{margin:0;padding:0;box-sizing:border-box}html,body{width:720px;height:1280px;background:transparent}
body{font-family:Montserrat,sans-serif;color:#fff}em{font-family:'Playfair Display';font-style:italic;color:#D9B05A}`;
const overlay = v => `<!doctype html><html><head><style>${CSS}
.band{position:absolute;left:0;right:0;bottom:0;height:440px;background:linear-gradient(180deg,rgba(74,20,33,0) 0%,rgba(74,20,33,.92) 38%,#4A1421 100%);padding:0 56px 110px;display:flex;flex-direction:column;justify-content:flex-end}
.e{font:600 20px Montserrat;letter-spacing:.24em;text-transform:uppercase;color:#D9B05A}
h1{font:500 60px/1.06 'Playfair Display';margin-top:14px}
.s{font:500 17px Montserrat;letter-spacing:.2em;text-transform:uppercase;opacity:.7;margin-top:18px}
</style></head><body><div class="band"><div class="e">${v.eyebrow}</div><h1>${v.head}</h1><div class="s">Sample · demo names</div></div></body></html>`;
const endCard = () => `<!doctype html><html><head><style>${CSS}
body{background:radial-gradient(120% 80% at 50% 0%,#7a2739,#6B2131 45%,#4A1421)}
.f{position:absolute;inset:26px;border:2px solid rgba(217,176,90,.55);border-radius:6px}
.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 70px}
.b{font:600 20px Montserrat;letter-spacing:.3em;color:#D9B05A}
h1{font:500 64px/1.08 'Playfair Display';margin:34px 0 26px}
p{font:500 28px/1.4 Montserrat;opacity:.9}
.cta{margin-top:54px;background:#D9B05A;color:#4A1421;font:600 22px Montserrat;letter-spacing:.14em;text-transform:uppercase;padding:22px 32px;border-radius:8px}
.u{position:absolute;bottom:90px;left:0;right:0;text-align:center;font:500 20px Montserrat;letter-spacing:.14em;opacity:.8}
</style></head><body><div class="f"></div><div class="c"><div class="b">THE INVITE AFFAIR · BY GROOMFIT</div>
<h1>Send us your <em>wedding date</em></h1><p>WhatsApp link + MP4 video.<br>Every plan, one link.</p><div class="cta">Message us on WhatsApp</div></div>
<div class="u">theinviteaffair · groomfit.in</div></body></html>`;

const ff = args => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const NORM = 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30,format=yuv420p,setsar=1';

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const shot = async (html, path, transparent) => {
    const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
    fs.writeFileSync(tmp + 'x.html', html); await p.goto('file://' + tmp + 'x.html', { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready); await p.screenshot({ path, omitBackground: !!transparent }); await p.close();
  };
  await shot(endCard(), tmp + 'end.png');
  ff(['-loop', '1', '-t', '2.5', '-i', tmp + 'end.png', '-vf', NORM, '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-an', tmp + 'end.mp4']);
  for (const v of V) {
    await shot(overlay(v), tmp + v.id + '-ov.png', true);
    const parts = v.src.map((s, i) => { const o = `${tmp}${v.id}-p${i}.mp4`; ff(['-ss', String(v.ss), '-t', String(v.t), '-i', SITE + s, '-vf', NORM, '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-an', o]); return o; });
    fs.writeFileSync(tmp + v.id + '.txt', parts.map(p => `file '${p}'`).join('\n'));
    ff(['-f', 'concat', '-safe', '0', '-i', tmp + v.id + '.txt', '-c', 'copy', tmp + v.id + '-body.mp4']);
    ff(['-i', tmp + v.id + '-body.mp4', '-i', tmp + v.id + '-ov.png', '-filter_complex', "[0][1]overlay=0:0:enable='lt(t,3.5)'", '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-an', tmp + v.id + '-ovd.mp4']);
    fs.writeFileSync(tmp + v.id + '-all.txt', `file '${tmp + v.id}-ovd.mp4'\nfile '${tmp}end.mp4'`);
    ff(['-f', 'concat', '-safe', '0', '-i', tmp + v.id + '-all.txt', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-movflags', '+faststart', '-an', `${OUT}${v.file}.mp4`]);
    // cover image (frame at 1s, with overlay) for the Thumbnail column if you bulk-upload videos later
    ff(['-ss', '1', '-i', `${OUT}${v.file}.mp4`, '-frames:v', '1', '-q:v', '3', `${OUT}${v.file}-cover.jpg`]);
    console.log(v.id, v.file, execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'csv=p=0', `${OUT}${v.file}.mp4`]).toString().trim());
  }
  await b.close();
})();
