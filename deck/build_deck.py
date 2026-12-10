"""Build MKE Perfume pitch deck (16:9, blue, no yellow). Run with python-pptx."""
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
import os

HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = os.path.join(HERE, "shots")
OUT = os.path.join(HERE, "..", "MKE_Perfume_Pitch.pptx")

INK = RGBColor(0x1C, 0x19, 0x15); NAVY = RGBColor(0x2B, 0x26, 0x20); AZ = RGBColor(0x7D, 0x6B, 0x58)
ICE = RGBColor(0xE6, 0xDA, 0xCB); SKY = RGBColor(0xF6, 0xF0, 0xE7); WHITE = RGBColor(0xFF, 0xFF, 0xFF); PAPER = RGBColor(0xFD, 0xFB, 0xF7)
SLATE = RGBColor(0x3A, 0x34, 0x2D); MUTED = RGBColor(0x9A, 0x8E, 0x80); DARK = RGBColor(0x1C, 0x19, 0x15)
CARD_D = RGBColor(0x2E, 0x29, 0x23); LINE = RGBColor(0xE5, 0xDC, 0xCF)
HEAD, BODY = "Georgia", "Calibri"

prs = Presentation(); prs.slide_width = Inches(13.333); prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]


def bg(s, color):
    f = s.background.fill; f.solid(); f.fore_color.rgb = color


def box(s, x, y, w, h, fill, radius=True, line=None):
    sh = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    if radius: sh.adjustments[0] = 0.08
    sh.fill.solid(); sh.fill.fore_color.rgb = fill
    if line: sh.line.color.rgb = line; sh.line.width = Pt(1)
    else: sh.line.fill.background()
    sh.shadow.inherit = False
    return sh


def circle(s, x, y, d, fill):
    sh = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    sh.fill.solid(); sh.fill.fore_color.rgb = fill; sh.line.fill.background(); sh.shadow.inherit = False
    return sh


def text(s, x, y, w, h, runs, size=16, color=SLATE, font=BODY, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, space=1.1):
    """runs: str or list of paragraphs; each paragraph str or (str, dict)"""
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)); tf = tb.text_frame
    tf.word_wrap = True; tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0; tf.vertical_anchor = anchor
    paras = runs if isinstance(runs, list) else [runs]
    for i, p in enumerate(paras):
        t, o = (p, {}) if isinstance(p, str) else p
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = o.get("align", align); para.line_spacing = space
        if o.get("before"): para.space_before = Pt(o["before"])
        r = para.add_run(); r.text = t
        r.font.size = Pt(o.get("size", size)); r.font.bold = o.get("bold", bold); r.font.name = o.get("font", font)
        r.font.color.rgb = o.get("color", color); r.font.italic = o.get("italic", False)
    return tb


def label(s, x, y, t, color=AZ):
    text(s, x, y, 8, 0.3, t.upper(), size=11, color=color, bold=True)


def title(s, t, sub=None, dark=False, y=0.55):
    label(s, 0.7, y, sub or "", ICE if dark else AZ) if sub else None
    text(s, 0.7, y + 0.35, 11.5, 0.9, t, size=36, color=WHITE if dark else DARK, font=HEAD, bold=True)


def phone(s, img, x, y, h):
    w = h * 780 / 1688
    frame = box(s, x - 0.07, y - 0.07, w + 0.14, h + 0.14, RGBColor(0x1B, 0x23, 0x33)); frame.adjustments[0] = 0.12
    s.shapes.add_picture(os.path.join(SHOTS, img), Inches(x), Inches(y), Inches(w), Inches(h))
    return w


def footer(s, n, dark=False):
    text(s, 0.7, 7.0, 6, 0.3, "MKE Perfume · Pitch by Wartel Trading", size=10, color=MUTED)
    text(s, 11.6, 7.0, 1, 0.3, str(n), size=10, color=MUTED, align=PP_ALIGN.RIGHT)


