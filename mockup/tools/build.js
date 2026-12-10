/* =========================================================
   tools/build.js: builds every store page, in English and Malay.
   Run inside mockup/:  npm run build   (plain node, no packages)

   English (main)                 Malay
   index.html                     ms/index.html
   products/<id>/                 ms/produk/<id>/
   collections/<slug>/            ms/koleksi/<slug>/
   guide/                         ms/panduan/
   checkout.html                  ms/checkout.html
   privacy.html, terms.html ...   ms/privacy.html ... (text from tools/build_legal.py)
   sitemap.xml and robots.txt

   Every page gets a title and description in its language, canonical,
   hreflang links to the other language, Open Graph, and JSON-LD
   (Product + Offer in MYR, BreadcrumbList, OnlineStore, WebSite,
   ItemList, FAQPage, Article). No fake ratings: no AggregateRating.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(DIR, f)), { recursive: true }); fs.writeFileSync(path.join(DIR, f), s); };
const TODAY = new Date().toISOString().slice(0, 10);
const LANGS = ["en", "ms"];
const PFX = { en: "", ms: "ms/" };
const OTHER = { en: "ms", ms: "en" };

/* Run i18n.js + data.js + app.js in node for one language and folder depth */
const ctxs = {};
function load(lang, root) {
  const k = lang + "|" + root;
  if (ctxs[k]) return ctxs[k];
  const window = { ROOT: root, LANG: lang };
  const ctx = vm.createContext({ window, console });
  for (const f of ["i18n.js", "data.js", "app.js"]) vm.runInContext(read(f), ctx);
  return (ctxs[k] = window);
}
const rootOf = (file) => "../".repeat(file.split("/").length - 1);
const fileOf = (p) => (p === "" || p.endsWith("/") ? p + "index.html" : p);
/* relative link from one output file to another page path */
function rel(fromFile, toPath) {
  const r = path.posix.relative(path.posix.dirname(fromFile), toPath.replace(/\/$/, "") || ".");
  const dir = toPath === "" || toPath.endsWith("/");
  return (r === "" ? "." : r) + (dir ? "/" : "");
}

const W0 = load("en", "");
const S = W0.SHOP;                       // English data (prices and ids are the same in both)
const SEO = S.seo;
const SITE = SEO.site.replace(/\/?$/, "/");
const abs = (p) => SITE + p;
const real = (v) => (v && !/\[|\]/.test(String(v)) ? v : undefined);   // leave [placeholders] out of the schema
const clean = (o) => JSON.parse(JSON.stringify(o));                    // drop undefined fields
const esc = W0.MKE.esc;
const strip = (h) => String(h).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const cut = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,.;:]$/, "") + "…");
const price2 = (n) => n.toFixed(2);

/* Page paths in each language */
const PATHS = {
  en: { product: (id) => `products/${id}/`, collection: (c) => `collections/${c}/`, guide: "guide/" },
  ms: { product: (id) => `ms/produk/${id}/`, collection: (c) => `ms/koleksi/${c}/`, guide: "ms/panduan/" },
};
const slugs = Object.fromEntries(LANGS.map((l) => [l, Object.fromEntries(load(l, "").SHOP.collections.map((c) => [c.id, c.slug]))]));

