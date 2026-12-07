// The 60 Pinterest pins for The Invite Affair. Every fact here is taken from groomfit.in/invite-affair.
// Mix: 24 design showcase (D), 15 educational (E), 12 product/plan (P), 9 save-the-date & website (S).
const BOARDS = {
  video: ['Indian Wedding Invitation Video Ideas', 'invitation-video'],
  wa: ['WhatsApp Wedding Invitations', 'whatsapp-invitations'],
  hm: ['Haldi & Mehendi Invites', 'haldi-mehendi'],
  sangeet: ['Sangeet Night Invitations', 'sangeet'],
  std: ['Save the Date Ideas India', 'save-the-date'],
  site: ['Wedding Website Inspiration', 'wedding-website'],
  paper: ['3D Paper-Craft Wedding Cards', 'paper-craft'],
  rsvp: ['Wedding Guest RSVP & Itinerary Ideas', 'rsvp-itinerary'],
  plan: ['Indian Wedding Planning Checklist', 'planning-checklist'],
};

const DESIGNS = [
  null,
  { name: 'The Ceremony Film', line: 'Your wedding film in a gold frame, with names, date and venue written over it.', demo: 'Ajeet & Mahika' },
  { name: 'The Polaroid Montage', line: 'Your pre-wedding photos as a keepsake reel, set to music.', demo: 'Harsh & Aayushi' },
  { name: 'The Cinematic Noir', line: 'A black-and-white wedding film made into a palace-style invitation.', demo: 'Rohan & Ananya' },
  { name: 'The Golden Hour Save-the-Date', line: 'Your pre-wedding shoot, full screen, with a save-the-date written over it.', demo: 'Kabir & Meera' },
  { name: 'The Arched Window', line: 'A light ivory card with your film playing inside a gold arch.', demo: 'Arjun & Ira' },
  { name: 'The Garden Montage', line: 'The best moments of your pre-wedding film, cut together in a forest-green frame.', demo: 'Vihaan & Tara' },
  { name: 'The Haldi Invite', line: 'Your Haldi film in a turmeric card, with invitation lines flowing below it.', demo: 'Aarush & Priya' },
  { name: 'The Sangeet Night', line: 'Your Sangeet film in a deep plum card, with invitation lines flowing below it.', demo: 'Sourabh & Manisha' },
  { name: 'The Shaadi Invite', line: 'Your wedding film in a royal maroon card, with invitation lines flowing below it.', demo: 'Aryan & Shanaya' },
];

const P = []; // pins in id order
const add = p => P.push(p);

// ---------------- D: design showcases (24) ----------------
const dA = [ // design layout, one per design
  [1, 'video', 'Royal wedding invitation video', 'The Ceremony <em>Film</em>', 'Your wedding film in a gold frame',
    'Royal Wedding Invitation Video: The Ceremony Film in a Gold Frame', ['royal wedding invitation video', 'wedding invitation video India', 'animated wedding invitation', 'Indian wedding e-invite', 'maroon and gold wedding invitation']],
  [2, 'video', 'Polaroid wedding invitation video', 'The Polaroid <em>Montage</em>', 'Your pre-wedding photos as a keepsake reel',
    'Polaroid Wedding Invitation Video: Pre-Wedding Photos as a Keepsake Reel', ['polaroid wedding invite', 'pre-wedding photo invitation', 'wedding invitation video', 'digital wedding card', 'video invitation for marriage']],
  [3, 'video', 'Cinematic wedding invitation', 'The Cinematic <em>Noir</em>', 'A black-and-white film, palace style',
    'Cinematic Wedding Invitation Video in Black and White, Palace Style', ['cinematic wedding invitation', 'black and white wedding invitation', 'palace wedding invitation', 'wedding invite reel', 'Rajasthani wedding invite']],
  [4, 'std', 'Save the date video', 'The Golden <em>Hour</em>', 'A save-the-date over your pre-wedding shoot',
    'Save the Date Video Idea: Golden Hour Pre-Wedding Shoot, Full Screen', ['save the date video Indian', 'pre-wedding save the date video', 'save the date ideas India', 'save the date reel', 'save the date for WhatsApp']],
  [5, 'video', 'Ivory and gold wedding invite', 'The Arched <em>Window</em>', 'Your film inside a gold arch',
    'Ivory and Gold Wedding Invitation Video with an Arched Window Frame', ['ivory and gold invitation', 'arch wedding invitation', 'minimalist Indian wedding invitation', 'wedding invitation video', 'beach wedding invite']],
  [6, 'video', 'Pre-wedding film invitation', 'The Garden <em>Montage</em>', 'Your film in a forest-green frame',
    'Garden Wedding Invitation Video: Pre-Wedding Film in a Forest-Green Frame', ['garden wedding invitation', 'pre-wedding film invitation', 'wedding invitation video India', 'e-invite for wedding', 'green wedding invitation']],
  [7, 'hm', 'Haldi invitation video', 'The Haldi <em>Invite</em>', 'Your haldi film in a turmeric card',
    'Haldi Invitation Video: Your Haldi Film in a Turmeric-Yellow Card', ['haldi invitation', 'haldi invitation video', 'haldi ceremony invite', 'haldi e-invite', 'yellow wedding invitation']],
  [8, 'sangeet', 'Sangeet invitation video', 'The Sangeet <em>Night</em>', 'Your sangeet film in a deep plum card',
    'Sangeet Invitation Video: Your Sangeet Film in a Deep Plum Card', ['sangeet invitation', 'sangeet night invitation', 'sangeet invite video', 'purple wedding invitation', 'Indian wedding function invite']],
  [9, 'video', 'Shaadi invitation video', 'The Shaadi <em>Invite</em>', 'Your wedding film in royal maroon',
    'Shaadi Invitation Video: Your Wedding Film in a Royal Maroon Card', ['shaadi invitation', 'shaadi card', 'wedding invitation video', 'maroon wedding invitation', 'digital shaadi card']],
];
const dIds = {};
dA.forEach(([n, b, eyebrow, headline, caption, title, kw], i) => {
  const d = DESIGNS[n]; const id = i === 6 ? 'ia-005' : null;
  dIds[n] = add({ id, cat: 'D', layout: 'design', file: id ? 'haldi-invitation-video-design-07.jpg' : `${kw[0].replace(/ /g, '-').toLowerCase()}-design-0${n}.jpg`, board: b, path: 'designs/',
    data: { eyebrow, headline, screen: `assets/img/design${n}.jpg`, caption },
    title, kw,
    desc: `Design 0${n}, ${d.name}: ${d.line[0].toLowerCase() + d.line.slice(1)} Every invite from The Invite Affair arrives as a WhatsApp link plus an MP4 video, personalised by our team with your names, family and functions. This sample uses demo names (${d.demo}). Watch it on a phone at the link, then send us your wedding date on WhatsApp.`,
    alt: `Phone showing sample wedding invitation Design 0${n}, ${d.name}, with demo names ${d.demo}, on a maroon background with gold text.` });
});

