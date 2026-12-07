# Pinterest profile kit: The Invite Affair by GroomFit

## Name, username, bio, link

| Field | Value | Length |
|---|---|---|
| Display name | **The Invite Affair by GroomFit** | 29 / 30 |
| Bio | **Wedding invitation videos, WhatsApp e-invites, RSVP & wedding websites for Indian weddings. Plans from ₹3,999. Send us your wedding date on WhatsApp.** | 149 / 160 |
| Website | `https://www.groomfit.in/invite-affair/?utm_source=pinterest&utm_medium=social&utm_campaign=profile` | |

Alternative bio (148 chars, more event keywords):
> Haldi, mehendi, sangeet & wedding invitation videos sent as one WhatsApp link. RSVP + wedding websites. Plans from ₹3,999. WhatsApp us your date.

Username suggestions, in order. Pinterest usernames take 3–30 letters, numbers and underscores. I can't check availability from here, so try them in this order:

1. `theinviteaffair` matches the footer on every pin. Use this one if it's free.
2. `theinviteaffair_in`
3. `inviteaffair_groomfit`
4. `theinviteaffairindia`

All four read cleanly in lowercase. None splits into an unintended word.

If you get something other than `theinviteaffair`, tell me and I'll change the pin footer before the full batch is rendered.

## Images (generated, in brand colours)

| Use | File | Size |
|---|---|---|
| Profile picture | `groomfit-website/invite-affair/assets/pinterest/profile/the-invite-affair-profile.jpg` | 1000×1000. The monogram and rings sit inside the circle Pinterest crops to. |
| Profile cover | `groomfit-website/invite-affair/assets/pinterest/profile/the-invite-affair-cover.jpg` | 1920×1080 (16:9). It shows Design 09, the sample website and Design 07, all with demo names. |

Colours and fonts come straight from the site's `style.css`: maroon `#6B2131` / `#4A1421`, gold `#D9B05A` / `#B98A2E`, ivory `#F7F2EA`, and Playfair Display, Montserrat and Pinyon Script.

## Important: groomfit.in is already claimed on Pinterest

`groomfit.in/index.html` and `BrideFit.html` already carry
`<meta name="p:domain_verify" content="008549cc…">`, so another Pinterest account, most likely BrideFit's, already claimed **groomfit.in**. Pinterest lets only one account claim a given website. It also claims whole domains or subdomains, never sub-folders like `/invite-affair/`. That gives three options:

| Option | What happens | Effort |
|---|---|---|
| **A. Leave the claim on BrideFit (recommended to start)** | The Invite Affair account can still pin links to groomfit.in/invite-affair and get clicks. It won't get the "claimed website" analytics or the profile tick for the domain. | None |
| B. Move the claim to The Invite Affair | Unclaim groomfit.in in the BrideFit account, then claim it here. BrideFit loses its claim. | 10 min, but not advised |
| C. Give The Invite Affair a subdomain, e.g. `invite.groomfit.in` | That subdomain can be claimed by this account separately. It needs DNS and hosting changes. | Larger. Decide later. |

The head of `/invite-affair/` will get the placeholder comment you asked for. Under option C it would move to the subdomain's home page.

## Step by step (you do these)

1. **Create the account.** On desktop, go to pinterest.com/business/create. Use an email that isn't tied to the BrideFit account, or create it from the BrideFit account's menu with *Add account → Create a business account* so both sit under one login (Pinterest calls these linked business accounts).
2. **Profile basics.** Enter the display name, username, bio and website link from the table above. Upload the profile picture and cover image.
3. **Business type and category.** Choose "Brand or business" (or "Small business"), then the closest category Pinterest offers for weddings or events. Pick "Other" and type *Wedding invitations* if neither is listed. Goal: *Drive traffic to my website* / *Get leads*.
4. **Claim the website.** Read the section above first. For option A, skip this. For option C, use *Settings → Claimed accounts → Websites → Claim → Add HTML tag*, paste the tag into the subdomain's `<head>`, deploy, then press Verify.
5. **Rich pins.** Pinterest now applies rich pins automatically to pages that carry Open Graph or schema.org metadata. There's no validator to submit to any more. The site changes in Step 8 make sure every page has full `og:` tags. I couldn't confirm whether rich pins need a claimed domain in your case, so check *Settings → Claimed accounts* a week after the first pins go live, then check whether the pins show a bold title and the site name under the image.
6. **Link to BrideFit.** In the BrideFit account, open the account switcher and choose *Add account → Add existing business account* (or *Linked business accounts*), then sign in to The Invite Affair account. Both then share one login and you can switch between them. It doesn't merge followers or analytics.
7. **Bulk upload.** Go to *Settings → Import content → Upload .csv*, on desktop only, and choose `pinterest/pins.csv`. Pinterest emails you when it's processed.