/* ---------- Shared schema ---------- */
const ORG_ID = SITE + "#store";
const org = clean({
  "@type": "OnlineStore", "@id": ORG_ID, name: S.brandFull, url: SITE,
  legalName: real(S.business.name), email: real(S.business.email), telephone: real(S.business.phone),
  logo: abs(SEO.ogImage), image: abs(SEO.ogImage),
  address: real(S.business.address) ? { "@type": "PostalAddress", streetAddress: S.business.address, addressCountry: "MY" } : undefined,
  sameAs: (SEO.sameAs || []).filter(real),
  currenciesAccepted: "MYR", paymentAccepted: "FPX, DuitNow QR, Touch 'n Go eWallet, GrabPay, Visa, Mastercard",
  areaServed: { "@type": "Country", name: "Malaysia" },
});
const inLang = (lang) => (lang === "ms" ? "ms-MY" : "en-MY");
const website = (lang) => ({ "@type": "WebSite", "@id": abs(PFX[lang]) + "#website", name: S.brandFull, url: abs(PFX[lang]), inLanguage: inLang(lang), publisher: { "@id": ORG_ID } });
const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: url })) });
const returnPolicy = () => {
  const d = parseInt(real(S.returnDays), 10);
  return d ? { "@type": "MerchantReturnPolicy", applicableCountry: "MY", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: d, returnMethod: "https://schema.org/ReturnByMail" } : undefined;
};
const shipping = () => typeof S.shippingFee === "number" ? { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: price2(S.shippingFee), currency: "MYR" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "MY" } } : undefined;

/* ---------- <head> SEO block ---------- */
function seoHead({ lang, title, desc, alts, type = "website", image, ld, noindex }) {
  const robots = noindex || !SEO.indexable ? "noindex" : "index, follow, max-image-preview:large";
  const I = load(lang, "").I18N;
  const url = abs(alts[lang]);
  return `<!--seo-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${abs(alts.en)}">
<link rel="alternate" hreflang="ms" href="${abs(alts.ms)}">
<link rel="alternate" hreflang="x-default" href="${abs(alts.en)}">
<meta name="robots" content="${robots}">
<meta property="og:site_name" content="${esc(S.brandFull)}">
<meta property="og:locale" content="${I[lang].locale}">
<meta property="og:locale:alternate" content="${I[OTHER[lang]].locale}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image || abs(SEO.ogImage)}">
<meta name="twitter:card" content="summary_large_image">
${ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c")}</script>\n` : ""}<!--/seo-->`;
}
const setSeo = (html, block) => html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, block);
const setPre = (html, key, inner) => html.replace(new RegExp(`<!--pre:${key}-->[\\s\\S]*?<!--/pre:${key}-->`), `<!--pre:${key}-->${inner}<!--/pre:${key}-->`);

/* ---------- Shell for product, collection and guide pages ---------- */
function shell(lang, file, alt, head, main, scripts = "") {
  const root = rootOf(file);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${head}
<meta name="theme-color" content="#fdfbf7">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script src="${root}theme.js"></script>
<link rel="stylesheet" href="${root}style.css">
</head>
<body class="bg-cream-50 font-sans font-light text-ink-soft antialiased">
<!-- Built by tools/build.js from data.js and i18n.js. Do not edit this file: edit those, then npm run build. -->
<a href="#page" class="sr-only-focusable fixed left-4 top-4 z-[95] bg-ink text-cream-50 px-4 py-3 text-[11px] uppercase tracking-[.2em]">${lang === "ms" ? "Terus ke kandungan" : "Skip to content"}</a>
<div id="header"></div>
<main id="page">${main}</main>
<div id="footer"></div>
<script>window.ROOT = "${root}"; window.LANG = "${lang}"; window.ALT = "${rel(file, alt)}";</script>
<script src="${root}i18n.js"></script>
<script src="${root}data.js"></script>
<script src="${root}app.js"></script>
${scripts}</body>
</html>
`;
}

/* Fill {{key}} in a page template from i18n.js */
function fill(tpl, lang, file, altPath) {
  const T = load(lang, "").I18N[lang], root = rootOf(file);
  const vars = { R: root, lang, ALT: rel(file, altPath), HOME: rel(file, PFX[lang]), guide_url: rel(file, PATHS[lang].guide), other_lang: OTHER[lang] };
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (k in vars) return vars[k];
    const v = T[k];
    if (typeof v !== "string") throw new Error(`template key ${k} missing in i18n.js (${lang})`);
    return /<|&amp;/.test(v) ? v : esc(v);
  });
}