const dB = [ // phone + headline, mid-video frame
  [1, 'video', 'light', 'Wedding invitation video', 'A royal invite, <em>in a gold frame</em>', 'Wedding Invitation Video Ideas: A Royal Invite in a Gold Frame', ['wedding invitation video ideas', 'royal Indian wedding invitation', 'video invitation for marriage', 'wedding e-card', 'WhatsApp wedding invitation']],
  [2, 'video', 'dark', 'Pre-wedding photo invite', 'Your photos, <em>as a keepsake reel</em>', 'Pre-Wedding Photo Invitation Idea: Your Photos as a Keepsake Reel', ['pre-wedding photo invitation', 'polaroid wedding invite', 'wedding invite reel', 'digital wedding invitation', 'couple photo invitation']],
  [3, 'video', 'light', 'Black and white wedding invite', 'Black and white, <em>palace style</em>', 'Black and White Wedding Invitation Video, Palace Style', ['black and white wedding invitation', 'cinematic wedding invite', 'palace wedding', 'wedding invitation video India', 'elegant wedding e-invite']],
  [4, 'std', 'dark', 'Save the date video', 'Golden hour, <em>full screen</em>', 'Save the Date Video Idea for Indian Weddings: Golden Hour, Full Screen', ['save the date video', 'save the date Indian wedding', 'golden hour save the date', 'pre-wedding shoot save the date', 'save the date announcement']],
  [5, 'video', 'dark', 'Ivory and gold e-invite', 'Your film, <em>inside a gold arch</em>', 'Ivory and Gold E-Invite: Your Wedding Film Inside a Gold Arch', ['ivory and gold wedding invitation', 'arch invitation design', 'beach wedding invitation India', 'e-invite for wedding', 'minimal wedding invite']],
  [6, 'video', 'light', 'Garden wedding invitation', 'A garden wedding, <em>in forest green</em>', 'Garden Wedding Invitation Video in Forest Green', ['garden wedding invitation', 'forest green wedding invite', 'outdoor wedding India', 'wedding invitation video', 'pre-wedding film invite']],
  [7, 'hm', 'dark', 'Haldi e-invite', 'A little turmeric, <em>a lot of love</em>', 'Haldi E-Invite Idea: A Little Turmeric, a Lot of Love', ['haldi e-invite', 'haldi invitation', 'haldi ceremony invitation video', 'haldi function card', 'yellow haldi invite']],
  [8, 'sangeet', 'light', 'Sangeet invitation video', 'Your sangeet, <em>in deep plum</em>', 'Sangeet Invitation Video Idea in Deep Plum and Gold', ['sangeet invitation video', 'sangeet night invite', 'sangeet e-invite', 'dance night invitation', 'Indian wedding sangeet']],
  [9, 'video', 'dark', 'Shaadi invitation video', 'Bless us as we <em>begin our forever</em>', 'Shaadi Invitation Video: Bless Us as We Begin Our Forever', ['shaadi invitation video', 'Hindu wedding invitation', 'wedding invitation video India', 'shaadi card online', 'vivah nimantran']],
];
dB.forEach(([n, b, theme, eyebrow, headline, title, kw]) => {
  const d = DESIGNS[n];
  add({ cat: 'D', layout: 'phoneHeadline', file: `${kw[0].replace(/ /g, '-').toLowerCase()}-0${n}b.jpg`, board: b, path: 'designs/',
    data: { theme, eyebrow, headline, screen: `shots/design${n}-b.jpg`, pw: 470 },
    title, kw,
    desc: `${d.name} (Design 0${n}): ${d.line[0].toLowerCase() + d.line.slice(1)} Your guests open it from one link on any phone, with no app and no login, and you also get an MP4 to forward. Our designers personalise it with your names, photographs and every function. Sample shown with demo names (${d.demo}). Send us your wedding date on WhatsApp.`,
    alt: `A frame from sample invitation Design 0${n}, ${d.name}, on a phone, with the headline "${headline.replace(/<\/?em>/g, '')}". Demo names ${d.demo}.` });
});

// more design showcases: paper-craft, function cards from the demo invite, WhatsApp
add({ cat: 'D', layout: 'phoneHeadline', file: '3d-paper-craft-wedding-card-digital.jpg', board: 'paper', path: '', hash: 'offerings',
  data: { theme: 'dark', eyebrow: '3D paper-craft wedding card', headline: 'Wax seals and <em>pop-up scenes</em>', sub: 'Layered paper arches that feel like a real card.', screen: 'shots/tpl-paper.png', pw: 420 },
  title: '3D Paper-Craft Wedding Card, Digital: Wax Seals and Pop-Up Scenes', kw: ['3D wedding card', 'paper-craft wedding invitation', 'pop-up wedding card', 'wax seal wedding invitation', 'digital wedding card'],
  desc: 'A 3D wedding card that never needs a courier: layered paper arches, wax seals and pop-up scenes that feel like a real card in your hands, delivered as a WhatsApp link plus MP4. The 3D paper-craft style is an upgrade on any plan for ₹1,999. Shown here with our demo couple, Vivaan & Kavya. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing a digital 3D paper-craft wedding card with a pink arch, wax seal and the demo names Vivaan and Kavya.' });
add({ cat: 'D', layout: 'phoneHeadline', file: 'haldi-function-card-e-invite.jpg', board: 'hm', path: '', hash: 'offerings',
  data: { theme: 'light', eyebrow: 'Haldi function card', headline: 'Every function <em>gets its own card</em>', screen: 'assets/img/inv_12.jpg', pw: 470 },
  title: 'Haldi Function Card Idea: Every Function Gets Its Own Card in One Link', kw: ['haldi function card', 'haldi invitation', 'multi-function wedding invite', 'wedding function invites', 'Hindi wedding invitation'],
  desc: 'Haldi, mehendi, sangeet and the wedding, each with its own card inside one invite link: a Hindi couplet, the date, time and venue, plus directions. With the Celebration plan (₹11,999) every function is included, in two languages. This is a frame from our demo invite for Vivaan & Kavya. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing a cream and marigold haldi function card with a Hindi couplet, from a demo wedding invitation.' });
add({ cat: 'D', layout: 'phoneHeadline', file: 'mehendi-invitation-card-hindi.jpg', board: 'hm', path: '', hash: 'offerings',
  data: { theme: 'dark', eyebrow: 'Mehendi invitation', headline: 'Henna, marigolds <em>and a Hindi couplet</em>', screen: 'assets/img/inv_18.jpg', pw: 470 },
  title: 'Mehendi Invitation Card Idea with a Hindi Couplet and Marigolds', kw: ['mehendi invitation', 'mehndi invite card', 'Hindi wedding invitation', 'mehendi e-invite', 'marigold wedding invite'],
  desc: 'A mehendi invitation with marigolds, lanterns and a Hindi couplet above the date, time and venue. We design in Hindi, English and more, with the rituals, couplets and colours that belong to your family. Every word is yours. Frame from our demo invite (Vivaan & Kavya). Send us your mehendi date on WhatsApp.',
  alt: 'Phone showing a mehendi function card with henna photo, marigold border and a Hindi couplet, from a demo invitation.' });
