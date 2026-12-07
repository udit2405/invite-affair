// Builds pins-videos.csv from the six video pins in video-pins.md.
const fs = require('fs');
const RAW = 'https://raw.githubusercontent.com/udit2405/invite-affair/pinterest-launch/pinterest/media/videos/';
const SITE = 'https://www.groomfit.in/invite-affair/';
const tail = ' Every invite from The Invite Affair arrives as a WhatsApp link plus an MP4 video, personalised by our team. Sample with demo names. Plans from ₹3,999. Send us your wedding date on WhatsApp.';
const V = [
  ['haldi-invitation-video', 'Haldi & Mehendi Invites', 'Haldi Invitation Video for WhatsApp: Your Haldi in a Turmeric Card', 'The Haldi Invite: your haldi film in a turmeric card.', 'designs/', 'haldi-mehendi', '', '2026-12-09T10:00:00', 'haldi invitation video, haldi invite, WhatsApp haldi invitation'],
  ['sangeet-invitation-video', 'Sangeet Night Invitations', 'Sangeet Night Invitation Video in Deep Plum and Gold', 'The Sangeet Night: your sangeet film in a deep plum card.', 'designs/', 'sangeet', '', '2026-12-11T10:00:00', 'sangeet invitation video, sangeet night invite, sangeet card'],
  ['shaadi-invitation-video', 'Indian Wedding Invitation Video Ideas', 'Shaadi Invitation Video: A Royal Maroon Wedding Invite for WhatsApp', 'The Shaadi Invite: your wedding film in a royal maroon card.', 'designs/', 'invitation-video', '', '2026-12-13T10:00:00', 'shaadi invitation video, maroon wedding invite, wedding invitation video'],
  ['whatsapp-wedding-invitation-demo', 'WhatsApp Wedding Invitations', 'WhatsApp Wedding Invitation Video: One Link, Every Function', 'A demo invite with the couple names and function cards.', '', 'whatsapp-invitations', '#offerings', '2026-12-15T10:00:00', 'WhatsApp wedding invitation, wedding invite link, e-invite India'],
  ['wedding-invitation-video-ceremony-film', 'Indian Wedding Invitation Video Ideas', 'Wedding Invitation Video Idea: Your Ceremony Film in a Gold Frame', 'The Ceremony Film: your venue film inside a gold frame.', 'designs/', 'invitation-video', '', '2026-12-17T10:00:00', 'wedding invitation video ideas, ceremony film, gold wedding invite'],
  ['save-the-date-video-themes', 'Save the Date Ideas India', 'Save the Date Video Ideas for Indian Weddings: 4 Themes', 'Four save-the-date themes: Golden Haldi, Mehendi Reveal, The Ring and Sangeet Night.', '', 'save-the-date', '#save-the-date', '2026-12-19T10:00:00', 'save the date video, save the date ideas India, wedding save the date'],
];
const q = s => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const rows = V.map(([f, board, title, line, path, camp, hash, date, kw], i) =>
  [title, `${RAW}${f}.mp4`, board, `${RAW}${f}-cover.jpg`, line + tail, `${SITE}${path}?utm_source=pinterest&utm_medium=video&utm_campaign=${camp}&utm_content=iv-0${i + 1}${hash}`, date, kw].map(q).join(','));
fs.writeFileSync(__dirname + '/../pins-videos.csv', '﻿Title,Media URL,Pinterest board,Thumbnail,Description,Link,Publish date,Keywords\n' + rows.join('\n') + '\n');
console.log(rows.length, 'rows');