/* ---------- SEO text for each product ---------- */
const TITLES = {
  en: {
    "mix-match": "Mix & Match Set: Any 2 Signature Perfumes RM85 | MKE Perfume",
    "scent-bundle": "3 + 1 Scent Bundle: Buy 3 Perfumes, Get 1 Free | MKE Perfume",
    "tester-set": "Café Tester Set 6 × 3ml, Try Every Scent RM39 | MKE Perfume",
    "noir-prive": "Noir Privé Eau de Parfum 15ml | MKE Perfume",
    "raudhah-al-madinah": "Raudhah Al Madinah Parfum | MKE Perfume",
    "black-bottle": "MKE Signature Black Bottle, Last Stock | MKE Perfume",
  },
  ms: {
    "mix-match": "Mix & Match Set: Pilih 2 Perfume RM85 | MKE Perfume",
    "scent-bundle": "3 + 1 Scent Bundle: Beli 3 Perfume Percuma 1 | MKE Perfume",
    "tester-set": "Café Tester Set 6 × 3ml, Cuba Semua Bau RM39 | MKE Perfume",
    "noir-prive": "Noir Privé Eau de Parfum 15ml | MKE Perfume",
    "raudhah-al-madinah": "Raudhah Al Madinah Parfum | MKE Perfume",
    "black-bottle": "MKE Signature Botol Hitam, Last Stock | MKE Perfume",
  },
};
function productSeo(lang, W, p) {
  const sz = p.sizes[0], en = lang === "en";
  const pr = en ? `RM${sz.price}${sz.was ? ` (usual price RM${sz.was})` : ""}` : `RM${sz.price}${sz.was ? ` (harga biasa RM${sz.was})` : ""}`;
  let title, desc;
  if (p.collection === "signature") {
    title = `${p.name} Extrait de Parfum 30ml | MKE Perfume`;
    desc = en ? `Shop ${p.name} by MKE Signature, an Extrait de Parfum perfume in 30 ml${p.gender === "men" ? " for men" : ""}. ${pr}. Any 2 for RM85. Delivery across Malaysia.`
              : `Beli ${p.name} MKE Signature, minyak wangi Extrait de Parfum 30 ml${p.gender === "men" ? " untuk lelaki" : ""}. ${pr}. Combo 2 botol RM85. Pos seluruh Malaysia.`;
  } else if (p.collection === "cafe") {
    title = en ? `${p.name} | Café Collection by MKE Perfume` : `${p.name} | Café Collection MKE Perfume`;
    desc = en ? `${p.name} from the Café Collection by MKE Artistry, a sweet coffee-shop perfume. ${pr}. Try all 6 with the Café Tester Set, RM39. Delivery across Malaysia.`
              : `${p.name} dari Café Collection by MKE Artistry, perfume manis gaya kedai kopi. ${pr}. Cuba 6 bau dengan Café Tester Set RM39. Pos seluruh Malaysia.`;
  } else {
    title = TITLES[lang][p.id] || `${p.name} | MKE Perfume`;
    desc = `${strip(W.MKE.views.about(p))} ${pr}. ${en ? "Shop online at MKE Perfume, delivery across Malaysia." : "Beli online di MKE Perfume, pos seluruh Malaysia."}`;
  }
  return { title, desc: cut(desc) };
}

