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
The mockup has `mockup/privacy.html`, `terms.html`, `refund.html` and `shipping.html` in English, and the same four in Bahasa Malaysia under `mockup/ms/`.
All eight are marked "Template, to be reviewed before launch" / "Templat, perlu disemak sebelum launch".
Edit them in `mockup/tools/build_legal.py`, then run `npm run build` inside `mockup/`.
- [ ] Registered business name, SSM no. and full business address (`mockup/data.js` → `business`)
- [ ] Business phone and email for the footer and legal pages (`mockup/data.js` → `business`)
- [ ] Return window in days `[7]` (`mockup/data.js` → `returnDays`)
- [ ] Refund rules: which items can be returned (unopened only? Discovery Sets?), who pays return shipping, refund time `[14]` days, report window for damaged items `[48 hours]` (`refund.html`)
- [ ] Order cancel cut-off time and out-of-stock refund time (`terms.html`)
- [ ] Prices include SST or not (`terms.html`)
- [ ] Courier name, payment gateway, hosting and email providers (privacy "Dengan siapa kami berkongsi")
- [ ] How long data is kept: orders `[7]` years, chats `[12]` months, reply time for requests `[21]` days
- [ ] Data protection officer name and contact (privacy section 9)
- [ ] Any analytics or ad cookies (privacy section 2)
- [ ] Which version wins if BM and EN differ (privacy section 1, now set to `[Bahasa Malaysia]`)
- [ ] "Last updated" date on each legal page
- [ ] Who reviews the legal pages before launch (a lawyer or PDPA adviser): `[reviewer]`
- [ ] Crossed-out "harga biasa" (RM55, RM9 and so on) must be a real price MKE sold at before. Terms section 3 says so in `[brackets]` until MKE confirms

## Two languages and SEO
English is the main language (`mockup/`). The Bahasa Malaysia version is under `mockup/ms/`, in casual Malay ("awak", "troli", "Masuk troli"). Policy pages use "anda" because they are formal documents.
The EN / BM switch in the header goes to the same page in the other language. The bag is shared, so switching keeps what is in it.
Where the text lives:
- Store text (buttons, headings, FAQ, checkout): `mockup/i18n.js`, one `en` and one `ms` block with the same keys
- Products and collections: `mockup/data.js`, each text as `{ en: ..., ms: ... }`
- Home and checkout layout: `mockup/tools/pages/`. Guide text and page titles: `mockup/tools/build.js`. Policy pages: `mockup/tools/build_legal.py`

After any change, run `npm run build` inside `mockup/` and commit the result. It writes every page in both languages, plus `sitemap.xml` and `robots.txt`.
URLs: `products/<id>/`, `collections/<slug>/`, `guide/` in English; `ms/produk/<id>/`, `ms/koleksi/<slug>/`, `ms/panduan/` in Malay.
- [ ] MKE reads the English and Malay copy once (home, product page, FAQ, guide) and marks anything that does not sound like them
- [ ] Real domain: set `seo.site` in `mockup/data.js` (e.g. `https://mkeperfume.com.my/`)
- [ ] **At launch only:** set `seo.indexable: true` and rebuild. The demo stays `noindex` on purpose, because its checkout is fake and customers must not find it on Google
- [ ] TikTok and Instagram links for `seo.sameAs` (shown to Google as MKE's official accounts)
- [ ] Scent notes for each product (`[Top, heart dan base notes dari MKE.]`): this is the biggest SEO gain after launch, because people search by notes ("perfume vanilla", "perfume oud")
- [ ] Gender or style per scent (lelaki / perempuan / unisex, manis / segar / kayu). Only the "Man ..." scents are tagged lelaki now
- [ ] How long each collection lasts on skin, for FAQ "Berapa lama bau MKE tahan?". Use MKE's own honest estimate, not a promise
- [ ] Do not add other brands' names ("inspired by Sauvage" and so on) to titles or descriptions. MKE's call, but it risks trademark complaints and rejected Google listings
- [ ] At launch: verify Google Search Console, submit `sitemap.xml`, set up Google Merchant Center (free listings) in MKE's name
- [ ] Old links `product.html?id=...` still work: they forward to the English `products/<id>/` pages. The old Malay-only links from the first demo (`produk/...` without `ms/`) no longer exist

## Quotation
The quotation is a PDF only. It is not on the public site.
- Source: `quotation/quotation.html`. It has `{{attn}}`, `{{from_address}}` and `{{bank}}` in place of private details.
- Private details go in `quotation/private.json` (not in git, see `quotation/.gitignore`): `{"attn": "...", "from_address": "...", "bank": "..."}`
- Render: run `node render.js` inside `quotation/`. The PDF is written to `quotation/out/` (also not in git).
- [ ] Confirm Wartel Trading is not registered for SST (the quotation says no SST is charged)
- [ ] Confirm the domain name with MKE and check it is free before buying
