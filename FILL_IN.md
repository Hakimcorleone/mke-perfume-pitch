# MKE Perfume pitch pack: what Hakim must fill in

## Before the meeting (deck + pages)
- [ ] Hosting price per month: `[RM XX]` (deck slide 7 and 8, payment.html)
- [x] Contact email: hakimshaisham02@gmail.com
- [ ] Timeline: confirm 4 weeks is OK for you (slide 9)
- [ ] Shopify theme work cost, if you want to show it: `[RM XX]` (payment.html)
- [ ] Decide: is RM100 AI / RM50 server per month final? (slide 7 says "~")

## Real catalogue (added from MKE's TikTok Shop, Dec 2026)
The mockup now uses MKE's real products, photos and shop prices (`mockup/data.js`).
- 26 MKE Signature (Extrait de Parfum 30 ml, RM 45, was RM 55), 6 Café Collection, Café Tester Set (RM 39), Noir Privé 15 ml (RM 25), Raudhah Al Madinah (RM 19), Signature Black Bottle last stock (RM 29)
- Bundles: Mix & Match any 2 × 30 ml (RM 85), 3 + 1 Scent Bundle (RM 109)
- Prices are the shop's own prices on the photos, not TikTok 12.12 campaign prices (RM 44.99 etc.)
- [ ] Café Collection sizes and price per size. TikTok shows "from RM 7 (was RM 9)" and the photo says 50 ml. 6 × RM 9 = RM 54, the tester set's normal price, so RM 7 may be the 3 ml size. Confirm.
- [ ] Raudhah Al Madinah size
- [ ] Which scents the Black Bottle clearance comes in
- [ ] Which scents can go into the bundles (mockup allows all 26 Signature scents) and whether the 3 + 1 bundle uses the wooden-cap bottle
- [ ] "Was" prices (RM 55 etc.) must be real prices MKE charged before, or the crossed-out price can mislead buyers. Remove `was` in `data.js` if not.
- [ ] Notes (top, heart, base) and a one-line description for every scent
- [ ] Full-size product photos: current ones are cropped from TikTok screenshots (about 270 to 320 px, upscaled), so they look soft on big screens

## From the client (MKE Perfume)
- [ ] Logo and brand colours (mockup uses cream, white and charcoal)
- [ ] High-resolution product photos, one clean photo per bottle (see above)
- [ ] Shipping fee West / East Malaysia `[SHIPPING]`, delivery days `[X]`, order cut-off time `[time]`
- [ ] WhatsApp business number (mockup uses 60123456789)
- [ ] Domain name `[site]` (e.g. mkeperfume.com.my) or let us buy one
- [ ] SSM registration (needed for any payment gateway)
- [ ] Which payment methods he wants: FPX, DuitNow QR, TNG, GrabPay, cards
- [ ] Abandoned cart reminder timing `[X]` hours
- [ ] Return / refund rules for the AI agent to quote
- [ ] Instagram + TikTok accounts to connect to the AI agent

## Where to edit
- Products, sizes, prices, WhatsApp, photos: `mockup/data.js` (colours: `mockup/theme.js`)
- Payment fees page: `payment.html` (fees checked 8 Dec 2026, before SST)
- Deck: `MKE_Perfume_Pitch.pptx` (build script `deck/build_deck.py`)

## Also from the client
- [ ] Brand story (2 to 3 short paragraphs) for "Our story"
- [ ] Free delivery threshold `RM [XX]` and whether gift wrapping is offered
- [ ] SSM number for the footer

## Legal and compliance (before launch)
The mockup now has `mockup/privacy.html`, `terms.html`, `refund.html` and `shipping.html`.
All four are marked "Template, to be reviewed before launch".
- [ ] Registered business name, SSM no. and full business address (`mockup/data.js` → `business`)
- [ ] Business phone and email for the footer and legal pages (`mockup/data.js` → `business`)
- [ ] Return window in days `[7]` (`mockup/data.js` → `returnDays`)
- [ ] Refund rules: which items can be returned (unopened only? Discovery Sets?), who pays return shipping, refund time `[14]` days, report window for damaged items `[48 hours]` (`refund.html`)
- [ ] Order cancel cut-off time and out-of-stock refund time (`terms.html`)
- [ ] Prices include SST or not (`terms.html`)
- [ ] Courier name, payment gateway, hosting and email providers (privacy "Who we share it with")
- [ ] How long data is kept: orders `[7]` years, chats `[12]` months, reply time for requests `[21]` days
- [ ] Data protection officer name and contact (privacy section 9)
- [ ] Any analytics or ad cookies (privacy section 2)
- [ ] Which version wins if EN and BM differ (privacy section 1)
- [ ] "Last updated" date on each legal page
- [ ] Who reviews the legal pages before launch (a lawyer or PDPA adviser): `[reviewer]`