# 1. Title -------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
circle(s, 7.6, -1.2, 7.5, RGBColor(0x2B, 0x26, 0x20))
label(s, 0.8, 1.6, "Proposal · Wartel Trading", ICE)
text(s, 0.8, 2.0, 7.9, 1.2, "MKE Perfume", size=54, color=WHITE, font=HEAD, bold=True)
text(s, 0.8, 3.35, 6.2, 1.2, "A luxury online store with one-tap add to bag, plus an AI agent that sells for you 24/7.", size=22, color=ICE)
box(s, 0.8, 4.9, 0.08, 0.9, AZ, radius=False)
text(s, 1.05, 4.9, 5.5, 0.9, ["Prepared for: MKE Perfume", "By: Hakim, Wartel Trading", "Date: [Meeting date]"], size=14, color=MUTED)
phone(s, "1_home.png", 8.9, 0.75, 6.0)

# 2. His goal ----------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
title(s, "Luxury store, one-tap buying", "His goal")
goals = [("1", "Feels premium", "Cream and white, fine type, lots of space. A store that looks like the price of the bottle."),
         ("2", "One tap to bag", "Quick add on every bottle. The bag slides open. Checkout is one more tap."),
         ("3", "Pay the Malaysian way", "FPX, DuitNow QR, Touch 'n Go, GrabPay and cards."),
         ("4", "Room to grow", "Perfume now. More products later on the same store.")]
for i, (n, h, d) in enumerate(goals):
    y = 2.0 + i * 1.18
    circle(s, 0.75, y, 0.62, AZ); text(s, 0.75, y, 0.62, 0.62, n, size=18, color=WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, 1.6, y - 0.02, 6, 0.4, h, size=19, color=DARK, bold=True)
    text(s, 1.6, y + 0.38, 6.2, 0.7, d, size=14, color=SLATE)
b = box(s, 8.4, 2.0, 4.2, 4.5, INK)
text(s, 8.85, 2.45, 3.4, 0.4, "WHY THIS WORKS", size=11, color=ICE, bold=True)
text(s, 8.85, 2.95, 3.4, 2.4, "Perfume is a trust buy. A calm, premium store earns it, and one-tap add to bag keeps buying as easy as TikTok Shop.", size=19, color=WHITE, font=HEAD)
text(s, 8.85, 5.5, 3.4, 0.8, "And he owns the customer list, not the platform.", size=14, color=ICE)
footer(s, 2)

# 3. Mockup screens ----------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
title(s, "The mockup", "Live demo on your phone", dark=True)
shots = [("1_home.png", "Home"), ("2_shop.png", "Quick add"), ("4_product.png", "Product page"), ("5_checkout.png", "Payment"), ("6_success.png", "Confirmed")]
x = 0.75
for img, cap in shots:
    w = phone(s, img, x, 1.85, 4.55)
    text(s, x, 6.5, w, 0.3, cap, size=13, color=ICE, bold=True, align=PP_ALIGN.CENTER)
    x += w + 0.48
text(s, 0.7, 7.0, 12, 0.3, "hakimcorleone.github.io/mke-perfume-pitch/mockup  ·  [PHOTO] and [PRICE] are placeholders", size=10, color=MUTED)

# 4. Customer journey --------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, SKY)
title(s, "From scroll to paid in under a minute", "Customer journey")
steps = [("See", "Opens the link from TikTok, IG or WhatsApp and lands on the collection."),
         ("Browse", "Filters by scent family, or uses the scent finder to get 1 to 2 picks."),
         ("Tap", "Add to bag on any bottle. Or open the product to pick 30, 50 or 100 ml."),
         ("Pay", "FPX, DuitNow QR, TNG, GrabPay or card on a secure gateway page."),
         ("Track", "Gets an order number, receipt and WhatsApp updates.")]