add({ cat: 'D', layout: 'phoneHeadline', file: 'sangeet-function-card-directions.jpg', board: 'sangeet', path: '', hash: 'offerings',
  data: { theme: 'light', eyebrow: 'Sangeet invitation card', headline: 'Date, venue and <em>one-tap directions</em>', screen: 'assets/img/inv_24.jpg', pw: 470 },
  title: 'Sangeet Invitation Card with Date, Venue and One-Tap Directions', kw: ['sangeet invitation card', 'sangeet night invitation', 'wedding invite with map', 'digital sangeet invite', 'Indian wedding e-invite'],
  desc: 'A sangeet invitation card with the date, time, venue and a Get Directions button, so nobody calls to ask for the address. Venue maps and calendar reminders come inside every invite we make. Frame from our demo invite for Vivaan & Kavya. Tap through to see more, then send us your sangeet date on WhatsApp.',
  alt: 'Phone showing a sangeet function card with dancers, a Hindi couplet, date, venue and a Get Directions button, from a demo invitation.' });
add({ cat: 'D', layout: 'phoneHeadline', file: '3d-wedding-invitation-pop-up.jpg', board: 'paper', path: '', hash: 'offerings',
  data: { theme: 'light', eyebrow: '3D wedding invitation', headline: 'Feels like paper. <em>Opens like a link.</em>', screen: 'shots/tpl-paper.png', pw: 420 },
  title: '3D Wedding Invitation Idea: Feels Like Paper, Opens Like a Link', kw: ['3D wedding invitation', 'pop-up wedding card', 'digital paper invitation', 'eco-friendly wedding invitation', 'paperless wedding invitation'],
  desc: 'Love the feel of a paper card but want guests to get it on WhatsApp? Our 3D paper-craft style adds layered paper, wax seals and pop-up scenes to a digital invitation that opens from one link on any phone. Add it to any plan for ₹1,999. Shown with demo names (Vivaan & Kavya). Send us your wedding date on WhatsApp.',
  alt: 'Digital 3D paper-craft wedding invitation on a phone, with paper arch, marigold dots and wax seal, demo names Vivaan and Kavya.' });
add({ id: 'ia-001', cat: 'D', layout: 'phoneHeadline', file: 'whatsapp-wedding-invitation-one-link.jpg', board: 'wa', path: '', hash: 'offerings',
  data: { eyebrow: 'WhatsApp wedding invitation', headline: 'No app. No login. <em>Just one link.</em>', sub: 'Every invite arrives as a WhatsApp link plus an MP4 video.', screen: 'shots/tpl-wa.png', pw: 440 },
  title: 'WhatsApp Wedding Invitation: No App, No Login, Just One Link', kw: ['WhatsApp wedding invitation', 'wedding invite link', 'WhatsApp invitation video', 'e-invite for wedding India', 'shaadi invitation WhatsApp'],
  desc: 'A WhatsApp wedding invitation your guests open straight from the chat: one link that works on any phone, with no app and no login, plus an MP4 video you can forward to family groups. You can also share the same link by email or SMS. Plans from ₹3,999. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing a WhatsApp chat where a wedding invitation link for demo couple Vivaan and Kavya has been shared and opened.' });

// ---------------- E: educational (15) ----------------
add({ id: 'ia-003', cat: 'E', layout: 'checklist', file: '7-things-your-wedding-invite-link-should-have.jpg', board: 'plan', path: '', hash: 'pricing',
  data: { eyebrow: 'Wedding e-invite checklist', headline: '7 things your invite link <em>should have</em>', items: ['Opens on any phone', 'No app, no login', 'WhatsApp link + MP4 video', 'Countdown to your big day', 'Venue maps and calendar reminders', 'Scratch-to-reveal moments', 'Live updates on the same link'], cta: 'Plans from ₹3,999' },
  title: 'Wedding E-Invite Checklist: 7 Things Your Invite Link Should Have', kw: ['wedding e-invite checklist', 'digital wedding invitation', 'e-invite for wedding India', 'wedding invite link', 'Indian wedding planning checklist', 'WhatsApp wedding invitation'],
  desc: 'Before you choose a digital wedding invitation, check it has these: it opens on any phone, needs no app or login, comes as a WhatsApp link plus MP4, counts down to your day, has venue maps and calendar reminders, adds a scratch-to-reveal moment and updates live on the same link. Ours include all seven, from ₹3,999. Send us your wedding date on WhatsApp.',
  alt: 'Checklist pin titled 7 things your invite link should have, listing seven features on an ivory background.' });
add({ cat: 'E', layout: 'checklist', file: 'what-to-include-in-indian-wedding-invitation.jpg', board: 'plan', path: '', hash: 'faq',
  data: { theme: 'dark', eyebrow: 'Wedding invitation wording', headline: 'What to put <em>in your invite</em>', items: ['Both families’ names', 'Every function, date and time', 'Venue with a map pin', 'Dress code for each function', 'An RSVP-by date', 'A number to call'], cta: 'We write it with you' },
  title: 'What to Include in an Indian Wedding Invitation: 6 Must-Haves', kw: ['what to include in wedding invitation', 'Indian wedding invitation wording', 'wedding invite details', 'wedding planning checklist India', 'wedding card content'],
  desc: 'An Indian wedding invitation has a lot to carry: both families, every function with its date and time, venues with maps, a dress code for each event, an RSVP-by date and a contact number. In a digital invite all of it sits behind one link, and timings can be updated later without reprinting. Send us your details on WhatsApp and we will design it.',
  alt: 'Maroon checklist pin titled What to put in your invite, listing families, functions, venue map, dress code, RSVP date and contact.' });
add({ cat: 'E', layout: 'checklist', file: 'whatsapp-wedding-invite-etiquette-tips.jpg', board: 'wa', path: '', hash: 'faq',
  data: { eyebrow: 'WhatsApp invite etiquette', headline: '5 rules for sending <em>invites on WhatsApp</em>', items: ['Send it personally, not just to groups', 'Add a line in your own words', 'Send the link and the MP4 together', 'Call elders before you send', 'Post changes on the same link'], cta: 'Plans from ₹3,999' },
  title: 'WhatsApp Wedding Invite Etiquette: 5 Rules for Sending Invites', kw: ['WhatsApp invite etiquette', 'how to invite guests on WhatsApp', 'WhatsApp invite message for wedding', 'WhatsApp wedding invitation', 'wedding invite etiquette India'],
  desc: 'Inviting on WhatsApp is normal now, but a few manners still matter: send it personally rather than only to a group, add a line in your own words, share the link and MP4 together, call elders first and post any change on the same link instead of a new forward. Our invites come as a WhatsApp link plus MP4. Send us your wedding date on WhatsApp.',
  alt: 'Ivory checklist pin listing five etiquette rules for sending wedding invitations on WhatsApp.' });
