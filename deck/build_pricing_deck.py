"""MKE Perfume: packages & pricing pitch deck (16:9, cream + charcoal).
Run: /usr/local/lib/hermes-agent/venv/bin/python build_pricing_deck.py
"""
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION
from PIL import Image
import os

HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS, IMG = os.path.join(HERE, "shots"), os.path.join(HERE, "img")
OUT = os.path.join(HERE, "..", "MKE_Perfume_Packages_Pitch.pptx")

INK = RGBColor(0x1C, 0x19, 0x15); SOFT = RGBColor(0x3A, 0x34, 0x2D); TAUPE = RGBColor(0x8A, 0x7D, 0x6D)
MUTE = RGBColor(0xB4, 0xA8, 0x98); PAPER = RGBColor(0xFD, 0xFB, 0xF7); CREAM = RGBColor(0xF6, 0xF0, 0xE7)
SAND = RGBColor(0xEC, 0xE3, 0xD6); LINE = RGBColor(0xE2, 0xD8, 0xCA); WHITE = RGBColor(0xFF, 0xFF, 0xFF)
DARK2 = RGBColor(0x2B, 0x26, 0x20)
SERIF, SANS = "Georgia", "Calibri"

prs = Presentation(); prs.slide_width = Inches(13.333); prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]


def bg(s, c):
    f = s.background.fill; f.solid(); f.fore_color.rgb = c


def rect(s, x, y, w, h, fill, line=None):
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    r.fill.solid(); r.fill.fore_color.rgb = fill; r.shadow.inherit = False
    if line: r.line.color.rgb = line; r.line.width = Pt(0.75)
    else: r.line.fill.background()
    return r


def hline(s, x, y, w, color=LINE):
    ln = s.shapes.add_connector(1, Inches(x), Inches(y), Inches(x + w), Inches(y)); ln.line.color.rgb = color; ln.line.width = Pt(0.75)


def T(s, x, y, w, h, paras, size=14, color=SOFT, font=SANS, bold=False, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, ls=1.12, sp=0):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h)); tf = tb.text_frame
    tf.word_wrap = True; tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    for i, p in enumerate(paras if isinstance(paras, list) else [paras]):
        t, o = (p, {}) if isinstance(p, str) else p
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = o.get("align", align); para.line_spacing = ls
        if i and (o.get("before", sp)): para.space_before = Pt(o.get("before", sp))
        r = para.add_run(); r.text = t; f = r.font
        f.size = Pt(o.get("size", size)); f.bold = o.get("bold", bold); f.italic = o.get("italic", False)
        f.name = o.get("font", font); f.color.rgb = o.get("color", color)
    return tb


def eyebrow(s, x, y, t, color=TAUPE, w=8):
    tb = T(s, x, y, w, 0.3, t.upper(), size=10.5, color=color)
    tb.text_frame.paragraphs[0].runs[0].font._element.set("spc", "300")
    return tb


def heading(s, eb, title, dark=False, y=0.6, w=11.8, size=34):
    eyebrow(s, 0.75, y, eb, MUTE if dark else TAUPE)
    T(s, 0.75, y + 0.38, w, 1.0, title, size=size, color=PAPER if dark else INK, font=SERIF)


def footer(s, n, dark=False, nx=11.85):
    c = MUTE if dark else TAUPE
    t = T(s, 0.75, 7.0, 6, 0.25, "MKE PERFUME  ·  WARTEL TRADING", size=8.5, color=c)
    t.text_frame.paragraphs[0].runs[0].font._element.set("spc", "200")
    T(s, nx, 7.0, 0.75, 0.25, f"{n:02d}", size=9, color=c, align=PP_ALIGN.RIGHT)