for i, (h, d) in enumerate(steps):
    x = 0.7 + i * 2.5
    b = box(s, x, 2.3, 2.25, 3.6, WHITE, line=LINE)
    circle(s, x + 0.3, 2.6, 0.7, AZ if i in (0, 4) else NAVY)
    text(s, x + 0.3, 2.6, 0.7, 0.7, str(i + 1), size=20, color=WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, x + 0.3, 3.55, 1.8, 0.5, h, size=22, color=DARK, font=HEAD, bold=True)
    text(s, x + 0.3, 4.15, 1.75, 1.7, d, size=13, color=SLATE)
    if i < 4:
        a = s.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(x + 2.29), Inches(3.9), Inches(0.18), Inches(0.3)); a.fill.solid(); a.fill.fore_color.rgb = AZ; a.line.fill.background()
text(s, 0.7, 6.25, 12, 0.4, [("The AI agent covers the gaps: questions before buying, and reminders if they leave the cart.", {"italic": True})], size=15, color=NAVY)
footer(s, 4)

# 5. Payment pick ------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
title(s, "Payment: custom site + Billplz", "Our pick")
b = box(s, 0.7, 1.95, 4.6, 4.75, NAVY)
text(s, 1.1, 2.3, 3.9, 0.4, "WHY", size=11, color=ICE, bold=True)
text(s, 1.1, 2.7, 3.9, 3.9, ["Full control of the luxury look and checkout.",
                            ("One account: FPX, DuitNow QR, TNG, GrabPay, cards.", {"before": 10}),
                            ("RM0 monthly on Basic. RM1.25 per FPX payment.", {"before": 10}),
                            ("No 2% platform cut like Shopify.", {"before": 10})], size=17, color=WHITE)
rows = [("", "A. Custom", "B. Shopify", "C. BCL"),
        ("Monthly", "~RM7 (domain)", "RM89–99", "RM0 (free plan)"),
        ("Fee RM100 FPX", "RM1.25", "RM3.25", "RM1.00"),
        ("E-wallet / QR", "1.5%", "2% + gateway", "1.5–1.6%"),
        ("Design freedom", "Full", "Theme based", "Form style"),
        ("Owner admin", "Panel / Sheet", "Easiest", "Easy")]
tx, ty, cw = 5.75, 1.95, [1.9, 1.9, 1.55, 1.55]
for r, row in enumerate(rows):
    y = ty + r * 0.62; x = tx
    if r == 0: box(s, tx, y, sum(cw), 0.62, SKY, radius=False)
    for c, val in enumerate(row):
        col = AZ if (c == 1 and r > 0) else (DARK if r == 0 or c == 0 else SLATE)
        text(s, x + 0.12, y + 0.18, cw[c] - 0.2, 0.4, val, size=12, color=col, bold=(r == 0 or c == 0 or c == 1))
        x += cw[c]
    if r: ln = s.shapes.add_connector(1, Inches(tx), Inches(y), Inches(tx + sum(cw)), Inches(y)); ln.line.color.rgb = LINE
text(s, 5.75, 5.85, 6.9, 0.8, "Public rates checked 8 Dec 2026, before SST. Backup: toyyibPay (FPX RM1.00). Fastest start: BCL. Full table and links on the payment page.", size=11, color=MUTED)
footer(s, 5)

# 6. AI agent ----------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
title(s, "An AI agent that sells while he sleeps", "AI agent", dark=True)
ben = [("24/7 replies", "WhatsApp, Instagram and website chat."), ("Scent finder", "A few questions, then 1–3 picks with links."),
       ("Order status", "Customer sends order no., gets status."), ("Cart follow-up", "One polite reminder for left carts."),
       ("Lead capture", "Every new chat saved to a sheet."), ("Captions", "TikTok / IG captions for new products.")]