add({ cat: 'E', layout: 'checklist', file: 'wedding-itinerary-for-guests-what-to-include.jpg', board: 'rsvp', path: '', hash: 'pricing',
  data: { eyebrow: 'Wedding itinerary for guests', headline: 'What a guest itinerary <em>should cover</em>', items: ['Every function, in order', 'Times and venues', 'Maps for each venue', 'Dress code per function', 'Travel and where to stay', 'Weather and what to pack'], cta: 'Included in Celebration' },
  title: 'Wedding Itinerary for Guests: What to Include for a Multi-Day Indian Wedding', kw: ['wedding itinerary for guests', 'wedding itinerary template', 'multi-day wedding itinerary', 'wedding guest information', 'destination wedding India'],
  desc: 'For a multi-day Indian wedding, guests need one clear timeline: every function in order, times and venues, a map for each, the dress code, travel and stay details and even the weather. Our digital itineraries put all of it in one link with maps and reminders, included in the Celebration plan (₹11,999). Send us your wedding date on WhatsApp.',
  alt: 'Checklist pin listing what a wedding itinerary for guests should cover, from functions and venues to travel and weather.' });
add({ cat: 'E', layout: 'checklist', file: 'wedding-rsvp-questions-to-ask-guests.jpg', board: 'rsvp', path: 'sample/', hash: 'rsvp',
  data: { theme: 'dark', eyebrow: 'Wedding RSVP', headline: '5 questions your RSVP <em>should ask</em>', items: ['Attending or not?', 'How many guests?', 'Meal choice: veg, Jain, vegan', 'Which functions?', 'Arrival flight or train'], cta: 'See a live RSVP' },
  title: 'Wedding RSVP: 5 Questions to Ask Your Guests (Indian Wedding)', kw: ['wedding RSVP', 'online RSVP for wedding', 'RSVP questions', 'wedding guest list', 'Indian wedding guest management'],
  desc: 'A good wedding RSVP answers your headcount questions in one go: is the guest attending, how many are coming, veg, Jain or vegan, which functions they will join and how they are arriving. Try the RSVP on our sample wedding website for demo couple Vivaan & Kavya. Then send us your wedding date on WhatsApp.',
  alt: 'Maroon checklist pin listing five RSVP questions: attendance, guest count, meal choice, functions and arrival details.' });
add({ cat: 'E', layout: 'checklist', file: 'wedding-website-sections-checklist.jpg', board: 'site', path: 'sample/',
  data: { eyebrow: 'Wedding website ideas', headline: '7 sections every <em>wedding website needs</em>', items: ['The couple', 'Your story', 'Every celebration', 'Venues and travel', 'A live family album', 'A PIN-locked private gallery', 'RSVP'], cta: 'See the sample site' },
  title: 'Wedding Website Ideas: 7 Sections Every Indian Wedding Website Needs', kw: ['wedding website ideas', 'wedding website India', 'wedding website with RSVP', 'Indian wedding website', 'wedding photo album online'],
  desc: 'Planning a wedding website? These are the sections guests actually use: the couple, your story, every celebration, venues and travel, a live family album, a PIN-locked gallery for close family, and RSVP. Our sample site for demo couple Vivaan & Kavya has all seven. The Shahi Website plan is ₹34,999 with domain and 1 year of hosting. WhatsApp us.',
  alt: 'Ivory checklist pin listing seven wedding website sections, from the couple and story to album, private gallery and RSVP.' });
add({ cat: 'E', layout: 'checklist', file: 'indian-wedding-dress-code-every-function.jpg', board: 'hm', path: 'sample/', hash: 'celebrations',
  data: { eyebrow: 'Dress code for guests', headline: 'A dress code <em>for every function</em>', items: ['Haldi: yellow, white, nothing precious', 'Mehendi: greens, florals, flats', 'Sangeet: Indo-western, add sparkle', 'Pheras: lehengas, sarees, sherwanis, safas'], cta: 'Put it in your invite' },
  title: 'Indian Wedding Dress Code Ideas for Haldi, Mehendi, Sangeet and Pheras', kw: ['haldi dress code', 'mehendi outfit ideas guests', 'sangeet dress code', 'Indian wedding dress code', 'wedding guest outfit India'],
  desc: 'Guests always ask what to wear. Put a dress code on each function card: yellow or white for haldi, greens and florals for mehendi, Indo-western sparkle for sangeet and traditional lehengas, sarees, sherwanis and safas for the pheras. These are the dress codes on our sample website for demo couple Vivaan & Kavya. Send us your functions on WhatsApp.',
  alt: 'Checklist pin giving a dress code for haldi, mehendi, sangeet and pheras.' });
add({ cat: 'E', layout: 'checklist', file: 'save-the-date-to-thank-you-invite-journey.jpg', board: 'std', path: '', hash: 'save-the-date',
  data: { theme: 'dark', eyebrow: 'Save the date to RSVP', headline: 'The invite journey, <em>in 6 steps</em>', items: ['Save-the-date video, months ahead', 'The invitation link + MP4', 'RSVPs come in live', 'Itinerary, maps and dress code', 'Changes updated on the same link', 'The family album, after'], cta: 'Start with a save the date' },
  title: 'Save the Date to Family Album: The Indian Wedding Invite Journey in 6 Steps', kw: ['save the date ideas India', 'when to send save the date', 'wedding invitation timeline', 'save the date video Indian', 'wedding planning checklist India'],
  desc: 'A wedding invite is not one message, it is a journey: a save-the-date video months before, then the invitation link and MP4, live RSVPs, an itinerary with maps and dress code, updates on the same link and finally the family album. Save-the-date videos are included in Celebration or ₹1,999 as an add-on. Send us your wedding date on WhatsApp.',
  alt: 'Maroon checklist pin showing six steps from save-the-date video to invitation, RSVP, itinerary, updates and family album.' });
add({ id: 'ia-002', cat: 'E', layout: 'beforeAfter', file: 'printed-card-vs-one-wedding-invite-link.jpg', board: 'wa', path: '', hash: 'offerings',
  data: { eyebrow: 'Digital wedding card', headline: 'One card per function, <em>or one link?</em>', leftTitle: 'Printed cards', left: ['Printing and courier', 'Reprint for a new time', 'No RSVP tracking'], rightTitle: 'One link', right: ['Every function inside', 'Updates on the same link', 'Live RSVP list'], screen: 'shots/tpl-itin.png' },
  title: 'Digital Wedding Card vs Printed Card: One Card per Function, or One Link?', kw: ['digital vs printed wedding card', 'digital wedding card', 'paperless wedding invitation', 'eco-friendly wedding invitation', 'wedding invite link'],
  desc: 'Printed cards mean printing, couriers and a reprint every time a timing moves, with no way to track who is coming. A digital wedding card puts every function in one link, updates on that same link and collects RSVPs into a live list. We make the digital kind, delivered as a WhatsApp link plus MP4. Send us your wedding date on WhatsApp.',
  alt: 'Comparison pin: a printed wedding card in an envelope versus a phone with a wedding itinerary link, with pros and cons listed below each.' });