/* ---------- Guide text ---------- */
const GUIDE = {
  en: {
    title: "Perfume Guide: Extrait vs EDP vs EDT & How to Wear It | MKE",
    desc: "Extrait de Parfum vs EDP vs EDT, what top, heart and base notes mean, tips to make perfume last longer, and how to choose perfume online.",
    eyebrow: "Guide", by: "By MKE Perfume · [Reviewed by MKE before launch]",
    h1: "Perfume guide: Extrait, EDP, EDT and how to make your scent last longer",
    lead: "Buying perfume online and not sure what Extrait, EDP and EDT mean? This short guide explains it all in plain words.",
    sections: (k, pr) => [
      ["types", "Extrait de Parfum, EDP and EDT: what is the difference?", `
      <p>It is how much perfume oil is in the bottle. The numbers below are the usual ranges in the industry. Every brand has its own formula.</p>
      <ul>
        <li><strong>Extrait de Parfum</strong> (or Parfum): the strongest, usually about 20 to 40%. A little goes a long way. Every <a href="${k("signature")}">MKE Signature</a> is an Extrait de Parfum in 30 ml.</li>
        <li><strong>Eau de Parfum (EDP)</strong>: about 15 to 20%. A common choice for every day, for example <a href="${pr("noir-prive")}">Noir Privé</a>.</li>
        <li><strong>Eau de Toilette (EDT)</strong>: about 5 to 15%. Lighter and fresher, and usually needs another spray later.</li>
      </ul>
      <p>Stronger does not always mean louder, but the scent usually sits closer to the skin and stays longer.</p>`],
      ["notes", "Top, heart and base notes", `
      <p>A perfume changes after you spray it. <strong>Top notes</strong> are what you smell first, and they usually fade in a few minutes. <strong>Heart notes</strong> come next and become the main scent. <strong>Base notes</strong> stay on the skin the longest, such as wood, vanilla or musk.</p>
      <p>That is why you should not judge a perfume by the first spray. Wait 10 to 15 minutes.</p>`],
      ["last", "How to make perfume last longer", `
      <ul>
        <li>Spray after a shower, while your skin is still a little damp. Dry skin loses scent faster, so put on an unscented lotion first.</li>
        <li>Spray on pulse points: wrists, neck, behind the ears and inside the elbows.</li>
        <li>Do not rub your wrists together. Rubbing makes the top notes fade faster.</li>
        <li>2 to 3 sprays are enough for an Extrait de Parfum.</li>
        <li>Keep the bottle away from heat and sunlight, for example not in the car.</li>
      </ul>`],
      ["choose", "How to choose perfume online when you cannot smell it", `
      <ul>
        <li>Start from scents you already like. Love sweet scents like coffee, caramel and chocolate (gourmand)? Start with the <a href="${k("cafe")}">Café Collection</a>.</li>
        <li>Try small sizes first. The <a href="${pr("tester-set")}">Café Tester Set</a> has 6 scents × 3 ml for RM39.</li>
        <li>Just ask. WhatsApp MKE and tell us what you like or the perfume you wear now.</li>
      </ul>`],
      ["gifts", "Perfume as a gift", `
      <p>If you do not know their favourite scent, choose a set. <a href="${pr("mix-match")}">Mix &amp; Match</a> (2 Signature scents, RM85) or the <a href="${pr("scent-bundle")}">3 + 1 Scent Bundle</a> (choose 4, pay for 3, RM109) gives them a few to choose from. See them all in <a href="${k("sets")}">Bundles &amp; sets</a>.</p>`],
    ],
  },
  ms: {
    title: "Panduan Perfume: Extrait vs EDP vs EDT & Cara Pakai | MKE",
    desc: "Apa beza Extrait de Parfum, EDP dan EDT? Apa itu top, heart dan base notes? Tips pakai minyak wangi supaya bau tahan lebih lama, dan cara pilih perfume online.",
    eyebrow: "Panduan", by: "Oleh MKE Perfume · [Disemak oleh MKE sebelum launch]",
    h1: "Panduan perfume: Extrait, EDP, EDT dan cara pakai supaya bau tahan lebih lama",
    lead: "Baru nak beli minyak wangi online dan pening tengok perkataan Extrait, EDP, EDT? Panduan pendek ni terangkan semuanya dalam bahasa mudah.",
    sections: (k, pr) => [
      ["jenis", "Extrait de Parfum, EDP dan EDT: apa beza?", `
      <p>Bezanya pada kepekatan minyak wangi dalam botol. Angka di bawah ialah julat biasa dalam industri. Setiap jenama ada formula sendiri.</p>
      <ul>
        <li><strong>Extrait de Parfum</strong> (atau Parfum): paling pekat, biasanya sekitar 20 hingga 40%. Sikit pun dah cukup. Semua <a href="${k("signature")}">MKE Signature</a> ialah Extrait de Parfum 30 ml.</li>
        <li><strong>Eau de Parfum (EDP)</strong>: sekitar 15 hingga 20%. Pilihan biasa untuk pakai hari-hari, contohnya <a href="${pr("noir-prive")}">Noir Privé</a>.</li>
        <li><strong>Eau de Toilette (EDT)</strong>: sekitar 5 hingga 15%. Lebih ringan dan segar, biasanya perlu sembur semula.</li>
      </ul>
      <p>Lagi pekat tak semestinya lagi kuat baunya, tapi biasanya bau lebih dekat dengan kulit dan kekal lebih lama.</p>`],
      ["notes", "Top, heart dan base notes", `
      <p>Bau perfume berubah selepas disembur. <strong>Top notes</strong> ialah bau pertama yang awak hidu, biasanya hilang dalam beberapa minit. <strong>Heart notes</strong> keluar selepas itu dan jadi bau utama. <strong>Base notes</strong> ialah bau yang tinggal paling lama di kulit, seperti kayu, vanila atau musk.</p>
      <p>Sebab tu jangan nilai perfume dari semburan pertama. Tunggu 10 hingga 15 minit dulu.</p>`],
      ["tahan", "Cara pakai perfume supaya bau tahan lebih lama", `
      <ul>
        <li>Sembur lepas mandi, bila kulit masih lembap. Kulit kering cepat hilangkan bau, jadi sapu losyen tanpa bau dulu.</li>
        <li>Sembur kat nadi: pergelangan tangan, leher, belakang telinga dan siku bahagian dalam.</li>
        <li>Jangan gosok pergelangan tangan. Gosok buat top notes cepat hilang.</li>
        <li>2 hingga 3 semburan dah cukup untuk Extrait de Parfum.</li>
        <li>Simpan botol jauh dari panas dan cahaya matahari, contohnya jangan tinggal dalam kereta.</li>
      </ul>`],
      ["pilih", "Macam mana nak pilih perfume online bila tak boleh hidu?", `
      <ul>
        <li>Ikut bau yang awak dah suka. Suka bau manis macam kopi, karamel dan coklat (gourmand)? Mula dengan <a href="${k("cafe")}">Café Collection</a>.</li>
        <li>Cuba saiz kecil dulu. <a href="${pr("tester-set")}">Café Tester Set</a> ada 6 bau × 3 ml, RM39.</li>
        <li>Tanya terus. WhatsApp MKE dan cerita bau yang awak suka atau perfume yang awak pakai sekarang.</li>
      </ul>`],
      ["hadiah", "Perfume untuk hadiah", `
      <p>Kalau tak pasti bau kegemaran orang tu, pilih set. <a href="${pr("mix-match")}">Mix &amp; Match</a> (2 bau Signature, RM85) atau <a href="${pr("scent-bundle")}">3 + 1 Scent Bundle</a> (pilih 4, bayar 3, RM109) bagi dia beberapa pilihan. Tengok semua di <a href="${k("sets")}">Set &amp; combo</a>.</p>`],
    ],
  },
};