for i, (h, d) in enumerate(ben):
    x = 0.7 + (i % 2) * 3.55; y = 1.95 + (i // 2) * 1.55
    box(s, x, y, 3.35, 1.35, CARD_D)
    text(s, x + 0.3, y + 0.25, 2.9, 0.4, h, size=17, color=WHITE, bold=True)
    text(s, x + 0.3, y + 0.7, 2.9, 0.6, d, size=13, color=ICE)
cb = box(s, 8.2, 1.95, 4.45, 4.6, RGBColor(0x0B, 0x14, 0x1A))
text(s, 8.5, 2.15, 4, 0.3, "SAMPLE CHAT", size=10, color=MUTED, bold=True)
chat = [(False, "Looking for a perfume for my husband. For work, not too strong."),
        (True, "Try Blue Cedar: bergamot, cedar, sea salt. Fresh and light. 50 ml is RM [PRICE]."),
        (False, "Ok I want one. Can it arrive before Friday?"),
        (True, "Order before [time] today and it usually arrives in [X] working days. Want the checkout link?")]
y = 2.55
for ai, t in chat:
    w = 3.4; x = 8.45 if ai else 9.0
    h = 0.42 + 0.24 * (len(t) // 34)
    bb = box(s, x, y, w, h, RGBColor(0x20, 0x2C, 0x33) if ai else RGBColor(0x00, 0x5C, 0x4B))
    text(s, x + 0.15, y + 0.09, w - 0.3, h - 0.1, t, size=11, color=WHITE)
    y += h + 0.15
text(s, 0.7, 6.75, 7, 0.3, "Hard cases and complaints go to the owner on WhatsApp.", size=12, color=MUTED)

# 7. Packages ----------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
title(s, "Packages", "Pricing")
pk = [("Website", "RM600", "one-time", ["TikTok-style swipe store", "Cart, size and quantity sheet", "Checkout + payment gateway", "Mobile-first, fast loading", "Order alerts to WhatsApp / email"], False),
      ("Website + AI agent", "RM1,200", "one-time", ["Everything in Website", "AI agent on WhatsApp, IG and web", "Scent finder from his catalogue", "Order status + cart follow-up", "Lead sheet + caption writer"], True)]
for i, (n, p, t, feats, hi) in enumerate(pk):
    x = 0.7 + i * 4.1
    b = box(s, x, 1.95, 3.85, 4.8, NAVY if hi else WHITE, line=None if hi else LINE)
    fg, sub = (WHITE, ICE) if hi else (DARK, SLATE)
    if hi:
        tag = box(s, x + 0.35, 2.2, 1.45, 0.34, AZ); text(s, x + 0.35, 2.2, 1.45, 0.34, "RECOMMENDED", size=10, color=WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, x + 0.35, 2.7, 3.2, 0.4, n, size=17, color=fg, bold=True)
    text(s, x + 0.35, 3.1, 3.2, 0.8, p, size=40, color=fg, font=HEAD, bold=True)
    text(s, x + 0.35, 3.85, 3, 0.3, t, size=12, color=sub)
    text(s, x + 0.35, 4.25, 3.2, 2.4, [("✓  " + f, {"before": 4}) for f in feats], size=13, color=fg)
mx = 9.1
box(s, mx, 1.95, 3.55, 4.8, SKY)
text(s, mx + 0.35, 2.7, 3, 0.4, "Monthly", size=17, color=DARK, bold=True)
for j, (k, v, note) in enumerate([("AI agent", "~RM100", "Model usage + upkeep"), ("Server", "~RM50", "Runs the agent 24/7"), ("Hosting", "~RM7", "Domain; free hosting")]):
    y = 3.3 + j * 1.0
    text(s, mx + 0.35, y, 1.6, 0.4, k, size=14, color=SLATE, bold=True)
    text(s, mx + 1.7, y - 0.07, 1.6, 0.5, v, size=22, color=AZ, font=HEAD, bold=True, align=PP_ALIGN.RIGHT)
    text(s, mx + 0.35, y + 0.4, 3, 0.3, note, size=11, color=MUTED)
text(s, mx + 0.35, 6.25, 3, 0.4, "Website-only: hosting only.", size=11, color=SLATE)
footer(s, 7)

# 8. Hosting plan ------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
title(s, "Start small, grow when sales grow", "Hosting plan")
stages = [("Stage 1 · Now", "Free hosting", ["Website on Cloudflare's free plan", "Gateway handles payments", "Cost: domain only, ~RM80 / year"], NAVY, WHITE, ICE),
          ("Stage 2 · When traffic grows", "VPS + CDN", ["Own server for more visitors", "CDN serves photos fast across MY", "Same site, no rebuild"], SKY, DARK, SLATE)]
for i, (k, h, pts, fill, fg, sub) in enumerate(stages):
    x = 0.7 + i * 6.25
    box(s, x, 2.0, 5.6, 3.3, fill, line=None if i == 0 else LINE)
    text(s, x + 0.45, 2.3, 5, 0.35, k.upper(), size=11, color=sub, bold=True)
    text(s, x + 0.45, 2.7, 5, 0.6, h, size=28, color=fg, font=HEAD, bold=True)
    text(s, x + 0.45, 3.5, 5, 1.7, [("•  " + p, {"before": 6}) for p in pts], size=15, color=fg)
a = s.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(6.38), Inches(3.45), Inches(0.5), Inches(0.45)); a.fill.solid(); a.fill.fore_color.rgb = AZ; a.line.fill.background()
text(s, 0.7, 5.65, 11.9, 0.4, "When do we move to Stage 2?", size=16, color=DARK, bold=True)
text(s, 0.7, 6.05, 11.9, 0.7, "Pages feel slow at busy times, a TikTok video goes viral, or monthly visitors pass [X]. The AI agent already runs on its own server (~RM50/month).", size=14, color=SLATE)
footer(s, 8)

# 9. Timeline ----------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, SKY)
title(s, "Live in about 4 weeks", "Timeline")
weeks = [("Week 1", "Content + design", "Photos, prices, logo. Final look of the feed."),
         ("Week 2", "Store + payment", "Build store. Apply and connect gateway."),
         ("Week 3", "AI agent", "Load catalogue, FAQs, tone. Connect WhatsApp + IG."),
         ("Week 4", "Test + launch", "Test orders on every payment method. Go live.")]
for i, (w, h, d) in enumerate(weeks):
    x = 0.7 + i * 3.08
    box(s, x, 2.05, 2.85, 0.55, AZ if i == 3 else NAVY)
    text(s, x, 2.05, 2.85, 0.55, w, size=15, color=WHITE, bold=True, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    box(s, x, 2.8, 2.85, 2.6, WHITE, line=LINE)
    text(s, x + 0.3, 3.05, 2.4, 0.5, h, size=17, color=DARK, font=HEAD, bold=True)
    text(s, x + 0.3, 3.75, 2.3, 1.6, d, size=14, color=SLATE)
text(s, 0.7, 5.8, 12, 0.8, ["Website-only package: about 2 to 3 weeks.", ("Gateway approval needs his SSM documents and can take a few working days. Starting the application in Week 1 keeps us on time.", {"before": 6, "size": 13, "color": SLATE})], size=15, color=DARK, bold=False)
footer(s, 9)

# 10. Contact ----------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
circle(s, -2.5, 3.2, 7, RGBColor(0x2B, 0x26, 0x20))
label(s, 0.8, 1.7, "Next step", ICE)
text(s, 0.8, 2.1, 8.3, 1.0, "Let's build MKE's store", size=40, color=WHITE, font=HEAD, bold=True)
text(s, 0.8, 3.3, 6.5, 0.9, "Send photos, prices and logo. We start Week 1 the same day.", size=18, color=ICE)
info = [("Hakim", "Wartel Trading (AS0510963-V)"), ("Email", "hakimshaisham02@gmail.com"), ("WhatsApp", "018-695 9795"), ("Demo", "hakimcorleone.github.io/mke-perfume-pitch")]
for i, (k, v) in enumerate(info):
    y = 4.5 + i * 0.5
    text(s, 0.8, y, 1.6, 0.4, k, size=14, color=MUTED, bold=True)
    text(s, 2.4, y, 6, 0.4, v, size=15, color=WHITE)
phone(s, "6_success.png", 9.3, 0.75, 6.0)

prs.save(OUT)
print("saved", os.path.abspath(OUT), len(prs.slides), "slides")