add({ cat: 'E', layout: 'beforeAfter', file: 'wedding-invite-group-chat-vs-one-link.jpg', board: 'wa', path: '', hash: 'faq',
  data: { eyebrow: 'WhatsApp wedding invitation', headline: 'Ten forwards, <em>or one link?</em>', leftTitle: 'Group-chat chaos', left: ['A forward per function', 'Venue pins lost in chat', 'Headcount by phone calls'], rightTitle: 'One link', right: ['All functions together', 'Maps inside the invite', 'Replies in one list'], screen: 'shots/tpl-wa.png' },
  title: 'WhatsApp Wedding Invitation Tip: Ten Forwards, or One Link?', kw: ['WhatsApp wedding invitation', 'wedding invite link', 'wedding guest management tips', 'how to send wedding invitations', 'family WhatsApp group wedding'],
  desc: 'Sending a separate forward for every function means venue pins get lost in the chat and the headcount ends up on phone calls. One invite link keeps every function together, puts the maps inside and gathers every reply into one list. Your guests open it from WhatsApp with no app and no login. Send us your wedding date on WhatsApp.',
  alt: 'Comparison pin: a stack of WhatsApp forwards versus one invitation link on a phone.' });
add({ cat: 'E', layout: 'beforeAfter', file: 'wedding-guest-list-paper-vs-live-rsvp.jpg', board: 'rsvp', path: '', hash: 'pricing',
  data: { eyebrow: 'Wedding guest list', headline: 'Notebook headcount, <em>or live RSVP?</em>', leftTitle: 'On paper', left: ['Call every family', 'Meal choices guessed', 'Numbers change daily'], rightTitle: 'Live RSVP', right: ['Guests reply in a tap', 'Meal choice recorded', 'Headcount per function'], screen: 'shots/tpl-rsvp.png' },
  title: 'Wedding Guest List: Notebook Headcount vs Live RSVP', kw: ['wedding guest list', 'wedding RSVP', 'online RSVP for wedding', 'wedding headcount', 'guest management India'],
  desc: 'Counting guests in a notebook means calling every family and guessing meal choices. With live RSVP, guests reply in a tap with attendance, number of guests and meal choice, and every answer lands in one list with the headcount for each function. Live RSVP comes with the Celebration plan (₹11,999). Send us your wedding date on WhatsApp.',
  alt: 'Comparison pin: a paper guest list versus a phone showing a live RSVP list with attending, pending and declined counts (demo guests).' });
add({ cat: 'E', layout: 'checklist', file: 'indian-wedding-invitation-wording-structure.jpg', board: 'plan', path: '', hash: 'faq',
  data: { eyebrow: 'Wedding invitation wording', headline: 'How Indian invite wording <em>flows</em>', items: ['A blessing to open', 'The hosts: both families', 'The couple’s names', 'The functions, in order', 'Date, day, time and venue', 'Kindly reply by…'], cta: 'Every word is yours' },
  title: 'Indian Wedding Invitation Wording: How the Lines Flow, Top to Bottom', kw: ['wedding invitation wording', 'Indian wedding invitation wording', 'wedding invitation wording Hindi', 'vivah patrika wording', 'shubh vivah invitation'],
  desc: 'Most Indian wedding invitations follow the same flow: a blessing to open, the hosting families, the couple’s names, the functions in order, then date, day, time and venue, and a reply-by date. We write in Hindi, English and more, with the couplets and rituals that belong to your family, and every word is yours. Send us your details on WhatsApp.',
  alt: 'Ivory checklist pin showing the order of lines in an Indian wedding invitation, from blessing to reply-by date.' });
add({ cat: 'E', layout: 'checklist', file: 'wedding-invite-final-check-before-sending.jpg', board: 'plan', path: '', hash: 'faq',
  data: { theme: 'dark', eyebrow: 'Before you hit send', headline: 'Check these <em>before you share</em>', items: ['Every name, spelled right', 'Every date and day', 'Every time, AM or PM', 'Every address and map pin', 'The RSVP-by date', 'Phone numbers to call'], cta: 'We check it with you' },
  title: 'Wedding Invitation Final Check: 6 Things to Proofread Before You Share', kw: ['wedding invitation proofreading', 'wedding invite checklist', 'Indian wedding planning checklist', 'wedding card mistakes', 'e-invite for wedding'],
  desc: 'Before the invite goes to the whole family, check every name, date and day, every time (AM or PM), every address and map pin, the RSVP-by date and the numbers to call. With a digital invite, a change of venue or time can still be updated on the same link, so nothing needs reprinting or resending. Send us your wedding date on WhatsApp.',
  alt: 'Maroon checklist pin listing six details to proofread before sharing a wedding invitation.' });
add({ cat: 'E', layout: 'phoneHeadline', file: 'change-wedding-venue-without-reprinting.jpg', board: 'wa', path: '', hash: 'faq',
  data: { theme: 'light', eyebrow: 'Digital wedding invitation', headline: 'Venue changed? <em>No reprint needed.</em>', sub: 'Updates go live on the same link.', screen: 'shots/tpl-itin.png', pw: 440 },
  title: 'Digital Wedding Invitation Tip: Venue Changed? No Reprint Needed', kw: ['digital wedding invitation', 'update wedding invitation', 'wedding venue change', 'online wedding invitation', 'WhatsApp wedding invitation'],
  desc: 'Plans change: a venue moves or a function starts later. With a digital wedding invitation the change is updated on the same link your guests already have, so nothing needs reprinting or resending. Every invite we make includes live updates, a venue map and calendar reminders. Itinerary shown is from our demo wedding. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing a wedding itinerary for haldi, mehendi, sangeet and pheras, with the headline Venue changed? No reprint needed.' });
add({ cat: 'E', layout: 'checklist', file: 'nri-wedding-website-guest-travel-info.jpg', board: 'site', path: 'sample/', hash: 'venues',
  data: { eyebrow: 'NRI wedding website', headline: 'Guests flying in? <em>Put this online.</em>', items: ['Nearest airport and distance', 'Train station and timing', 'Where to stay, room block', 'Weather and what to pack', 'Map of every venue', 'Flight details in the RSVP'], cta: 'See the sample site' },
  title: 'NRI Wedding Website: Travel Info to Put Online for Guests Flying In', kw: ['NRI wedding website', 'destination wedding India guests', 'wedding travel info for guests', 'wedding website India', 'Indian wedding abroad guests'],
  desc: 'When guests fly in from abroad or across India, your wedding website should answer travel questions before they ask: nearest airport, train station, where to stay, weather, a map of every venue and a place to share flight details in the RSVP. See how it works on our sample site for demo couple Vivaan & Kavya. Then WhatsApp us your wedding date.',
  alt: 'Ivory checklist pin listing travel details for wedding guests: airport, train, stay, weather, venue map and flight details.' });

