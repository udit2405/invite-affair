// Builds pins.csv (Pinterest bulk-create format), pins.md and calendar.md from spec.js.
const fs = require('fs');
const { P, BOARDS } = require('./spec');
const OUT = __dirname + '/../';
const byId = Object.fromEntries(P.map(p => [p.id, p]));

// 30 days, 2 pins a day. Start Monday 14 Dec 2026 (peak winter wedding season).
const START = '2026-12-14';
const ORDER = [
  ['001', '014'], ['004', '005'], ['002', '013'], ['003', '007'], ['006', '025'], ['056', '027'], ['024', '043'],
  ['046', '030'], ['042', '021'], ['052', '009'], ['039', '022'], ['026', '049'], ['036', '011'], ['045', '057'],
  ['035', '008'], ['010', '044'], ['041', '053'], ['054', '029'], ['033', '055'], ['018', '058'], ['048', '012'],
  ['031', '015'], ['034', '050'], ['032', '023'], ['038', '059'], ['037', '016'], ['040', '028'], ['047', '060'],
  ['051', '019'], ['017', '020'],
];
const HOOKS = {
  1: 'Week 1 · peak winter wedding season: the core offer (WhatsApp link, plans, function invites)',
  8: 'Week 2 · last-minute December weddings and holiday family time: fast delivery, final checks, etiquette',
  15: 'Week 3 · New Year engagements and planning for Feb–Mar 2027 weddings: save the dates, websites, NRI guests flying home',
  22: 'Week 4 · invitations going out for February weddings: RSVP, itineraries, dress codes, wording',
  29: 'Wrap-up: remaining design showcases',
};
// India is UTC+5:30. Pinterest wants UTC. Weekdays 7:30 PM + 9:30 PM IST; weekends 11:30 AM + 8:30 PM IST.
const SLOTS = { wk: [['14:00:00', '7:30 PM'], ['16:00:00', '9:30 PM']], we: [['06:00:00', '11:30 AM'], ['15:00:00', '8:30 PM']] };

const used = ORDER.flat();
const missing = P.map(p => p.id.slice(3)).filter(x => !used.includes(x));
const dup = used.filter((x, i) => used.indexOf(x) !== i);
if (missing.length || dup.length || used.length !== 60) throw new Error(`schedule: missing ${missing} dup ${dup}`);

const days = ORDER.map((pair, i) => {
  const d = new Date(START + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + i);
  const date = d.toISOString().slice(0, 10), dow = d.getUTCDay(), weekend = dow === 0 || dow === 6;
  const slots = SLOTS[weekend ? 'we' : 'wk'];
  pair.forEach((n, k) => { const p = byId['ia-' + n]; p.publish = `${date}T${slots[k][0]}`; p.ist = `${slots[k][1]} IST`; p.day = i + 1; p.date = date; p.dow = d.toUTCString().slice(0, 3); });
  const boards = pair.map(n => byId['ia-' + n].board);
  if (boards[0] === boards[1] && i < 29) console.warn('same board on day', i + 1);
  return { i: i + 1, date, dow: d.toUTCString().slice(0, 3), pins: pair.map(n => byId['ia-' + n]) };
});

