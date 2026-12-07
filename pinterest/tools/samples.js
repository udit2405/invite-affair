// The 6 sample pins (one per layout) + profile picture + cover, for approval.
module.exports = {
  pins: [
    { id: 'ia-001', layout: 'phoneHeadline', file: 'whatsapp-wedding-invitation-one-link.jpg', data: {
      eyebrow: 'WhatsApp wedding invitation', headline: 'No app. No login. <em>Just one link.</em>',
      sub: 'Every invite arrives as a WhatsApp link plus an MP4 video.', screen: 'shots/tpl-wa.png', pw: 440 } },
    { id: 'ia-002', layout: 'beforeAfter', file: 'printed-card-vs-one-wedding-invite-link.jpg', data: {
      eyebrow: 'Digital wedding card', headline: 'One card per function, <em>or one link?</em>',
      leftTitle: 'Printed cards', left: ['Printing and courier', 'Reprint for a new time', 'No RSVP tracking'],
      rightTitle: 'One link', right: ['Every function inside', 'Updates on the same link', 'Live RSVP list'],
      screen: 'shots/tpl-itin.png' } },
    { id: 'ia-003', layout: 'checklist', file: '7-things-your-wedding-invite-link-should-have.jpg', data: {
      eyebrow: 'Wedding e-invite checklist', headline: '7 things your invite link <em>should have</em>',
      items: ['Opens on any phone', 'No app, no login', 'WhatsApp link + MP4 video', 'Countdown to your big day', 'Venue maps and calendar reminders', 'Scratch-to-reveal moments', 'Live updates on the same link'],
      cta: 'Plans from ₹3,999' } },
    { id: 'ia-004', layout: 'plans', file: 'digital-wedding-invitation-plans-price-india.jpg', data: {
      eyebrow: 'Wedding e-invite price · India', headline: 'Three ways <em>to invite.</em>',
      plans: [
        { name: 'Invite', price: '₹3,999', line: 'Animated invite, main function, delivered in 48 hours' },
        { name: 'Celebration', price: '₹11,999', line: 'All functions, live RSVP, itinerary, save-the-date video', pop: true },
        { name: 'Shahi Website', price: '₹34,999', line: 'Full wedding website, own domain + 1 year hosting' }],
      note: 'One payment per wedding. Pay only once we offer you a slot.', cta: 'Send us your wedding date' } },
    { id: 'ia-005', layout: 'design', file: 'haldi-invitation-video-design-07.jpg', data: {
      eyebrow: 'Haldi invitation video', headline: 'The Haldi <em>Invite</em>',
      screen: 'assets/img/design7.jpg', caption: 'Your haldi film in a turmeric card' } },
    { id: 'ia-006', layout: 'saveTheDate', file: 'save-the-date-video-golden-haldi.jpg', data: {
      eyebrow: 'Save the date video · Indian wedding', headline: 'Announce the date <em>with a short film</em>',
      screen: 'assets/img/w_haldi.jpg', date: '4 · 2 · 27', theme: 'Golden Haldi', themeLine: 'Warm, sunlit and playful' } },
  ],
  cover: { screens: ['assets/img/design9.jpg', 'shots/tpl-site.png', 'assets/img/design7.jpg'] },
};