// ---------------- P: product / plan (12) ----------------
add({ id: 'ia-004', cat: 'P', layout: 'plans', file: 'digital-wedding-invitation-plans-price-india.jpg', board: 'plan', path: '', hash: 'pricing',
  data: { eyebrow: 'Wedding e-invite price · India', headline: 'Three ways <em>to invite.</em>', plans: [
    { name: 'Invite', price: '₹3,999', line: 'Animated invite, main function, delivered in 48 hours' },
    { name: 'Celebration', price: '₹11,999', line: 'All functions, live RSVP, itinerary, save-the-date video', pop: true },
    { name: 'Shahi Website', price: '₹34,999', line: 'Full wedding website, own domain + 1 year hosting' }],
    note: 'One payment per wedding. Pay only once we offer you a slot.', cta: 'Send us your wedding date' },
  title: 'Wedding E-Invite Price in India: Invite ₹3,999, Celebration ₹11,999, Website ₹34,999', kw: ['e-invite price India', 'wedding invitation video price', 'digital wedding invitation price', 'wedding website cost India', 'wedding invitation plans'],
  desc: 'Three ways to invite. Invite (₹3,999): an animated invite for the main function, delivered in 48 hours. Celebration (₹11,999): every function, live RSVP, itinerary and a save-the-date video. Shahi Website (₹34,999): a full wedding website with your own domain and 1 year of hosting. One payment per wedding, paid only once we offer you a slot. WhatsApp us your date.',
  alt: 'Price pin listing three plans: Invite 3,999 rupees, Celebration 11,999 rupees (most chosen) and Shahi Website 34,999 rupees.' });
add({ cat: 'P', layout: 'checklist', file: 'wedding-invitation-video-3999-invite-plan.jpg', board: 'plan', path: '', hash: 'pricing',
  data: { theme: 'dark', eyebrow: 'Invite plan · ₹3,999', headline: 'A beautiful invite, <em>sent today</em>', items: ['A design from our library', 'WhatsApp link + MP4 video', 'Main wedding function', 'Venue map', '1 language, 1 round of changes', 'Delivered in 48 hours'], cta: 'Choose Invite' },
  title: 'Wedding Invitation Video for ₹3,999: What the Invite Plan Includes', kw: ['wedding invitation video price', 'affordable wedding invitation video', 'e-invite for wedding India', 'wedding invite in 48 hours', 'cheap wedding e-card India'],
  desc: 'The Invite plan is ₹3,999: choose a design from our library and we add your details, delivered as a WhatsApp link plus MP4 video for the main wedding function, with a venue map, one language and one round of changes, ready in 48 hours. Need it faster? 24-hour express delivery is ₹1,499, subject to availability. Send us your wedding date on WhatsApp.',
  alt: 'Maroon checklist pin listing what the 3,999 rupee Invite plan includes.' });
add({ cat: 'P', layout: 'checklist', file: 'celebration-plan-every-function-rsvp-11999.jpg', board: 'rsvp', path: '', hash: 'pricing',
  data: { theme: 'dark', eyebrow: 'Celebration · ₹11,999 · most chosen', headline: 'Invite + <em>every guest sorted</em>', items: ['Your colours, motifs, traditions', 'Link + MP4 + save-the-date video', 'Haldi to reception, all functions', 'Live RSVP + guest list', 'Itinerary, maps, dress code', 'Versions for both families'], cta: 'Choose Celebration' },
  title: 'Celebration Plan ₹11,999: Every Function, Live RSVP and a Save-the-Date Video', kw: ['wedding invitation with RSVP', 'all functions wedding invite', 'wedding RSVP India', 'save the date video', 'wedding itinerary for guests'],
  desc: 'Our most chosen plan, Celebration (₹11,999), is customised to your colours, motifs and traditions: WhatsApp link, MP4 and a save-the-date video, every function from haldi to reception, live RSVP and guest list, itinerary with maps and dress code, versions for both families, two languages and two rounds of changes. Delivered in 5–7 days. WhatsApp us your date.',
  alt: 'Maroon checklist pin listing what the 11,999 rupee Celebration plan includes.' });
add({ cat: 'P', layout: 'checklist', file: 'shahi-wedding-website-34999-own-domain.jpg', board: 'site', path: 'sample/',
  data: { theme: 'dark', eyebrow: 'Shahi Website · ₹34,999', headline: 'Where your memories <em>live on</em>', items: ['Everything in Celebration', 'A fully bespoke concept', 'Own domain + 1 year hosting', 'Guest dashboard + RSVP reminders', 'Live family album + private photos', 'A dedicated designer'], cta: 'See the sample site' },
  title: 'Wedding Website with Your Own Domain: Shahi Website Plan, ₹34,999', kw: ['wedding website India', 'wedding website with own domain', 'wedding website cost India', 'luxury wedding website', 'family wedding album online'],
  desc: 'The Shahi Website (₹34,999) is a fully bespoke wedding website on your own domain, with hosting included for 1 year and renewable. It has everything in Celebration plus a guest dashboard, RSVP reminders sent for you, a live family album with PIN-protected private photos, unlimited languages and a dedicated designer. See the sample, then WhatsApp us your date.',
  alt: 'Maroon checklist pin listing what the 34,999 rupee Shahi Website plan includes.' });
add({ cat: 'P', layout: 'plans', file: 'wedding-invite-add-ons-save-the-date-3d-express.jpg', board: 'paper', path: '', hash: 'pricing',
  data: { eyebrow: 'Add to any plan', headline: 'Make it even <em>more yours.</em>', plans: [
    { name: 'Save the date', price: '+₹1,999', line: 'Golden Haldi, Mehendi Reveal, The Ring or Sangeet Night' },
    { name: '3D paper-craft', price: '+₹1,999', line: 'Layered paper, wax seals and pop-up scenes', pop: true },
    { name: '24-hour express', price: '+₹1,499', line: 'Ready the next day, subject to availability' }],
    note: 'Save-the-date video is included in Celebration and above.', cta: 'Add to my plan' },
  title: 'Wedding Invitation Add-Ons: Save-the-Date Video, 3D Paper-Craft, 24-Hour Express', kw: ['3D wedding card', 'save the date video price', 'express wedding invitation', 'wedding invite add-ons', 'paper-craft wedding invitation'],
  desc: 'Add to any plan: a save-the-date video in Golden Haldi, Mehendi Reveal, The Ring or Sangeet Night style (+₹1,999, included in Celebration and above), the 3D paper-craft upgrade with layered paper, wax seals and pop-up scenes (+₹1,999), or 24-hour express delivery (+₹1,499, subject to availability). Send us your wedding date on WhatsApp.',
  alt: 'Pin listing three add-ons: save-the-date video 1,999 rupees, 3D paper-craft 1,999 rupees and 24-hour express 1,499 rupees.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'wedding-invitation-video-in-48-hours.jpg', board: 'video', path: '', hash: 'pricing',
  data: { theme: 'dark', eyebrow: 'Wedding invitation video', headline: 'Your invite video, <em>in 48 hours</em>', sub: 'Invite plan, ₹3,999. Express 24 hours, +₹1,499.', screen: 'assets/img/design5.jpg', pw: 430 },
  title: 'Wedding Invitation Video in 48 Hours, from ₹3,999', kw: ['wedding invitation video', 'last minute wedding invitation', 'quick e-invite', 'wedding invitation video price', 'urgent wedding invite'],
  desc: 'Short on time? With the Invite plan (₹3,999) you choose a design from our library and we deliver your wedding invitation video in 48 hours, as a WhatsApp link plus MP4. Need it the next day? Add 24-hour express delivery for ₹1,499, subject to availability. Design shown is a sample with demo names. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing sample design 05, The Arched Window, with demo names Arjun and Ira, under the headline Your invite video, in 48 hours.' });