const LEGAL = {
  en: {
    "shipping.html": ["Shipping: Fees & Delivery Times | MKE Perfume", "Shipping fees, delivery times to West and East Malaysia, courier and tracking for MKE Perfume orders."],
    "refund.html": ["Refunds & Returns | MKE Perfume", "How to return a damaged, leaking or wrong perfume, change-of-mind rules, and how long refunds take."],
    "terms.html": ["Terms of Sale | MKE Perfume", "MKE Perfume terms of sale: prices, payment, delivery, cancelling an order and your consumer rights in Malaysia."],
    "privacy.html": ["Privacy Policy (PDPA) | MKE Perfume", "MKE Perfume privacy notice under the PDPA 2010: what data we collect, why, who we share it with, your rights and how to delete your data."],
  },
  ms: {
    "shipping.html": ["Penghantaran: Kos Pos & Tempoh | MKE Perfume", "Kos pos, tempoh penghantaran ke Semenanjung, Sabah dan Sarawak, kurier dan tracking untuk pesanan MKE Perfume."],
    "refund.html": ["Pemulangan & Refund | MKE Perfume", "Cara pulangkan perfume yang rosak, bocor atau salah hantar, syarat tukar fikiran, dan berapa lama refund masuk."],
    "terms.html": ["Terma Jualan | MKE Perfume", "Terma jualan MKE Perfume: harga, bayaran, penghantaran, pembatalan pesanan dan hak pengguna di Malaysia."],
    "privacy.html": ["Polisi Privasi (PDPA) | MKE Perfume", "Notis privasi MKE Perfume di bawah PDPA 2010: data yang dikumpul, tujuan, dengan siapa dikongsi, hak anda dan cara padam data."],
  },
};

