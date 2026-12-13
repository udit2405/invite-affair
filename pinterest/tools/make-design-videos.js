// Builds 12 vertical design videos from the site's own sample clips, and the bulk-upload CSV for them.
// Same look as make-videos.js (headline for 3.5 s, then the branded end card, no audio). Uses installed Chrome and ffmpeg only.
// Design 17 is left out on purpose: the site does not mark its names as demo names.
const { execFileSync } = require('child_process'); const fs = require('fs');
const SITE = '/Users/uditsahai/groomfit-website/invite-affair/assets/v/';
const OUT = __dirname + '/../media/videos/'; const tmp = __dirname + '/.tmp/d/';
const CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(tmp, { recursive: true });
const base = fs.readFileSync(__dirname + '/make-videos.js', 'utf8');
const cut = (a, b) => base.slice(base.indexOf(a), base.indexOf(b));
const { overlay, endCard } = new Function(cut('const CSS', 'const ff =') + 'return {overlay, endCard};')();

const INV = 'Indian Wedding Invitation Video Ideas', STD = 'Save the Date Ideas India', WA = 'WhatsApp Wedding Invitations';
// clip, seconds kept (stops before the clip's own ending), file, board, eyebrow, headline, title, line, sample names, keywords
const V = [
  [2, 8.8, 'polaroid-montage-invitation-video', INV, 'Wedding invitation video', 'The Polaroid <em>Montage</em>', 'Polaroid Wedding Invitation Video: Your Photos as a Keepsake Reel', 'The Polaroid Montage: your pre-wedding photos as a keepsake reel.', 'Harsh & Aayushi', 'polaroid wedding invite, pre-wedding photo invitation, wedding invitation video'],
  [12, 29, 'terrace-walk-save-the-date-video', STD, 'Save the date video', 'The Terrace <em>Walk</em>', 'Illustrated Save the Date Video: The Terrace Walk', 'The Terrace Walk: an illustrated save-the-date, a couple walking a palace terrace with peacocks and butterflies.', 'Hardik & Mahek', 'illustrated save the date, save the date video India, animated save the date'],
  [3, 12, 'cinematic-noir-invitation-video', INV, 'Cinematic wedding invitation', 'The Cinematic <em>Noir</em>', 'Black and White Wedding Invitation Video, Palace Style', 'The Cinematic Noir: a black-and-white wedding film made into a palace-style invitation.', 'Rohan & Ananya', 'cinematic wedding invitation, black and white wedding invitation, wedding invitation video'],
  [13, 20.5, 'lotus-pond-invitation-video', INV, 'Animated wedding invitation', 'The Lotus <em>Pond</em>', 'Animated Wedding Invitation with Ganesh, Mandap and Lotus Pond', 'The Lotus Pond: an illustrated invite with Shri Ganesh, a flower-draped mandap and swans on a lotus pond.', 'Shruti & Vaibhav', 'animated wedding invitation, Ganesh wedding invitation, traditional e-invite'],
  [4, 9.8, 'golden-hour-save-the-date-video', STD, 'Save the date video', 'The Golden <em>Hour</em>', 'Golden Hour Save the Date Video from a Pre-Wedding Shoot', 'The Golden Hour: your pre-wedding shoot, full screen, with a save-the-date written over it.', 'Kabir & Meera', 'save the date video, pre-wedding save the date, save the date ideas India'],
  [14, 20, 'royal-arch-invitation-video', INV, 'Royal wedding invitation', 'The Royal <em>Arch</em>', 'Royal Wedding Invitation Video: Maroon and Gold Palace Arch', 'The Royal Arch: a gold-and-maroon palace arch with Shri Ganesh and a decorated white horse, then your names and venue.', 'Arjun & Meera', 'royal wedding invitation, maroon and gold wedding invitation, palace invitation'],
  [5, 6.3, 'arched-window-invitation-video', INV, 'Ivory and gold invitation', 'The Arched <em>Window</em>', 'Ivory and Gold Wedding Invitation Video with an Arched Window', 'The Arched Window: a light ivory card with your film playing inside a gold arch.', 'Arjun & Ira', 'ivory and gold invitation, arch wedding invitation, minimalist Indian wedding invitation'],
  [15, 9.8, 'garden-swing-invitation-video', INV, 'Pastel wedding invitation', 'The Garden <em>Swing</em>', 'Pastel Wedding Invitation Video: Couple on a Flower Swing', 'The Garden Swing: a pastel palace garden with a couple on a flower swing over a lotus pond.', 'Rajneesh & Bhavika', 'pastel wedding invitation, floral e-invite, illustrated wedding invitation'],
  [6, 12, 'garden-montage-invitation-video', INV, 'Pre-wedding film invitation', 'The Garden <em>Montage</em>', 'Garden Wedding Invitation Video in Forest Green', 'The Garden Montage: the best moments of your pre-wedding film in a forest-green frame.', 'Vihaan & Tara', 'garden wedding invitation, pre-wedding film invitation, green wedding invitation'],
  [10, 23.5, 'palace-evening-invitation-video', INV, 'Wedding invitation video', 'The Palace <em>Evening</em>', 'Udaipur Palace Wedding Invitation Video with Falling Petals', 'The Palace Evening: an animated invite with palace, rings, mandap and fireworks pictures and falling petals.', 'Vivaan & Kavya', 'palace wedding invitation, destination wedding invitation, animated e-invite'],
  [11, 32.5, 'shubh-vivah-love-story-invitation-video', INV, 'Story wedding invitation', 'Shubh Vivah, <em>a love story</em>', 'Love Story Wedding Invitation Video in Hindi and English', 'Shubh Vivah, A Love Story: your own wedding moments in slow motion, each with a Hindi and English line.', 'Vihaan & Anaya', 'Hindi wedding invitation video, love story invitation, shubh vivah'],
  [16, 8.8, 'wedding-thank-you-card-video', WA, 'After the wedding', 'The thank-you <em>card</em>', 'Wedding Thank You Video Card to Send on WhatsApp', 'The Thank-You Card: your wedding moments with a thank-you line for your guests.', 'Aarav & Meher', 'wedding thank you card, thank you video for guests, after wedding message'],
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
  const link = `https://www.groomfit.in/invite-affair/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=designs&utm_content=iv-${String(i + 7).padStart(2, '0')}`;
  // one a day at 2:00 PM UTC (7:30 PM IST)
  const date = new Date(Date.UTC(2026, 11, 15 + i, 14)).toISOString().slice(0, 19);
  rows.push([q(title), `${RAW}${file}.mp4`, board, `${RAW}${file}-cover.jpg`, q(desc), link, date, q(kw)].join(','));
  console.log(n, file, desc.length, title.length);
});
fs.writeFileSync(__dirname + '/../pins-videos-designs.csv', rows.join('\n') + '\n');