add({ cat: 'P', layout: 'checklist', file: 'how-to-get-a-wedding-invitation-video-3-steps.jpg', board: 'plan', path: '', hash: 'start',
  data: { eyebrow: 'How it works', headline: 'Your invite, <em>in 3 steps</em>', items: ['Choose a format', 'Share your details', 'We design, you approve'], cta: 'Start my invitation' },
  title: 'How to Get a Wedding Invitation Video Made: 3 Simple Steps', kw: ['how to make wedding invitation video', 'custom wedding invitation', 'wedding invitation designer India', 'e-invite maker', 'digital wedding invitation'],
  desc: 'Three steps, and real designers rather than an editor: choose a format you love, share your names, photographs, family and functions, and our team designs it for you to approve. You pay only once we have offered you a slot, and payment details come on WhatsApp from our official number. Tap through and send us your wedding date on WhatsApp.',
  alt: 'Ivory checklist pin showing three steps: choose a format, share your details, we design and you approve.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'bridefit-groomfit-clients-15-off-wedding-invite.jpg', board: 'plan', path: '', hash: 'pricing',
  data: { theme: 'light', eyebrow: 'BrideFit / GroomFit clients', headline: '15% off <em>any plan</em>', sub: 'Plus a free wedding wardrobe guide.', screen: 'assets/img/design1.jpg', pw: 440 },
  title: 'BrideFit and GroomFit Clients: 15% Off Any Wedding Invitation Plan', kw: ['BrideFit', 'GroomFit', 'wedding invitation offer', 'wedding e-invite discount', 'wedding wardrobe guide'],
  desc: 'Getting wedding-ready with BrideFit or GroomFit? You get 15% off any Invite Affair plan, plus a free wedding wardrobe guide. Choose Invite (₹3,999), Celebration (₹11,999) or Shahi Website (₹34,999), each as one payment per wedding. Design shown is a sample with demo names (Ajeet & Mahika). Send us your wedding date on WhatsApp.',
  alt: 'Phone showing sample design 01 with demo names, under the headline 15% off any plan for BrideFit and GroomFit clients.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'wedding-invitation-designers-not-an-editor.jpg', board: 'video', path: '', hash: 'offerings',
  data: { theme: 'light', eyebrow: 'Custom wedding invitation', headline: 'Real designers, <em>not an editor.</em>', screen: 'assets/img/inv_35.jpg', pw: 470 },
  title: 'Custom Wedding Invitation Video Made by Real Designers, Not an Editor', kw: ['custom wedding invitation', 'wedding invitation designer India', 'personalised wedding invite', 'wedding invitation video', 'bespoke e-invite'],
  desc: 'No templates to fight with: you choose a format and our team composes it with your details, your story and the level of personalisation of your plan. Every invite is personalised with your names, photographs, family and every function, ready to share in a single link. Frame from our demo invite for Vivaan & Kavya. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing the thank-you card of a demo wedding invitation, under the headline Real designers, not an editor.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'not-sure-which-wedding-invite-plan-whatsapp.jpg', board: 'wa', path: '', hash: 'pricing',
  data: { theme: 'light', eyebrow: 'Not sure which plan?', headline: 'Send your date. <em>We’ll suggest a plan.</em>', sub: 'On WhatsApp, in 10 minutes.', screen: 'shots/tpl-wa.png', pw: 420 },
  title: 'Not Sure Which Wedding Invitation Plan? Send Your Date on WhatsApp', kw: ['wedding invitation enquiry', 'WhatsApp wedding invitation', 'e-invite for wedding India', 'wedding invitation plans', 'digital wedding invitation'],
  desc: 'Not sure whether you need a simple invite, every function with RSVP or a full wedding website? Send us your wedding date on WhatsApp and we will suggest a plan in 10 minutes. A real person replies. Plans are Invite ₹3,999, Celebration ₹11,999 and Shahi Website ₹34,999, each one payment per wedding. Message us on WhatsApp now.',
  alt: 'Phone showing a WhatsApp chat with a shared wedding invitation, under the headline Send your date, we will suggest a plan.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'hindi-english-wedding-invitation-your-traditions.jpg', board: 'plan', path: '', hash: 'faq',
  data: { theme: 'dark', eyebrow: 'Hindi & English wedding invites', headline: 'Your couplets. <em>Your traditions.</em>', sub: 'Hindi, English and more.', screen: 'assets/img/inv_12.jpg', pw: 440 },
  title: 'Hindi and English Wedding Invitation: Your Couplets, Your Traditions', kw: ['Hindi wedding invitation', 'wedding card in Hindi', 'vivah nimantran', 'bilingual wedding invitation', 'Hindu wedding invitation'],
  desc: 'We design in Hindi, English and more, with the rituals, couplets, colours and functions that belong to your family. Every word is yours. Celebration includes two languages and the Shahi Website unlimited languages, with versions for both families. Card shown is from our demo invite for Vivaan & Kavya. Send us your wedding date on WhatsApp.',
  alt: 'Phone showing a haldi card with a Hindi couplet, under the headline Your couplets, your traditions.' });
add({ cat: 'P', layout: 'phoneHeadline', file: 'big-family-wedding-concierge-rsvp-help.jpg', board: 'rsvp', path: '', hash: 'pricing',
  data: { theme: 'light', eyebrow: 'Big family wedding?', headline: 'We handle RSVPs <em>and guest queries</em>', sub: 'Ask about Concierge.', screen: 'shots/tpl-rsvp.png', pw: 440 },
  title: 'Big Family Wedding? Concierge Handles RSVPs, Guest Queries and Travel Info', kw: ['wedding guest management', 'wedding RSVP service India', 'big fat Indian wedding', 'wedding concierge', 'guest travel info'],
  desc: 'Big family, lots of moving parts? Ask about Concierge: we handle RSVPs, guest queries and travel information for you, so you are not answering the same question a hundred times. It sits on top of your invite and live RSVP list. The guest list shown uses demo names. Tap through and ask about Concierge on WhatsApp.',
  alt: 'Phone showing a live RSVP list with attending, pending and declined counts using demo guest names.' });

