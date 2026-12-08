# Pinterest launch kit: The Invite Affair by GroomFit

| File | What it is |
|---|---|
| [profile.md](profile.md) | Name, username, bio, link, profile images, setup steps, the groomfit.in claim issue |
| [keywords.md](keywords.md) | Indian wedding search keywords by intent, including Hinglish and NRI terms |
| [boards.md](boards.md) | 10 boards: names, descriptions, cover pins, pin counts |
| [pins.md](pins.md) | All 60 pins with previews, copy, alt text, links and keywords |
| [pins.csv](pins.csv) | Pinterest bulk-create file, 60 rows (also split into `pins-part1-days01-15.csv` and `pins-part2-days16-30.csv`) |
| [calendar.md](calendar.md) | 30-day schedule, 14 Dec 2026 → 12 Jan 2027, 2 pins a day |
| [video-pins.md](video-pins.md) | 6 video pins (already cut) and their storyboards |
| [tracking.md](tracking.md) | What to measure weekly and what to do after 30 days |
| `tools/` | Renderer and generators. `node render.js all`, `node build-docs.js`, `node make-videos.js`, `node test-site.js` |

The images and videos live in the **website** repo, so they're publicly hosted:
`groomfit-website/invite-affair/assets/pinterest/{pins,profile,videos}/` → `https://www.groomfit.in/invite-affair/assets/pinterest/…`

Every sample shown uses demo names. There are no testimonials, client names or results anywhere in the kit.

---

## Your manual checklist

**Before anything else**
- [ ] Review and approve the site diff (branch `pinterest-launch` in `udit2405/website`), then merge and push it. **The pin images must be live on groomfit.in before you upload the CSV**, because Pinterest fetches every Media URL.
- [ ] Open one image URL in a browser to confirm it's live, e.g. https://www.groomfit.in/invite-affair/assets/pinterest/pins/whatsapp-wedding-invitation-one-link.jpg

**Account** (see [profile.md](profile.md))
- [ ] Create the Pinterest Business account on desktop. Ideally add it from the BrideFit account's menu (*Add account → Create a business account*) so the two are linked under one login.
- [ ] Username: try `theinviteaffair` first. If it's taken, tell me the one you got, so I can re-render the pin footers and update the Pinterest links in the site footers.
- [ ] Display name, bio, website link with UTM, profile picture and cover, all from profile.md.
- [ ] Business category: weddings or events, or "Other: Wedding invitations". Goal: drive traffic or get leads.
- [ ] **Claiming the website:** groomfit.in is already claimed, most likely by BrideFit. Leave it there for now (option A in profile.md). Don't paste a new verification tag into `/invite-affair/`, because Pinterest only verifies a domain's home page.
- [ ] Replace the placeholder Pinterest URL `https://www.pinterest.com/theinviteaffair/` in 3 footers if your username differs: `invite-affair/index.html`, `designs/index.html` and `sample/index.html`. Each is marked with a comment.

**Boards**
- [ ] Create boards 1–9 from [boards.md](boards.md) with their descriptions, using the exact names (the CSV matches on name).
- [ ] Create board 10, "Real Invites by The Invite Affair", as **secret** and leave it empty.

**Upload**
- [ ] If you're uploading after 14 Dec, ask me to shift the start date, or edit `START` in `tools/build-docs.js` and run it.
- [ ] *Settings → Import content → Upload .csv* (desktop only), then choose `pins-part1-days01-15.csv`. Check the confirmation email and the scheduled pins.
- [ ] If every row was created, upload `pins-part2-days16-30.csv`. If Pinterest rejects the later dates, upload it on day 14 instead.
- [ ] Set cover pins for each board (listed in boards.md) once the pins are live.

**BrideFit link**
- [ ] If you didn't create the account from BrideFit's menu: in BrideFit's account switcher choose *Add account → Add existing business account*, then sign in to The Invite Affair account.
- [ ] Optional: from BrideFit, save 3–5 Invite Affair pins to a BrideFit board, such as wedding planning, so BrideFit followers find the new account.

**WhatsApp**
- [ ] Create a **Pinterest** label in WhatsApp Business and tag every chat that starts "Hi, I found you on Pinterest".

**Later**
- [ ] Month 2: post the 6 video pins (see [video-pins.md](video-pins.md)) and add Pinterest's licensed music or leave them silent.
- [ ] Every Monday: fill in the weekly log in [tracking.md](tracking.md).

## Published so far (8 Dec 2026)

9 pins are live, one per public board: ia-001, 003, 005, 007, 010, 013, 024, 031, 033. They are removed from the three pin CSVs (51 left). Running `node tools/build-docs.js` again would put them back, so remove them again before uploading. `calendar.md` and `pins.md` still list all 60.

Posting progress 8 Dec: all 60 image cards published; the card CSVs are now empty, so do not upload them. Still to do by hand: 6 videos, profile picture, cover. Do not re-run tools/build-docs.js without care: it would put posted rows back into the CSVs.