/* ---------- Build ---------- */
const urls = [];   // { alts: {en, ms}, img: [], pri }
const sitemapAdd = (alts, pri, img = []) => urls.push({ alts, pri, img });

for (const lang of LANGS) {
  const T = load(lang, "").I18N[lang];
  const SL = load(lang, "").SHOP;
  const homePath = PFX[lang];

  /* 1. Product pages */
  for (const p0 of S.products) {
    const alts = { en: PATHS.en.product(p0.id), ms: PATHS.ms.product(p0.id) };
    const file = fileOf(alts[lang]), W = load(lang, rootOf(file)), p = W.SHOP.products.find((x) => x.id === p0.id);
    const C = W.SHOP.collections.find((c) => c.id === p.collection);
    const { title, desc } = productSeo(lang, W, p);
    const url = abs(alts[lang]), sz = p.sizes[0], img = abs(p.img);
    const product = clean({
      "@type": "Product", "@id": url + "#product", name: p.name, url, image: [img], sku: p.id,
      description: strip(W.MKE.views.about(p)),
      brand: { "@type": "Brand", name: "MKE" }, category: `Perfume > ${C.name}`,
      additionalProperty: real(sz.label) ? [{ "@type": "PropertyValue", name: lang === "ms" ? "Saiz" : "Size", value: sz.label }] : undefined,
      offers: {
        "@type": "Offer", url, priceCurrency: "MYR", price: price2(sz.price),
        availability: p.id === "black-bottle" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition", seller: { "@id": ORG_ID },
        shippingDetails: shipping(), hasMerchantReturnPolicy: returnPolicy(),
      },
    });
    const ld = [product, crumbs([[T.home, abs(homePath)], [C.name, abs(PATHS[lang].collection(C.slug))], [p.name, url]]), org];
    const head = seoHead({ lang, title, desc, alts, type: "product", image: img, ld });
    write(file, shell(lang, file, alts[OTHER[lang]], head, W.MKE.views.product(p), `<script>window.PRODUCT_ID = "${p.id}";</script>\n<script src="${rootOf(file)}product.js"></script>\n`));
    if (lang === "en") sitemapAdd(alts, "0.8", [img]);
  }

  /* 2. Collection pages */
  for (const C of SL.collections) {
    const alts = { en: PATHS.en.collection(slugs.en[C.id]), ms: PATHS.ms.collection(slugs.ms[C.id]) };
    const file = fileOf(alts[lang]), W = load(lang, rootOf(file)), M = W.MKE;
    const items = W.SHOP.products.filter((p) => p.collection === C.id);
    const url = abs(alts[lang]);
    const others = SL.collections.filter((x) => x.id !== C.id);
    const main = `
    <nav aria-label="Breadcrumb" class="max-w-7xl mx-auto px-5 md:px-8 pt-6 text-[11px] uppercase tracking-[.18em] text-taupe"><a href="${M.HOME}">${esc(T.home)}</a> / <span class="text-ink">${esc(C.name)}</span></nav>
    <section class="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16">
      <p class="eyebrow">${esc(T.collection)} · ${esc(M.t("n_products", items.length))}</p>
      <h1 class="mt-4 max-w-3xl font-serif text-5xl md:text-6xl leading-[1.02] text-ink">${esc(C.h1)}</h1>
      <div class="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-taupe">${C.intro.map((x) => `<p>${esc(x)}</p>`).join("")}</div>
    </section>
    <section class="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-20" aria-label="${esc(M.t("products_in", C.name))}">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-6">${items.map((p) => M.views.card(p, "h2")).join("")}</div>
    </section>
    <section class="bg-cream-100 border-t border-line">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 grid gap-10 md:grid-cols-2">
        <div><p class="eyebrow">${esc(T.other_collections)}</p>
          <ul class="mt-5 space-y-3">${others.map((o) => `<li><a class="font-serif text-2xl text-ink underline-offset-4 hover:underline" href="${M.curl(o.id)}">${esc(o.name)}</a><span class="block text-sm text-taupe">${esc(o.line)}</span></li>`).join("")}</ul></div>
        <div><p class="eyebrow">${esc(T.new_to_perfume)}</p>
          <p class="mt-5 text-[15px] leading-relaxed text-taupe">${esc(T.guide_teaser)}</p>
          <a href="${M.lu(M.PATHS.guide)}" class="mt-5 inline-block text-[11px] uppercase tracking-[.2em] text-ink border-b border-ink pb-1">${esc(T.read_guide)}</a></div>
      </div>
    </section>`;
    const ld = [
      { "@type": "CollectionPage", "@id": url, name: C.h1, url, description: C.desc, inLanguage: inLang(lang), isPartOf: { "@id": abs(homePath) + "#website" },
        mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(PATHS[lang].product(p.id)), name: p.name })) } },
      crumbs([[T.home, abs(homePath)], [C.name, url]]), website(lang), org,
    ];
    write(file, shell(lang, file, alts[OTHER[lang]], seoHead({ lang, title: C.title, desc: C.desc, alts, image: abs(items[0].img), ld }), main));
    if (lang === "en") sitemapAdd(alts, "0.9");
  }

  /* 3. Perfume guide */
  {
    const G = GUIDE[lang], alts = { en: PATHS.en.guide, ms: PATHS.ms.guide };
    const file = fileOf(alts[lang]), W = load(lang, rootOf(file)), M = W.MKE, url = abs(alts[lang]);
    const k = (id) => M.curl(id), pr = (id) => M.purl(M.product(id));
    const main = `
    <nav aria-label="Breadcrumb" class="max-w-3xl mx-auto px-5 md:px-8 pt-6 text-[11px] uppercase tracking-[.18em] text-taupe"><a href="${M.HOME}">${esc(T.home)}</a> / <span class="text-ink">${esc(T.nav_guide)}</span></nav>
    <article class="max-w-3xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-24">
      <p class="eyebrow">${esc(G.eyebrow)}</p>
      <h1 class="mt-3 font-serif text-5xl md:text-6xl leading-[1.02] text-ink">${esc(G.h1)}</h1>
      <p class="mt-5 text-sm text-taupe">${esc(G.by)}</p>
      <div class="legal">
      <p>${esc(G.lead)}</p>
      ${G.sections(k, pr).map(([id, h, body]) => `<h2 id="${id}">${esc(h)}</h2>${body}`).join("\n      ")}
      </div>
      <div class="mt-14 flex flex-wrap gap-3"><a href="${k("signature")}" class="btn-dark">MKE Signature</a><a href="${k("cafe")}" class="btn-line">Café Collection</a></div>
    </article>`;
    const ld = [
      { "@type": "Article", "@id": url + "#article", headline: G.h1, description: G.desc, inLanguage: inLang(lang), url,
        image: abs(SEO.ogImage), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, datePublished: TODAY, dateModified: TODAY, mainEntityOfPage: url },
      crumbs([[T.home, abs(homePath)], [T.nav_guide, url]]), org,
    ];
    write(file, shell(lang, file, alts[OTHER[lang]], seoHead({ lang, title: G.title, desc: G.desc, alts, type: "article", ld }), main));
    if (lang === "en") sitemapAdd(alts, "0.6");
  }

  /* 4. Home */
  {
    const alts = { en: "", ms: "ms/" }, file = fileOf(alts[lang]), W = load(lang, rootOf(file)), M = W.MKE;
    const faq = M.views.faq();
    const nSig = W.SHOP.products.filter((p) => p.collection === "signature").length;
    const ld = [
      org, website(lang),
      { "@type": "ItemList", name: S.brandFull, itemListElement: W.SHOP.collections.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(PATHS[lang].collection(c.slug)), name: c.name })) },
      { "@type": "FAQPage", inLanguage: inLang(lang), mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
    ];
    let h = fill(read("tools/pages/index.html"), lang, file, alts[OTHER[lang]]);
    h = setSeo(h, seoHead({ lang, title: T.meta_home_title, desc: cut(T.meta_home_desc(nSig), 160), alts, ld }));
    h = setPre(h, "grid", W.SHOP.products.map((p) => M.views.card(p)).join(""));
    h = setPre(h, "faq", M.views.faqHTML());
    write(file, h);
    if (lang === "en") sitemapAdd(alts, "1.0", [abs(SEO.ogImage)]);
  }

  /* 5. Checkout (never indexed) */
  {
    const alts = { en: "checkout.html", ms: "ms/checkout.html" }, file = alts[lang];
    const h = fill(read("tools/pages/checkout.html"), lang, file, alts[OTHER[lang]]);
    write(file, setSeo(h, seoHead({ lang, title: T.meta_checkout_title, desc: T.meta_checkout_desc, alts, noindex: true })));
  }

  /* 6. Policy pages (text written by tools/build_legal.py) */
  for (const [f, [title, desc]] of Object.entries(LEGAL[lang])) {
    const alts = { en: f, ms: "ms/" + f }, file = alts[lang];
    write(file, setSeo(read(file), seoHead({ lang, title, desc, alts })));
    if (lang === "en") sitemapAdd(alts, "0.3");
  }
}

/* ---------- sitemap.xml and robots.txt ---------- */
const entry = (loc, x) => `  <url><loc>${abs(loc)}</loc><lastmod>${TODAY}</lastmod><priority>${x.pri}</priority>`
  + LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(x.alts[l])}"/>`).join("")
  + `<xhtml:link rel="alternate" hreflang="x-default" href="${abs(x.alts.en)}"/>`
  + x.img.map((i) => `<image:image><image:loc>${i}</image:loc></image:image>`).join("") + "</url>";
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.flatMap((x) => LANGS.map((l) => entry(x.alts[l], x))).join("\n")}
</urlset>
`);
const base = new URL(SITE).pathname;
write("robots.txt", `# MKE Perfume. For the real domain (a GitHub Pages project site does not read robots.txt in a subfolder).
User-agent: *
Disallow: ${base}checkout.html
Disallow: ${base}ms/checkout.html
Allow: ${base}

Sitemap: ${SITE}sitemap.xml
`);

console.log(`Build: ${S.products.length} products, ${S.collections.length} collections, guide, home, checkout, 4 policy pages, in ${LANGS.join(" + ")}. ${urls.length * LANGS.length} URLs in the sitemap. indexable=${SEO.indexable}`);
