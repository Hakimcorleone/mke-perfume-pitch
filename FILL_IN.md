# MKE Perfume pitch pack: what Hakim must fill in

## Before the meeting (deck + pages)
- [ ] Hosting price per month: `[RM XX]` (deck slide 7 and 8, payment.html)
- [x] Contact email: hakimshaisham02@gmail.com
- [ ] Timeline: confirm 4 weeks is OK for you (slide 9)
- [ ] Shopify theme work cost, if you want to show it: `[RM XX]` (payment.html)
- [ ] Decide: is RM100 AI / RM50 server per month final? (slide 7 says "~")

## From the client (MKE Perfume)
- [ ] Logo and brand colours (mockup uses cream, white and charcoal)
- [ ] Product photos `[PHOTO]`: one clean photo per bottle, portrait, dark or plain background
- [ ] Product list: real names, type (EDP/EDT/Extrait), 3 notes each, short mood line
- [ ] Sizes and prices `[PRICE]` for each size (30 / 50 / 100 ml or his sizes)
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