// ---------------- S: save-the-date and website (9) ----------------
const std = [
  ['ia-006', 'save-the-date-video-golden-haldi.jpg', 'w_haldi', '4 · 2 · 27', 'Golden Haldi', 'Warm, sunlit and playful', 'std', 'Announce the date <em>with a short film</em>'],
  [null, 'save-the-date-video-mehendi-reveal.jpg', 'w_mehendi', '5 · 2 · 27', 'Mehendi Reveal', 'Hands, henna and a date', 'hm', 'Your date, <em>written in henna</em>'],
  [null, 'save-the-date-video-the-ring.jpg', 'w_rings', '6 · 2 · 27', 'The Ring', 'Quiet, elegant, unmistakable', 'std', 'Quiet, elegant, <em>unmistakable</em>'],
  [null, 'save-the-date-video-sangeet-night.jpg', 'w_sangeet', '6 · 2 · 27', 'Sangeet Night', 'Music, lights and dancing', 'sangeet', 'Music, lights <em>and a date</em>'],
];
const stdKw = {
  'Golden Haldi': ['save the date video Indian', 'haldi save the date', 'save the date ideas India', 'save the date reel', 'save the date for WhatsApp'],
  'Mehendi Reveal': ['mehendi save the date', 'save the date video Indian', 'henna save the date', 'mehndi invitation video', 'save the date ideas India'],
  'The Ring': ['ring save the date', 'save the date video', 'engagement save the date', 'save the date Indian wedding', 'elegant save the date'],
  'Sangeet Night': ['sangeet save the date', 'sangeet invitation video', 'save the date video Indian', 'dance night save the date', 'sangeet night invitation'],
};
std.forEach(([id, file, img, date, theme, line, b, headline]) => add({ id, cat: 'S', layout: 'saveTheDate', file, board: b, path: '', hash: 'save-the-date',
  data: { eyebrow: 'Save the date video · Indian wedding', headline, screen: `assets/img/${img}.jpg`, date, theme, themeLine: line },
  title: `${theme} Save the Date Video for Indian Weddings: ${line}`, kw: stdKw[theme],
  desc: `${theme} is one of our four save-the-date video themes: ${line.toLowerCase()}. It is a short film that announces your date months before the invitation, sent on WhatsApp as a link plus MP4. Included in the Celebration plan or ₹1,999 as an add-on. Shown with our demo couple, Vivaan & Kavya. Send us your wedding date on WhatsApp.`,
  alt: `${theme} save-the-date video still with the date ${date.replace(/ · /g, '.')} and demo names Vivaan and Kavya over a ${img.slice(2)} scene.` }));

const site = [
  ['site-top', 'wedding-website-india-own-domain.jpg', 'Wedding website India', 'Your wedding, <em>on your own .com</em>', '', 'Wedding Website India: Your Wedding on Your Own .com Domain', ['wedding website India', 'wedding website with own domain', 'Indian wedding website', 'destination wedding website', 'wedding countdown'],
    'A wedding website on your own .com: a short film and location photos up top, a live countdown, the couple, your story, every celebration, venues, a family album and RSVP. Domain and hosting are included for 1 year in the Shahi Website plan (₹34,999), renewable yearly. Explore the sample for demo couple Vivaan & Kavya, then WhatsApp us your date.',
    'Phone showing the hero of a sample wedding website: Vivaan and Kavya, 6 February 2027, Udaipur, with a countdown and RSVP button (demo couple).'],
  ['site-album', 'online-family-wedding-album.jpg', 'Family wedding album online', 'A family album <em>that stays online</em>', 'album', 'Family Wedding Album Online: Every Relative’s Photos in One Place', ['wedding photo album online', 'family wedding album', 'shared wedding album', 'wedding website India', 'wedding memories online'],
    'Every relative clicks something. With our wedding websites your family sends us their photos and videos on WhatsApp or a Drive link, we sort them by function and publish them live while the celebrations are still going on, on your own web address. Included for 1 year, then renew yearly. See the sample album (demo couple). WhatsApp us.',
    'Phone showing a masonry family photo album of haldi, mehendi, sangeet and wedding photos on a sample wedding website.'],
  ['site-locker', 'private-wedding-photo-gallery-pin.jpg', 'Private wedding photos', 'Some photos are only <em>for close family</em>', 'locker', 'Private Wedding Photo Gallery with a Family PIN', ['private wedding photo gallery', 'password protected wedding album', 'wedding website ideas', 'family wedding album', 'wedding website India'],
    'Some photos are only for close family. On our wedding websites the personal photos sit in a separate locker, away from the public album. You get a 4-digit PIN to share only with your closest people, and without it nobody sees a thing. Try it on the sample site (the sample PIN is shown there). Then send us your wedding date on WhatsApp.',
    'Phone showing a PIN keypad for a private family-only photo gallery on a sample wedding website.'],
  ['site-rsvp', 'wedding-website-rsvp-form.jpg', 'Wedding website RSVP', 'Guests reply <em>right on your site</em>', 'rsvp', 'Wedding Website RSVP Form: Guests Reply Right on Your Site', ['wedding website with RSVP', 'online RSVP for wedding', 'wedding RSVP form', 'wedding guest list', 'Indian wedding website'],
    'Guests reply on your wedding website: attending or not, number of guests, meal choice (vegetarian, Jain, vegan), which celebrations they will join and their arrival flight or train. Every reply appears in your live guest list. Try the RSVP form on our sample site for demo couple Vivaan & Kavya. Then send us your wedding date on WhatsApp.',
    'Phone showing an RSVP form on a maroon sample wedding website with guests, meal choice and celebrations to select.'],
  ['site-venues', 'wedding-website-venues-maps-travel.jpg', 'Venues & travel page', 'Venues, maps and <em>how to get there</em>', 'venues', 'Wedding Website Venues Page: Maps, Travel and Where to Stay', ['wedding website ideas', 'destination wedding website', 'wedding venue map', 'wedding travel info for guests', 'Udaipur wedding'],
    'Every venue with a photo, what happens there and a Google Maps link, plus how to get there by air or train, where to stay and what the weather will be. That is the venues page on our sample wedding website for demo couple Vivaan & Kavya in Udaipur. Your own site gets the same for your venues. Send us your wedding date on WhatsApp.',
    'Phone showing the venues section of a sample wedding website with City Palace and Gangaur Ghat in Udaipur.'],
];
site.forEach(([shot, file, eyebrow, headline, hash, title, kw, desc, alt], i) => add({ cat: 'S', layout: 'phoneHeadline', file, board: 'site', path: 'sample/', hash,
  data: { theme: i % 2 ? 'light' : 'dark', eyebrow, headline, screen: `shots/${shot}.png`, pw: 440 }, title, kw, desc, alt }));

// ---------------- ids, links, schedule ----------------
let n = 7;
P.forEach(p => { if (!p.id) p.id = 'ia-' + String(n++).padStart(3, '0'); });
const B = 'https://www.groomfit.in/invite-affair/';
P.forEach(p => {
  const [boardName, slug] = BOARDS[p.board];
  p.boardName = boardName;
  p.link = `${B}${p.path}?utm_source=pinterest&utm_medium=pin&utm_campaign=${slug}&utm_content=${p.id}${p.hash ? '#' + p.hash : ''}`;
  p.mediaUrl = `https://raw.githubusercontent.com/udit2405/invite-affair/pinterest-launch/pinterest/media/pins/${p.file}`;
});

module.exports = { P, BOARDS };
