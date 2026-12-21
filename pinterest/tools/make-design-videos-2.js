// Builds 8 more vertical design videos from the site's own sample clips, and the bulk-upload CSV for them.
// Same look as make-videos.js (headline for 3.5 s, then the branded end card, no audio). Uses installed Chrome and ffmpeg only.
// Design 17 is left out on purpose: the site does not mark its names as demo names.
const { execFileSync } = require('child_process'); const fs = require('fs');
const SITE = '/private/tmp/claude-501/s/586165430132/scratchpad/new/';
const OUT = __dirname + '/../media/videos/'; const tmp = __dirname + '/.tmp/d/';
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(tmp, { recursive: true });
const base = fs.readFileSync(__dirname + '/make-videos.js', 'utf8');
const cut = (a, b) => base.slice(base.indexOf(a), base.indexOf(b));
const { overlay, endCard } = new Function(cut('const CSS', 'const ff =') + 'return {overlay, endCard};')();

const INV = 'Indian Wedding Invitation Video Ideas', STD = 'Save the Date Ideas India', WA = 'WhatsApp Wedding Invitations';
// clip, seconds kept (stops before the clip's own ending), file, board, eyebrow, headline, title, line, sample names, keywords
const V = [
  [18, 28, 'lantern-palace-invitation-video', INV, 'Wedding invitation video', 'The Lantern <em>Palace</em>', 'Wedding Invitation Video: Floral Envelope Opens to a Lantern-Lit Palace', 'The Lantern Palace: a floral envelope opens to Shri Ganesh in a gold halo, your names under a lantern-lit arch and your venue lit up at night.', 'Aditi & Raghav', 'wedding invitation video, envelope wedding invitation, Jaipur wedding invitation'],
  [19, 27, 'rose-fountain-invitation-video', INV, 'Wedding invitation video', 'The Rose <em>Fountain</em>', 'Rose Envelope Wedding Invitation Video with a Wax Seal', 'The Rose Fountain: a rose-printed envelope with a wax seal opens to doves and marble pillars, your names in script and a fountain garden for the date and venue.', 'Zaid & Alina', 'rose wedding invitation, wax seal invitation, Hyderabad wedding invitation, wedding invitation video'],
  [20, 20, 'garden-welcome-nikah-invitation-video', INV, 'Nikah invitation video', 'The Garden <em>Welcome</em>', 'Nikah Invitation Video: A Welcome Sign Among Real Roses', 'The Garden Welcome: a white welcome sign among roses and ivory drapes while your names write themselves on, followed by the Nikah, the Walima and a thank-you note.', 'Ayaan & Zoya', 'nikah invitation video, walima invitation, Muslim wedding invitation video, Lucknow wedding'],
  [21, 12, 'candlelight-nikah-save-the-date-video', STD, 'Nikah save the date', 'The Candlelight <em>Nikah</em>', 'Nikah Save the Date Video by Candlelight', 'The Candlelight Nikah: a save-the-date film by candlelight, with calendar pages turning to your date and a ring box opening at the end.', 'Y & N', 'nikah save the date, candlelight save the date, save the date video, Muslim wedding save the date'],
  [22, 22, 'candlelit-date-save-the-date-reel', STD, 'Save the date reel', 'The Candlelit <em>Date</em>', 'Candlelit Save the Date Reel with Torn-Paper Cards', 'The Candlelit Date: a lettered card asks you to hold the date, torn-paper cards turn to your date and names, and it closes on your invitation.', 'K & M', 'save the date reel, candlelit save the date, torn paper save the date, nikah save the date'],
  [23, 48, 'nikah-table-invitation-video', INV, 'Nikah invitation video', 'The Nikah <em>Table</em>', 'Nikah Invitation Video Told on a Candlelit Table', 'The Nikah Table: a nikah invitation told on a candlelit table, with a lettered keepsake, a treasure chest holding a pearl-tied scroll, framed verses and your invitation card.', 'N & M', 'nikah invitation, nikah card video, candlelit invitation, Muslim wedding invitation'],
  [24, 58, 'crimson-nikah-invitation-video', INV, 'Nikah invitation video', 'The Crimson <em>Nikah</em>', 'Crimson and Gold Nikah Invitation Video with a Velvet Scroll', 'The Crimson Nikah: a crimson-and-gold invitation by candlelight, with a velvet scroll and a jewelled chest opening to your names and date.', 'A & R', 'crimson nikah invitation, gold nikah card, velvet scroll invitation, nikah invitation video'],
  [25, 29, 'forever-begins-here-save-the-date-video', STD, 'Save the date video', 'Forever begins <em>here</em>', 'Moody Candlelit Save the Date Video with Childhood Photos', 'Forever Begins Here: a moody candlelit save-the-date where torn-paper cards reveal the names, childhood photos and the date, ending on the invitation.', 'S & R', 'moody save the date, candlelit save the date video, childhood photos save the date, save the date ideas'],
];

const shot = (html, png) => {
  fs.writeFileSync(tmp + 'x.html', html);
  execFileSync(CH, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=720,1280', '--virtual-time-budget=15000', '--default-background-color=00000000', '--screenshot=' + png, 'file://' + tmp + 'x.html'], { stdio: 'ignore' });
};
const ff = args => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const NORM = 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30,format=yuv420p,setsar=1';
shot(endCard(), tmp + 'end.png');

const RAW = 'https://raw.githubusercontent.com/udit2405/invite-affair/pinterest-launch/pinterest/media/videos/';
const q = s => '"' + String(s).replace(/"/g, '""') + '"';
const rows = ['﻿Title,Media URL,Pinterest board,Thumbnail,Description,Link,Publish date,Keywords'];
V.forEach(([n, t, file, board, eyebrow, head, title, line, names, kw], i) => {
  shot(overlay({ eyebrow, head }), tmp + 'ov.png');
  ff(['-t', String(t), '-i', `${SITE}design${n}.mp4`, '-loop', '1', '-t', '2.5', '-i', tmp + 'end.png', '-i', tmp + 'ov.png', '-filter_complex',
    `[0:v]${NORM},trim=0:${t},setpts=PTS-STARTPTS[a];[a][2:v]overlay=0:0:enable='lt(t,3.5)',format=yuv420p[o];[1:v]${NORM}[e];[o][e]concat=n=2:v=1[v]`,
    '-map', '[v]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-movflags', '+faststart', '-an', `${OUT}${file}.mp4`]);
  ff(['-ss', '1.5', '-i', `${OUT}${file}.mp4`, '-frames:v', '1', '-q:v', '3', `${OUT}${file}-cover.jpg`]);
  const desc = `${line} Personalised by our team and sent as a WhatsApp link plus an MP4 video. Sample with demo names (${names}). Send us your wedding date on WhatsApp.`;
  const link = `https://www.groomfit.in/invite-affair/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=designs&utm_content=iv-${String(i + 19).padStart(2, '0')}`;
  // one a day at 10:00 UTC
  const date = new Date(Date.UTC(2026, 11, 23 + i, 10)).toISOString().slice(0, 19);
  rows.push([q(title), `${RAW}${file}.mp4`, board, `${RAW}${file}-cover.jpg`, q(desc), link, date, q(kw)].join(','));
  console.log(n, file, desc.length, title.length);
});
fs.writeFileSync(__dirname + '/../pins-videos-designs-2.csv', rows.join('\n') + '\n');
