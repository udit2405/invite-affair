# Measuring Pinterest: The Invite Affair

The goal is **WhatsApp enquiries from Pinterest**. Impressions and saves only matter if they lead to outbound clicks, and clicks only matter if they lead to WhatsApp messages.

## How a Pinterest lead is marked
1. Every pin links with `utm_source=pinterest&utm_medium=pin&utm_campaign=<board>&utm_content=<pin id>`. Video pins use `utm_medium=video`, and the profile link uses `utm_campaign=profile`.
2. `invite-affair/pin-src.js` remembers a Pinterest visitor in their browser for 7 days.
3. Every WhatsApp message they start, from any button, the enquiry form or any page, then opens with:
   **"Hi, I found you on Pinterest (ref ia-014). …"**
   so you can see the source *and the exact pin* in the chat.
4. In WhatsApp Business, label those chats **Pinterest**: long-press the chat, then Label.

## Every week (Monday, about 20 minutes)

### Pinterest Analytics (Analytics → Overview, last 7 days, filter: all pins)
| Metric | What it tells you | Watch for |
|---|---|---|
| Impressions | Whether pins are being shown for your keywords | Steady growth week on week. Weeks 1–3 are usually slow while Pinterest learns the account. |
| Saves | Whether the creative is liked | Note which layouts get saved most: phone mockup, checklist, design, save the date, plan or comparison. |
| Pin clicks | Whether people open the pin | |
| **Outbound clicks** | Visits to the site, **the main number** | Clicks per 1,000 impressions. Find the top 5 pins by outbound clicks. |
| Outbound click rate | Outbound clicks ÷ impressions | Compare across boards and layouts. |
| Top boards | Which keyword cluster works | |

Also check *Analytics → Audience insights* for city, age and gender, and *Trends* (trends.pinterest.com, India) for the keywords rising this week.

### On the site
The main groomfit.in pages, such as `/index.html` and `BrideFit.html`, already load Google Analytics (gtag), but **none of the `/invite-affair/` pages do**. I checked every file. Without one, the UTM tags only show up inside the WhatsApp message (`ref ia-0xx`). Two options:
- **Simplest:** count chats labelled Pinterest in WhatsApp Business each week and note the `ref` ids. That's enough to see which pins bring leads.
- **Better (optional, say the word and I'll add it):** add the same GA4 tag that groomfit.in already uses to the invite-affair pages, plus a `whatsapp_click` event. GA4 then reports Pinterest visits by `utm_campaign` (board) and `utm_content` (pin), and the WhatsApp clicks from them. The invite-affair privacy policy would need a line about analytics cookies.

### Weekly log (copy into a sheet)
| Week | Impressions | Saves | Outbound clicks | WhatsApp chats "found you on Pinterest" | Booked | Top pin (ref) | Top board |
|---|---|---|---|---|---|---|---|

## After 30 days: what to double down on
1. **Rank pins by WhatsApp leads first, then outbound clicks, then saves.** A pin with 3 leads beats one with 3,000 impressions.
2. **Top 5 pins:** make 3 new variants of each. Keep the layout and the keyword, change the headline, screen or colour (light or dark). Fresh images count as new pins for Pinterest.
3. **Top 2 boards:** add 10 more pins each next month, and create one new, more specific board from their best keyword. Examples: "Haldi Invitation Video Ideas" splitting off from Haldi & Mehendi, or "NRI Wedding Website Ideas".
4. **Bottom 10 pins** (no clicks after 30 days): don't delete them, as they can still pick up later. Stop making that layout and keyword combination.
5. **Video vs image:** post the 6 video pins in month 2 and compare outbound click rate against the image pins on the same boards.
6. **Landing page:** if clicks are high but WhatsApp leads are low for a link, the problem is the landing page, not the pin. Check where those pins land. For example, if `/designs/` pins click well but don't convert, test linking them to `/#pricing` instead.
7. **Paid:** once one pin has a steady organic outbound click rate, Pinterest Ads with a *Traffic* or *Lead* objective on that pin is the cheapest test. Start with a small daily budget for 7 days, targeting India and NRI regions and your top 10 keywords.
8. **Real Invites board:** once a client gives written permission on WhatsApp, their invite becomes the strongest pin you can make, because it's real proof. Make it public then.