// ---------- CSV ----------
const q = v => { v = String(v ?? ''); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
const HEAD = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'];
const row = p => [p.title, p.mediaUrl, p.boardName, '', p.desc, p.link, p.publish, p.kw.join(', ')].map(q).join(',');
const sorted = [...P].sort((a, b) => a.publish.localeCompare(b.publish));
const csv = rows => '﻿' + [HEAD.join(','), ...rows.map(row)].join('\r\n') + '\r\n';
fs.writeFileSync(OUT + 'pins.csv', csv(sorted));
fs.writeFileSync(OUT + 'pins-part1-days01-15.csv', csv(sorted.filter(p => p.day <= 15)));
fs.writeFileSync(OUT + 'pins-part2-days16-30.csv', csv(sorted.filter(p => p.day > 15)));

// ---------- pins.md ----------
const IMG = '../../groomfit-website/invite-affair/assets/pinterest/pins/';
const catName = { D: 'Design showcase', E: 'Educational', P: 'Product / plan', S: 'Save the date / website' };
let md = `# All 60 pins: The Invite Affair\n\nIn publishing order. Images are previewed from the local website repo. Once you push, each is public at its Media URL.\n\n`;
md += `| Mix | Count |\n|---|---|\n` + Object.entries(catName).map(([k, v]) => `| ${v} | ${P.filter(p => p.cat === k).length} |`).join('\n') + '\n\n';
md += `Every design and sample shown uses demo names: Vivaan & Kavya on the demo invite and sample website, and the demo couples named on /designs/.\n\n---\n\n`;
sorted.forEach(p => {
  md += `## ${p.id} · ${p.title}\n\n<img src="${IMG}${p.file}" width="260" alt="${p.alt.replace(/"/g, '&quot;')}">\n\n`;
  md += `- **Type:** ${catName[p.cat]} · layout \`${p.layout}\`\n- **Board:** ${p.boardName}\n- **Publish:** Day ${p.day}, ${p.dow} ${p.date}, ${p.ist} (CSV: \`${p.publish}\` UTC)\n`;
  md += `- **Description** (${p.desc.length} chars): ${p.desc}\n- **Alt text:** ${p.alt}\n- **Link:** ${p.link}\n- **Media URL:** ${p.mediaUrl}\n- **Keywords:** ${p.kw.join(', ')}\n\n`;
});
fs.writeFileSync(OUT + 'pins.md', md);

// ---------- calendar.md ----------
let cal = `# 30-day Pinterest calendar: The Invite Affair\n\n**${days[0].date} → ${days[29].date}** · 2 pins a day · Indian evenings on weekdays (7:30 PM and 9:30 PM IST), and late morning plus evening on weekends (11:30 AM and 8:30 PM IST).\n\n`;
cal += `The \`Publish date\` column in pins.csv already matches this calendar. Pinterest reads those times as UTC (IST minus 5:30), and they're already converted.\n\n`;
cal += `If you upload after ${days[0].date}, rows dated in the past will publish immediately. Either shift START in \`tools/build-docs.js\` and run \`node build-docs.js\`, or ask me to.\n\n`;
cal += `Pinterest doesn't publish how far ahead a CSV can schedule. If it rejects late dates, upload \`pins-part1-days01-15.csv\` now and \`pins-part2-days16-30.csv\` on day 14. Splitting also helps with a reported bug where only the first rows of a file were created.\n\n`;
cal += `Daily habit, about 10 minutes: re-save one older pin to a second relevant board, and reply to any comments or messages.\n\n`;
days.forEach(d => {
  if (HOOKS[d.i]) cal += `\n### ${HOOKS[d.i]}\n\n| Day | Date | Time (IST) | Pin | Board |\n|---|---|---|---|---|\n`;
  d.pins.forEach(p => { cal += `| ${d.i} | ${d.dow} ${d.date} | ${p.ist.replace(' IST', '')} | ${p.id}: ${p.title} | ${p.boardName} |\n`; });
});
cal += `\n## Board balance over 30 days\n\n| Board | Pins |\n|---|---|\n` + Object.values(BOARDS).map(([n]) => `| ${n} | ${P.filter(p => p.boardName === n).length} |`).join('\n') + '\n';
cal += `\n## Seasonal hooks to reuse after day 30\n- **Jan–Feb:** peak shaadi season. Repeat the haldi, mehendi and sangeet function pins and the Celebration plan.\n- **Mar–Apr:** couples engaged over the winter start planning. Lead with save-the-date and website pins.\n- **Apr–Jun:** summer and destination weddings. Use the NRI travel info and venues pins.\n- **Sep–Oct:** the run-up to the winter season. Repeat the plans and the "7 things" checklist.\n`;
fs.writeFileSync(OUT + 'calendar.md', cal);
console.log('ok', sorted.length, 'rows;', days[0].date, '→', days[29].date);