def picture_cover(s, path, x, y, w, h):
    """Add an image cropped to fill the box (object-fit: cover)."""
    im = Image.open(path); iw, ih = im.size; box_r, img_r = w / h, iw / ih
    pic = s.shapes.add_picture(path, Inches(x), Inches(y), Inches(w), Inches(h))
    if img_r > box_r:
        c = (1 - box_r / img_r) / 2; pic.crop_left = pic.crop_right = c
    else:
        c = (1 - img_r / box_r) / 2; pic.crop_top = pic.crop_bottom = c
    return pic


def phone(s, img, x, y, h, frame=LINE):
    w = h * 780 / 1688
    rect(s, x - 0.06, y - 0.06, w + 0.12, h + 0.12, WHITE, frame)
    s.shapes.add_picture(os.path.join(SHOTS, img), Inches(x), Inches(y), Inches(w), Inches(h))
    return w


def ticks(s, x, y, w, items, size=12.5, color=SOFT, gap=5, mark="—  "):
    return T(s, x, y, w, 4, [(mark + i, {"before": gap}) for i in items], size=size, color=color)


# 01 Cover -------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
picture_cover(s, os.path.join(IMG, "hero.jpg"), 7.2, 0, 6.133, 7.5)
eyebrow(s, 0.85, 1.55, "Proposal · Packages & pricing")
T(s, 0.85, 2.0, 6.2, 1.5, "MKE Perfume", size=60, color=INK, font=SERIF)
T(s, 0.85, 3.25, 5.8, 1.3, "A luxury online store, and an AI agent that helps the business sell, reply and follow up.", size=18, color=TAUPE, font=SERIF, ls=1.2)
hline(s, 0.85, 4.9, 1.0, INK)
T(s, 0.85, 5.15, 5.5, 1.2, ["Prepared for: MKE Perfume", ("By: Hakim, Wartel Trading", {"before": 3}), ("[Meeting date]", {"before": 3})], size=12, color=SOFT)

# 02 What MKE wants ------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "The goal", "What MKE needs")
goals = [("A store that looks premium", "Cream and white, fine type, real space. The site should feel like the bottle in the customer's hand."),
         ("Buying in one tap", "\"Add to bag\" on every bottle, in English or casual Malay. Pay with FPX, DuitNow QR, TNG, GrabPay or card."),
         ("Found on Google", "A page for every scent in English and Malay, so people who search \"extrait de parfum\" or \"minyak wangi\" find MKE."),
         ("Less work for the owner", "An AI agent that answers customers, tracks orders and follows up, day and night.")]
