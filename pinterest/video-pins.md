# Video pins: The Invite Affair

Six vertical video pins, cut with ffmpeg from the site's own MP4s.

| Spec | Value |
|---|---|
| Size | 720×1280 (9:16) |
| Frame rate and codec | 30 fps, H.264, faststart |
| Length | 14.5–16.5 s |
| File size | 1.5–2.8 MB |

- **Location:** `groomfit-website/invite-affair/assets/pinterest/videos/`
- **Public URL after push:** `https://www.groomfit.in/invite-affair/assets/pinterest/videos/<file>.mp4`
- **Cover frames:** each video has a `-cover.jpg` taken at 1 second, which you can use as the thumbnail.
- **To rebuild:** `node pinterest/tools/make-videos.js`

**Audio has been removed on purpose.** The site doesn't say who holds the rights to the music in the sample films. When you upload, add a track from Pinterest's own licensed music library or post them silent. Most Pinterest video is watched muted anyway.

They aren't in `pins.csv`, because you said "for later". When you're ready, upload them in the Pinterest app one at a time, or add rows to a CSV where Media URL is the `.mp4` URL and the Thumbnail column is the `-cover.jpg` URL or `00:01`.

Every frame is a sample design with its "SAMPLE" watermark and demo names.

---

### iv-01 · Haldi invitation video (`haldi-invitation-video.mp4`)
- **Source:** Design 07, The Haldi Invite, seconds 0–12. Demo couple Aarush & Priya.
- **0–3.5 s:** the film opens in the turmeric card. Overlay: *Haldi invitation video / Your haldi, in a turmeric card / Sample · demo names*.
- **3.5–12 s:** the haldi film plays inside the card, with invitation lines below.
- **12–14.5 s:** end card: *Send us your wedding date · WhatsApp link + MP4 video. Plans from ₹3,999 · Message us on WhatsApp*.
- **Board:** Haldi & Mehendi Invites.
- **Title:** Haldi Invitation Video for WhatsApp: Your Haldi in a Turmeric Card
- **Link:** `…/invite-affair/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=haldi-mehendi&utm_content=iv-01`

### iv-02 · Sangeet invitation video (`sangeet-invitation-video.mp4`)
- **Source:** Design 08, The Sangeet Night, seconds 0–12. Demo couple Sourabh & Manisha.
- **0–3.5 s:** overlay *Your sangeet, in deep plum*.
- **3.5–12 s:** the sangeet film plays in the plum card.
- **End card:** as above.
- **Board:** Sangeet Night Invitations.
- **Title:** Sangeet Night Invitation Video in Deep Plum and Gold
- **Link:** `…/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=sangeet&utm_content=iv-02`

### iv-03 · Shaadi invitation video (`shaadi-invitation-video.mp4`)
- **Source:** Design 09, The Shaadi Invite, seconds 0–12. Demo couple Aryan & Shanaya.
- **0–3.5 s:** overlay *A royal maroon wedding invite*.
- **3.5–12 s:** the wedding film in the maroon card, ending on "Bless us as we begin our forever".
- **End card:** as above.
- **Board:** Indian Wedding Invitation Video Ideas.
- **Title:** Shaadi Invitation Video: A Royal Maroon Wedding Invite for WhatsApp
- **Link:** `…/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=invitation-video&utm_content=iv-03`

### iv-04 · WhatsApp wedding invitation demo (`whatsapp-wedding-invitation-demo.mp4`)
- **Source:** the home-page hero film (`invite.mp4`), seconds 0–14. Demo couple Vivaan & Kavya.
- **0–3.5 s:** overlay *One link. Every function.*
- **3.5–14 s:** the demo invite opens: Shubh Vivah, the couple's names, and the function cards begin.
- **End card:** as above.
- **Board:** WhatsApp Wedding Invitations.
- **Title:** WhatsApp Wedding Invitation Video: One Link, Every Function
- **Link:** `…/invite-affair/?utm_source=pinterest&utm_medium=video&utm_campaign=whatsapp-invitations&utm_content=iv-04#offerings`

### iv-05 · Ceremony film invite (`wedding-invitation-video-ceremony-film.mp4`)
- **Source:** Design 01, The Ceremony Film, seconds 0–12. Demo couple Ajeet & Mahika.
- **0–3.5 s:** overlay *Your film, in a gold frame*.
- **3.5–12 s:** the venue film inside the gold frame.
- **End card:** as above.
- **Board:** Indian Wedding Invitation Video Ideas.
- **Title:** Wedding Invitation Video Idea: Your Ceremony Film in a Gold Frame
- **Link:** `…/designs/?utm_source=pinterest&utm_medium=video&utm_campaign=invitation-video&utm_content=iv-05`

### iv-06 · Four save-the-date themes (`save-the-date-video-themes.mp4`)
- **Source:** the 4 save-the-date clips from the site, 3 s each: Golden Haldi, Mehendi Reveal, The Ring, Sangeet Night.
- **0–3.5 s:** overlay *4 ways to save the date*.
- **3–12 s:** cuts through the henna, ring and sangeet clips.
- **End card:** as above.
- **Board:** Save the Date Ideas India.
- **Title:** Save the Date Video Ideas for Indian Weddings: 4 Themes
- **Link:** `…/invite-affair/?utm_source=pinterest&utm_medium=video&utm_campaign=save-the-date&utm_content=iv-06#save-the-date`
- **Improvement for later:** add the theme name as a caption on each cut.

**Description template for every video pin** (fill in the bracket, then check it's 250–450 characters):
> [Design / theme]: [one line from the site]. Every invite from The Invite Affair arrives as a WhatsApp link plus an MP4 video, personalised by our team. Sample with demo names. Plans from ₹3,999. Send us your wedding date on WhatsApp.