for i, (h, d) in enumerate(goals):
    x = 0.75 + (i % 2) * 4.0; y = 2.05 + (i // 2) * 2.3
    T(s, x, y, 0.6, 0.5, f"0{i + 1}", size=20, color=MUTE, font=SERIF)
    T(s, x, y + 0.55, 3.6, 0.5, h, size=18, color=INK, font=SERIF)
    T(s, x, y + 1.05, 3.5, 1.1, d, size=12.5, color=TAUPE)
phone(s, "1_home.png", 9.55, 1.55, 5.1)
footer(s, 2)

# 03 Mockup ---------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, CREAM)
heading(s, "The mockup", "Already built. Open it on your phone.")
x = 0.8
for img, cap in [("1_home.png", "Home"), ("2_shop.png", "One-tap add"), ("4_product.png", "Product"), ("5_checkout.png", "Payment"), ("6_success.png", "Confirmed")]:
    w = phone(s, img, x, 1.95, 4.4)
    t = T(s, x, 6.5, w, 0.3, cap.upper(), size=9.5, color=TAUPE, align=PP_ALIGN.CENTER)
    t.text_frame.paragraphs[0].runs[0].font._element.set("spc", "200")
    x += w + 0.52
T(s, 0.75, 7.0, 11.9, 0.25, "hakimcorleone.github.io/mke-perfume-pitch/mockup  ·  MKE's real products and shop prices", size=9, color=TAUPE)

# 04 Packages overview -------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Packages", "Four ways to start")
tiers = [
    ("Basic", "RM600", "one-time", "A clean brand website. Like a portfolio for MKE.", ["Home, about, products", "WhatsApp order button", "Mobile-first, fast"], False),
    ("Store", "RM1,200–2,500", "one-time · by features", "A full online store with cart and payment.", ["One-tap add to bag", "Checkout + gateway", "Product pages, filters"], False),
    ("Store + AI training", "RM3,500", "one-time", "The store, plus 4 online classes to run your own AI agent.", ["Everything in Store", "4 × online training", "Agent set up together"], True),
    ("A–Z, done for you", "RM5,000", "one-time", "We build everything and hand it over working.", ["Store, fully loaded", "AI agent built + connected", "Launch + support"], False),
]
cw, gap, x0, y0, h = 2.85, 0.17, 0.75, 1.95, 4.75
for i, (n, p, sub, d, feats, hi) in enumerate(tiers):
    x = x0 + i * (cw + gap)
    rect(s, x, y0, cw, h, INK if hi else WHITE, None if hi else LINE)
    fg, mid = (PAPER, MUTE) if hi else (INK, TAUPE)
    if hi:
        rect(s, x, y0, cw, 0.36, DARK2)
        t = T(s, x, y0, cw, 0.36, "MOST VALUE", size=9, color=SAND, align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
        t.text_frame.paragraphs[0].runs[0].font._element.set("spc", "300")
    T(s, x + 0.3, y0 + 0.6, cw - 0.5, 0.35, f"0{i + 1}  ·  {n}", size=12, color=mid)
    T(s, x + 0.3, y0 + 1.0, cw - 0.4, 0.7, p, size=21 if "–" in p else 30, color=fg, font=SERIF)
    T(s, x + 0.3, y0 + 1.7, cw - 0.5, 0.3, sub, size=10.5, color=mid)
    hline(s, x + 0.3, y0 + 2.15, cw - 0.6, DARK2 if hi else LINE)
    T(s, x + 0.3, y0 + 2.35, cw - 0.55, 0.8, d, size=12, color=fg, ls=1.15)
    ticks(s, x + 0.3, y0 + 3.25, cw - 0.5, feats, size=11.5, color=mid if not hi else SAND, gap=4)
footer(s, 4)

# 05 Basic & Store detail ----------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Packages 01 – 02", "Website only")
cols = [
    ("01  ·  Basic", "RM600", "For: showing the brand and taking orders on WhatsApp.",
     ["Home, About and Contact pages", "Product catalogue with photos and notes", "\"Order on WhatsApp\" button on each product", "Mobile-first design in MKE's colours", "Basic SEO + Google Maps / socials", "1 round of changes"]),
    ("02  ·  Store", "RM1,200 – 2,500", "For: selling online with payment, 24/7.",
     ["Everything in Basic", "One-tap add to bag + bag drawer", "Checkout with FPX, DuitNow QR, TNG, GrabPay, card", "Product pages: sizes, notes, related items", "Scent finder, Discovery Set, filters", "Order alerts + simple order list (Sheet or admin)"]),
]
for i, (n, p, who, feats) in enumerate(cols):
    x = 0.75 + i * 6.05
    T(s, x, 1.95, 5.6, 0.35, n, size=12, color=TAUPE)
    T(s, x, 2.3, 5.6, 0.75, p, size=34, color=INK, font=SERIF)
    T(s, x, 3.05, 5.6, 0.4, who, size=12.5, color=SOFT, font=SERIF)
    hline(s, x, 3.6, 5.5)
    ticks(s, x, 3.75, 5.5, feats, size=12.5, gap=6)
rect(s, 0.75, 6.35, 11.85, 0.5, CREAM)
T(s, 0.95, 6.35, 11.5, 0.5, "Store price depends on features: RM1,200 for the core store, up to RM2,500 with scent finder, Discovery Set, admin panel and extra pages.", size=11, color=SOFT, anchor=MSO_ANCHOR.MIDDLE)
footer(s, 5)

# 06 Store + AI training -----------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
picture_cover(s, os.path.join(IMG, "rose.jpg"), 9.35, 0, 3.983, 7.5)
heading(s, "Package 03  ·  RM3,500", "Store + learn to run your AI agent", dark=True, w=8.3, size=32)
T(s, 0.75, 1.95, 8.2, 0.7, "We build the store. Then in 4 online classes, we set up the AI agent together, so MKE can run and improve it without depending on anyone.", size=13.5, color=SAND, ls=1.2)
sessions = [("Class 1", "Set up the agent", "Your own Hermes agent on a server, connected to WhatsApp or Telegram. Safe settings."),
            ("Class 2", "Teach it the products", "Load scents, prices, FAQ and tone. Practise replies and scent recommendations."),
            ("Class 3", "Automate daily work", "Order status, cart follow-up, saving leads to a sheet, daily sales summary."),
            ("Class 4", "Content + growth", "Captions for TikTok and IG, promo ideas, weekly report. Plan the next automations.")]
for i, (c, h, d) in enumerate(sessions):
    x = 0.75 + (i % 2) * 4.2; y = 2.95 + (i // 2) * 1.85
    rect(s, x, y, 3.95, 1.65, DARK2)
    T(s, x + 0.3, y + 0.22, 3.4, 0.3, c.upper(), size=9.5, color=MUTE)
    T(s, x + 0.3, y + 0.5, 3.4, 0.4, h, size=17, color=PAPER, font=SERIF)
    T(s, x + 0.3, y + 0.95, 3.45, 0.7, d, size=11, color=SAND)
footer(s, 6, dark=True, nx=8.35)

# 07 A–Z ------------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Package 04  ·  RM5,000", "A–Z. We do it all.")
T(s, 0.75, 1.95, 6.0, 0.8, "For an owner who wants results, not another tool to learn. We build, connect and launch. MKE approves.", size=14, color=TAUPE, font=SERIF, ls=1.2)
blocks = [("The store", ["Full store with all features", "Payment gateway applied + connected", "Products, photos and prices loaded", "Domain, hosting and email set up"]),
          ("The AI agent", ["Built and trained on MKE's products", "Live on WhatsApp, IG and website chat", "Order status, cart follow-up, leads", "Hand-off to owner for complaints"]),
          ("Launch", ["Test orders on every payment method", "Owner walkthrough + simple guide", "30 days free support after launch", "Minor touch-ups in that period"])]
for i, (h, items) in enumerate(blocks):
    x = 0.75 + i * 4.0
    rect(s, x, 3.1, 3.75, 3.55, CREAM)
    T(s, x + 0.35, 3.35, 3.2, 0.3, f"0{i + 1}", size=14, color=MUTE, font=SERIF)
    T(s, x + 0.35, 3.7, 3.2, 0.45, h, size=20, color=INK, font=SERIF)
    ticks(s, x + 0.35, 4.3, 3.2, items, size=12, gap=6)
footer(s, 7)

# 08 Market comparison --------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Market comparison", "What others charge in Malaysia")
cd = CategoryChartData()
cats = ["Hermes Agent training\n+ coaching (HermesAgent.my)", "AI automation course,\n2 days (AITraining2U)", "Agentic AI course,\n2 days (T-Academy)", "Hermes agent setup only\n(LeadAutomate)", "MKE: Store + 4 AI classes", "MKE: A–Z done for you"]
vals = [5800, 3200, 2600, 2500, 3500, 5000]
cd.categories = cats; cd.add_series("RM", vals)
gf = s.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, Inches(0.6), Inches(1.85), Inches(7.6), Inches(4.85), cd)
ch = gf.chart; ch.has_title = False; ch.has_legend = False; ch.font.size = Pt(10.5); ch.font.name = SANS; ch.font.color.rgb = SOFT
pl = ch.plots[0]; pl.gap_width = 55; pl.has_data_labels = True
dl = pl.data_labels; dl.number_format = '"RM"#,##0'; dl.number_format_is_linked = False; dl.position = XL_LABEL_POSITION.OUTSIDE_END
dl.font.size = Pt(11); dl.font.color.rgb = INK; dl.font.bold = True
ser = pl.series[0]
for i in range(len(vals)):
    pt = ser.points[i]; pt.format.fill.solid(); pt.format.fill.fore_color.rgb = INK if i >= 4 else SAND
ca = ch.category_axis; ca.reverse_order = True; ca.format.line.color.rgb = LINE; ca.tick_labels.font.size = Pt(10.5)
va = ch.value_axis; va.visible = False; va.has_major_gridlines = False; va.maximum_scale = 7000; va.minimum_scale = 0
x = 8.65
T(s, x, 1.95, 4.0, 0.35, "WHAT THIS MEANS", size=10, color=TAUPE)
T(s, x, 2.35, 3.95, 2.2, "Training on Hermes alone costs about RM5,800 on the market, with no website. Our RM3,500 package gives MKE the store and 4 classes.", size=17, color=INK, font=SERIF, ls=1.2)
ticks(s, x, 4.65, 3.9, ["Courses above are per person and teach general tools, not MKE's own shop.", "Setup-only offers do not include a website or training."], size=11.5, color=SOFT, gap=6)
T(s, 0.75, 6.68, 11.9, 0.25, "Public prices checked 9 Dec 2026: hermesagent.my/training · aitraining2u.com/aiautomation.html (+8% SST) · academy.thulija.com · leadautomate.my/pricing. Excludes server and AI usage.", size=8.5, color=TAUPE)
footer(s, 8)

# 09 Monthly costs ---------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, CREAM)
heading(s, "After launch", "Monthly running costs")
mc = [("AI agent", "~RM100", "Model usage and upkeep. Packages 03 and 04."), ("Server", "~RM50", "Keeps the agent running 24/7. Packages 03 and 04."), ("Hosting", "~RM7", "Domain about RM80 a year, hosting on Cloudflare's free plan. All packages.")]
for i, (k, v, d) in enumerate(mc):
    x = 0.75 + i * 4.0
    rect(s, x, 2.0, 3.75, 2.6, WHITE, LINE)
    T(s, x + 0.35, 2.3, 3.1, 0.3, k.upper(), size=10, color=TAUPE)
    T(s, x + 0.35, 2.7, 3.1, 0.8, v, size=36, color=INK, font=SERIF)
    T(s, x + 0.35, 3.6, 3.1, 0.8, d, size=12, color=SOFT)
T(s, 0.75, 4.95, 11.9, 0.4, "Payment fees are paid per sale, not monthly", size=17, color=INK, font=SERIF)
T(s, 0.75, 5.4, 11.9, 0.9, "With Billplz: RM1.25 per FPX payment, 1.5% for DuitNow QR and e-wallets, 1.8% for cards. No monthly fee on the Basic plan. Rates checked 8 Dec 2026, before SST.", size=12.5, color=SOFT, ls=1.2)
T(s, 0.75, 6.2, 11.9, 0.4, "Start on Cloudflare's free plan. Move to paid hosting only when traffic grows.", size=12.5, color=TAUPE)
footer(s, 9)

# 10 Built to Malaysian rules ----------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Compliance", "Built to Malaysian rules")
rules = [("PDPA privacy notice", "In Bahasa Malaysia and English. Says what data we keep, why, and how to ask us to delete it."),
         ("Business details + full price", "Name, SSM no., address and contact on every page. Full price with shipping shown before payment."),
         ("Consent checkboxes", "Never ticked for the customer. Terms are required. News and offers are a separate, optional box."),
         ("Refund policy", "Clear return window and rules, linked right before the Pay button."),
         ("No fake reviews", "No made-up ratings, sold counts, stock numbers or countdown timers."),
         ("Accessible", "Works on any phone and by keyboard. Readable contrast and labelled images.")]
for i, (h, d) in enumerate(rules):
    x = 0.75 + (i % 3) * 4.05; y = 2.05 + (i // 3) * 2.05
    hline(s, x, y, 3.7)
    T(s, x, y + 0.2, 0.6, 0.4, f"0{i + 1}", size=16, color=MUTE, font=SERIF)
    T(s, x, y + 0.6, 3.7, 0.45, h, size=17, color=INK, font=SERIF)
    T(s, x, y + 1.05, 3.6, 0.85, d, size=12, color=TAUPE, ls=1.15)
rect(s, 0.75, 6.25, 11.85, 0.5, CREAM)
T(s, 0.95, 6.25, 11.5, 0.5, "Based on PDPA 2010 (amended 2024) and the Consumer Protection (Electronic Trade Transactions) Regulations 2012. Legal pages are templates, checked before launch.", size=10.5, color=SOFT, anchor=MSO_ANCHOR.MIDDLE)
footer(s, 10)

# 11 Which one fits ------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, PAPER)
heading(s, "Choosing", "Which package fits MKE?")
fit = [("Want to look professional and take orders on WhatsApp", "01  Basic", "RM600", "1 – 2 weeks"),
       ("Ready to sell online and get paid automatically", "02  Store", "RM1,200–2,500", "2 – 3 weeks"),
       ("Want the store and to learn AI to grow the business", "03  Store + AI training", "RM3,500", "3 – 4 weeks"),
       ("Want everything working without doing it yourself", "04  A–Z", "RM5,000", "about 4 weeks")]
T(s, 0.75, 1.95, 5, 0.3, "IF MKE…", size=10, color=TAUPE); T(s, 6.85, 1.95, 2.5, 0.3, "PACKAGE", size=10, color=TAUPE)
T(s, 9.35, 1.95, 1.9, 0.3, "PRICE", size=10, color=TAUPE); T(s, 11.3, 1.95, 1.35, 0.3, "TIME", size=10, color=TAUPE)
for i, (q, pk, pr, tm) in enumerate(fit):
    y = 2.35 + i * 1.0
    hline(s, 0.75, y, 11.85)
    T(s, 0.75, y + 0.3, 5.9, 0.5, q, size=15, color=INK, font=SERIF)
    T(s, 6.85, y + 0.33, 2.5, 0.5, pk, size=12.5, color=SOFT, bold=(i == 2))
    T(s, 9.35, y + 0.33, 1.9, 0.5, pr, size=12.5, color=INK, bold=True)
    T(s, 11.3, y + 0.33, 1.35, 0.5, tm, size=12, color=TAUPE)
hline(s, 0.75, 6.35, 11.85)
T(s, 0.75, 6.5, 11.9, 0.35, "Time starts when we receive photos, prices and logo. Payment gateway approval needs MKE's SSM.", size=11, color=TAUPE)
footer(s, 11)

# 12 Next step -----------------------------------------------------------------
s = prs.slides.add_slide(BLANK); bg(s, INK)
picture_cover(s, os.path.join(IMG, "hero.jpg"), 8.2, 0, 5.133, 7.5)
eyebrow(s, 0.85, 1.6, "Next step", MUTE)
T(s, 0.85, 2.05, 7.2, 0.9, "Let's build MKE's store.", size=36, color=PAPER, font=SERIF)
T(s, 0.85, 3.2, 6.6, 0.9, "Pick a package, send photos, prices and logo, and we start the same week.", size=15, color=SAND, ls=1.2)
info = [("Payment", "50% deposit to start, balance at launch"), ("Contact", "Hakim · Wartel Trading (AS0510963-V)"), ("Email", "hakimshaisham02@gmail.com"), ("WhatsApp", "018-695 9795")]
for i, (k, v) in enumerate(info):
    y = 4.45 + i * 0.48
    T(s, 0.85, y, 1.6, 0.4, k.upper(), size=9.5, color=MUTE)
    T(s, 2.45, y - 0.03, 5.5, 0.4, v, size=13.5, color=PAPER)

prs.save(OUT)
print("saved", os.path.abspath(OUT), len(prs.slides), "slides")
