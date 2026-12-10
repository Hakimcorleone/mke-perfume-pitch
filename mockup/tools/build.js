/* =========================================================
   tools/build.js: bina halaman SEO dari data.js.
   Jalankan dari folder mockup:  npm run build   (node, tiada package luar)

   Apa yang dibuat:
   - produk/<id>/index.html     satu halaman untuk setiap produk (HTML dah siap, Google terus nampak)
   - koleksi/<slug>/index.html  satu halaman untuk setiap koleksi
   - panduan/index.html         panduan perfume (Extrait vs EDP vs EDT, cara pakai)
   - index.html                 isi grid produk + FAQ, dan blok SEO dalam <head>
   - blok SEO (<!--seo-->) dalam checkout.html dan halaman polisi
   - sitemap.xml dan robots.txt

   Setiap halaman dapat: title & meta description BM, canonical, Open Graph,
   dan data berstruktur JSON-LD (Product + Offer MYR, BreadcrumbList,
   OnlineStore, WebSite, ItemList, FAQPage, Article).
   Tiada rating atau review palsu: AggregateRating sengaja tak dimasukkan.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DIR = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(DIR, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(DIR, f)), { recursive: true }); fs.writeFileSync(path.join(DIR, f), s); };
const TODAY = new Date().toISOString().slice(0, 10);

/* Jalankan data.js + app.js dalam node, sekali untuk setiap kedalaman folder */
const ctxs = {};
function load(root) {
  if (ctxs[root]) return ctxs[root];
  const window = { ROOT: root };
  const ctx = vm.createContext({ window, console });
  vm.runInContext(read("data.js"), ctx);
  vm.runInContext(read("app.js"), ctx);
  return (ctxs[root] = window);
}
const W0 = load("");
const S = W0.SHOP;
const SEO = S.seo;
const SITE = SEO.site.replace(/\/?$/, "/");
const abs = (p) => SITE + p.replace(/^\.\//, "").replace(/^\.$/, "");
const real = (v) => (v && !/\[|\]/.test(String(v)) ? v : undefined);   // buang placeholder [..] dari schema
const clean = (o) => JSON.parse(JSON.stringify(o));                    // buang field undefined
const esc = W0.MKE.esc;
const strip = (h) => String(h).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const cut = (t, n = 158) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,.;:]$/, "") + "…");
const col = (id) => S.collections.find((c) => c.id === id);
const price2 = (n) => n.toFixed(2);

/* ---------- Schema bersama ---------- */
const ORG_ID = SITE + "#kedai";
const org = clean({
  "@type": "OnlineStore", "@id": ORG_ID, name: S.brandFull, url: SITE,
  legalName: real(S.business.name), email: real(S.business.email), telephone: real(S.business.phone),
  logo: abs(SEO.ogImage), image: abs(SEO.ogImage),
  address: real(S.business.address) ? { "@type": "PostalAddress", streetAddress: S.business.address, addressCountry: "MY" } : undefined,
  sameAs: (SEO.sameAs || []).filter(real),
  currenciesAccepted: "MYR", paymentAccepted: "FPX, DuitNow QR, Touch 'n Go eWallet, GrabPay, Visa, Mastercard",
  areaServed: { "@type": "Country", name: "Malaysia" },
});
const website = { "@type": "WebSite", "@id": SITE + "#laman", name: S.brandFull, url: SITE, inLanguage: "ms-MY", publisher: { "@id": ORG_ID } };
const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: url })) });
const returnPolicy = () => {
  const d = parseInt(real(S.returnDays), 10);
  return d ? { "@type": "MerchantReturnPolicy", applicableCountry: "MY", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: d, returnMethod: "https://schema.org/ReturnByMail" } : undefined;
};
const shipping = () => typeof S.shippingFee === "number" ? { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: price2(S.shippingFee), currency: "MYR" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "MY" } } : undefined;

/* ---------- <head> SEO ---------- */
function seoHead({ title, desc, url, type = "website", image, ld, noindex }) {
  const robots = noindex || !SEO.indexable ? "noindex" : "index, follow, max-image-preview:large";
  const img = image || abs(SEO.ogImage);
  return `<!--seo-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta property="og:site_name" content="${esc(S.brandFull)}">
<meta property="og:locale" content="ms_MY">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
${ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c")}</script>\n` : ""}<!--/seo-->`;
}
const setSeo = (html, block) => html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, block);
const setPre = (html, key, inner) => html.replace(new RegExp(`<!--pre:${key}-->[\\s\\S]*?<!--/pre:${key}-->`), `<!--pre:${key}-->${inner}<!--/pre:${key}-->`);

/* ---------- Halaman kosong untuk produk/koleksi/panduan ---------- */
function shell(root, head, main, scripts = "") {
  return `<!doctype html>
<html lang="ms">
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
<!-- Dibina oleh tools/build.js dari data.js. Jangan edit fail ni terus: edit data.js, lepas tu npm run build. -->
<a href="#page" class="sr-only-focusable fixed left-4 top-4 z-[95] bg-ink text-cream-50 px-4 py-3 text-[11px] uppercase tracking-[.2em]">Terus ke kandungan</a>
<div id="header"></div>
<main id="page">${main}</main>
<div id="footer"></div>
<script>window.ROOT = "${root}";</script>
<script src="${root}data.js"></script>
<script src="${root}app.js"></script>
${scripts}</body>
</html>
`;
}

/* ---------- Teks SEO untuk setiap produk ---------- */
const TITLES = {
  "mix-match": "Mix & Match Set: Pilih 2 Perfume RM85 | MKE Perfume",
  "scent-bundle": "3 + 1 Scent Bundle: Beli 3 Perfume Percuma 1 | MKE Perfume",
  "tester-set": "Café Tester Set 6 × 3ml, Cuba Semua Bau RM39 | MKE Perfume",
  "noir-prive": "Noir Privé Eau de Parfum 15ml | MKE Perfume",
  "raudhah-al-madinah": "Raudhah Al Madinah Parfum | MKE Perfume",
  "black-bottle": "MKE Signature Botol Hitam, Last Stock | MKE Perfume",
};
function productSeo(p) {
  const sz = p.sizes[0], C = col(p.collection);
  const pr = `RM${sz.price}${sz.was ? ` (harga biasa RM${sz.was})` : ""}`;
  let title, desc;
  if (p.collection === "signature") {
    title = `${p.name} Extrait de Parfum 30ml | MKE Perfume`;
    desc = `Beli ${p.name} MKE Signature, minyak wangi Extrait de Parfum 30 ml${p.gender === "lelaki" ? " untuk lelaki" : ""}. ${pr}. Combo 2 botol RM85. Pos seluruh Malaysia.`;
  } else if (p.collection === "cafe") {
    title = `${p.name} | Café Collection MKE Perfume`;
    desc = `${p.name} dari Café Collection by MKE Artistry, perfume manis gaya kedai kopi. ${pr}. Cuba 6 bau dengan Café Tester Set RM39. Pos seluruh Malaysia.`;
  } else {
    title = TITLES[p.id] || `${p.name} | MKE Perfume`;
    desc = `${strip(W0.MKE.views.about(p))} ${pr}. Beli online di MKE Perfume, pos seluruh Malaysia.`;
  }
  return { title, desc: cut(desc), C };
}

/* ---------- 1. Halaman produk ---------- */
const urls = [];
const W2 = load("../../");
for (const p of S.products) {
  const { title, desc, C } = productSeo(p);
  const url = abs(`produk/${p.id}/`), sz = p.sizes[0], img = abs(p.img);
  const product = clean({
    "@type": "Product", "@id": url + "#produk", name: p.name, url, image: [img], sku: p.id,
    description: strip(W0.MKE.views.about(p)),
    brand: { "@type": "Brand", name: "MKE" }, category: `Perfume > ${C.name}`,
    additionalProperty: real(sz.label) ? [{ "@type": "PropertyValue", name: "Saiz", value: sz.label }] : undefined,
    offers: {
      "@type": "Offer", url, priceCurrency: "MYR", price: price2(sz.price),
      availability: p.id === "black-bottle" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition", seller: { "@id": ORG_ID },
      shippingDetails: shipping(), hasMerchantReturnPolicy: returnPolicy(),
    },
  });
  const ld = [product, crumbs([["Utama", SITE], [C.name, abs(`koleksi/${C.slug}/`)], [p.name, url]]), org];
  const head = seoHead({ title, desc, url, type: "product", image: img, ld });
  const main = W2.MKE.views.product(p);
  write(`produk/${p.id}/index.html`, shell("../../", head, main, `<script>window.PRODUCT_ID = "${p.id}";</script>\n<script src="../../product.js"></script>\n`));
  urls.push({ loc: url, img: [img], pri: "0.8" });
}

/* ---------- 2. Halaman koleksi ---------- */
for (const C of S.collections) {
  const items = S.products.filter((p) => p.collection === C.id);
  const url = abs(`koleksi/${C.slug}/`);
  const others = S.collections.filter((x) => x.id !== C.id);
  const main = `
    <nav aria-label="Breadcrumb" class="max-w-7xl mx-auto px-5 md:px-8 pt-6 text-[11px] uppercase tracking-[.18em] text-taupe"><a href="../../">Utama</a> / <span class="text-ink">${esc(C.name)}</span></nav>
    <section class="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16">
      <p class="eyebrow">Koleksi · ${items.length} produk</p>
      <h1 class="mt-4 max-w-3xl font-serif text-5xl md:text-6xl leading-[1.02] text-ink">${esc(C.h1)}</h1>
      <div class="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-taupe">${C.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    </section>
    <section class="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-20" aria-label="Produk ${esc(C.name)}">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-6">${items.map((p) => W2.MKE.views.card(p, "h2")).join("")}</div>
    </section>
    <section class="bg-cream-100 border-t border-line">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 grid gap-10 md:grid-cols-2">
        <div><p class="eyebrow">Koleksi lain</p>
          <ul class="mt-5 space-y-3">${others.map((o) => `<li><a class="font-serif text-2xl text-ink underline-offset-4 hover:underline" href="../${o.slug}/">${esc(o.name)}</a><span class="block text-sm text-taupe">${esc(o.line)}</span></li>`).join("")}</ul></div>
        <div><p class="eyebrow">Baru nak kenal perfume?</p>
          <p class="mt-5 text-[15px] leading-relaxed text-taupe">Beza Extrait de Parfum, EDP dan EDT, dan cara pakai supaya bau tahan lebih lama.</p>
          <a href="../../panduan/" class="mt-5 inline-block text-[11px] uppercase tracking-[.2em] text-ink border-b border-ink pb-1">Baca panduan perfume</a></div>
      </div>
    </section>`;
  const ld = [
    { "@type": "CollectionPage", "@id": url, name: C.h1, url, description: C.desc, inLanguage: "ms-MY", isPartOf: { "@id": SITE + "#laman" },
      mainEntity: { "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`produk/${p.id}/`), name: p.name })) } },
    crumbs([["Utama", SITE], [C.name, url]]), website, org,
  ];
  write(`koleksi/${C.slug}/index.html`, shell("../../", seoHead({ title: C.title, desc: C.desc, url, image: abs(items[0].img), ld }), main));
  urls.push({ loc: url, img: [], pri: "0.9" });
}

/* ---------- 3. Panduan perfume ---------- */
{
  const W1 = load("../");
  const url = abs("panduan/");
  const sec = (id, h, body) => `<h2 id="${id}">${h}</h2>${body}`;
  const k = (id) => `../koleksi/${col(id).slug}/`;
  const title = "Panduan Perfume: Extrait vs EDP vs EDT & Cara Pakai | MKE";
  const desc = "Apa beza Extrait de Parfum, EDP dan EDT? Apa itu top, heart dan base notes? Tips pakai minyak wangi supaya bau tahan lebih lama, dan cara pilih perfume online.";
  const main = `
    <nav aria-label="Breadcrumb" class="max-w-3xl mx-auto px-5 md:px-8 pt-6 text-[11px] uppercase tracking-[.18em] text-taupe"><a href="../">Utama</a> / <span class="text-ink">Panduan perfume</span></nav>
    <article class="max-w-3xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-24">
      <p class="eyebrow">Panduan</p>
      <h1 class="mt-3 font-serif text-5xl md:text-6xl leading-[1.02] text-ink">Panduan perfume: Extrait, EDP, EDT dan cara pakai supaya bau tahan lebih lama</h1>
      <p class="mt-5 text-sm text-taupe">Oleh MKE Perfume · [Disemak oleh MKE sebelum launch]</p>
      <div class="legal">
      <p>Baru nak beli minyak wangi online dan pening tengok perkataan Extrait, EDP, EDT? Panduan pendek ni terangkan semuanya dalam bahasa mudah.</p>
      ${sec("jenis", "Extrait de Parfum, EDP dan EDT: apa beza?", `
      <p>Bezanya pada kepekatan minyak wangi dalam botol. Angka di bawah ialah julat biasa dalam industri. Setiap jenama ada formula sendiri.</p>
      <ul>
        <li><strong>Extrait de Parfum</strong> (atau Parfum): paling pekat, biasanya sekitar 20 hingga 40%. Sikit pun dah cukup. Semua <a href="${k("signature")}">MKE Signature</a> ialah Extrait de Parfum 30 ml.</li>
        <li><strong>Eau de Parfum (EDP)</strong>: sekitar 15 hingga 20%. Pilihan biasa untuk pakai hari-hari, contohnya <a href="../produk/noir-prive/">Noir Privé</a>.</li>
        <li><strong>Eau de Toilette (EDT)</strong>: sekitar 5 hingga 15%. Lebih ringan dan segar, biasanya perlu sembur semula.</li>
      </ul>
      <p>Lagi pekat tak semestinya lagi kuat baunya, tapi biasanya bau lebih dekat dengan kulit dan kekal lebih lama.</p>`)}
      ${sec("notes", "Top, heart dan base notes", `
      <p>Bau perfume berubah selepas disembur. <strong>Top notes</strong> ialah bau pertama yang awak hidu, biasanya hilang dalam beberapa minit. <strong>Heart notes</strong> keluar selepas itu dan jadi bau utama. <strong>Base notes</strong> ialah bau yang tinggal paling lama di kulit, seperti kayu, vanila atau musk.</p>
      <p>Sebab tu jangan nilai perfume dari semburan pertama. Tunggu 10 hingga 15 minit dulu.</p>`)}
      ${sec("tahan", "Cara pakai perfume supaya bau tahan lebih lama", `
      <ul>
        <li>Sembur lepas mandi, bila kulit masih lembap. Kulit kering cepat hilangkan bau, jadi sapu losyen tanpa bau dulu.</li>
        <li>Sembur kat nadi: pergelangan tangan, leher, belakang telinga dan siku bahagian dalam.</li>
        <li>Jangan gosok pergelangan tangan. Gosok buat top notes cepat hilang.</li>
        <li>2 hingga 3 semburan dah cukup untuk Extrait de Parfum.</li>
        <li>Simpan botol jauh dari panas dan cahaya matahari, contohnya jangan tinggal dalam kereta.</li>
      </ul>`)}
      ${sec("pilih", "Macam mana nak pilih perfume online bila tak boleh hidu?", `
      <ul>
        <li>Ikut bau yang awak dah suka. Suka bau manis macam kopi, karamel dan coklat (gourmand)? Mula dengan <a href="${k("cafe")}">Café Collection</a>.</li>
        <li>Cuba saiz kecil dulu. <a href="../produk/tester-set/">Café Tester Set</a> ada 6 bau × 3 ml, RM39.</li>
        <li>Tanya terus. WhatsApp MKE dan cerita bau yang awak suka atau perfume yang awak pakai sekarang.</li>
      </ul>`)}
      ${sec("hadiah", "Perfume untuk hadiah", `
      <p>Kalau tak pasti bau kegemaran orang tu, pilih set. <a href="../produk/mix-match/">Mix &amp; Match</a> (2 bau Signature, RM85) atau <a href="../produk/scent-bundle/">3 + 1 Scent Bundle</a> (pilih 4, bayar 3, RM109) bagi dia beberapa pilihan. Tengok semua di <a href="${k("sets")}">Set &amp; combo</a>.</p>`)}
      </div>
      <div class="mt-14 flex flex-wrap gap-3"><a href="${k("signature")}" class="btn-dark">MKE Signature</a><a href="${k("cafe")}" class="btn-line">Café Collection</a></div>
    </article>`;
  const ld = [
    { "@type": "Article", "@id": url + "#artikel", headline: "Panduan perfume: Extrait, EDP, EDT dan cara pakai supaya bau tahan lebih lama", description: desc, inLanguage: "ms-MY", url,
      image: abs(SEO.ogImage), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, datePublished: TODAY, dateModified: TODAY, mainEntityOfPage: url },
    crumbs([["Utama", SITE], ["Panduan perfume", url]]), org,
  ];
  write("panduan/index.html", shell("../", seoHead({ title, desc, url, type: "article", ld }), main));
  urls.push({ loc: url, img: [], pri: "0.6" });
  void W1;
}

/* ---------- 4. Halaman utama ---------- */
{
  let h = read("index.html");
  const faq = W0.MKE.views.faq();
  const title = "MKE Perfume | Minyak Wangi Extrait de Parfum Malaysia";
  const desc = cut(`Minyak wangi MKE: ${S.products.filter((p) => p.collection === "signature").length} bau Extrait de Parfum 30 ml RM45, Café Collection by MKE Artistry, combo 2 botol RM85. Bayar FPX, DuitNow QR. Pos seluruh Malaysia.`, 160);
  const ld = [
    org, website,
    { "@type": "ItemList", name: "Koleksi MKE Perfume", itemListElement: S.collections.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`koleksi/${c.slug}/`), name: c.name })) },
    { "@type": "FAQPage", inLanguage: "ms-MY", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: strip(a) } })) },
  ];
  h = setSeo(h, seoHead({ title, desc, url: SITE, ld }));
  h = setPre(h, "grid", S.products.map((p) => W0.MKE.views.card(p)).join(""));
  h = setPre(h, "faq", W0.MKE.views.faqHTML());
  write("index.html", h);
  urls.unshift({ loc: SITE, img: [abs(SEO.ogImage)], pri: "1.0" });
}

/* ---------- 5. Checkout dan halaman polisi ---------- */
const PAGES = {
  "checkout.html": ["Checkout · MKE Perfume", "Checkout MKE Perfume: semak pesanan, kos pos dan jumlah, kemudian bayar dengan FPX, DuitNow QR atau e-wallet.", true],
  "shipping.html": ["Penghantaran: Kos Pos & Tempoh | MKE Perfume", "Kos pos, tempoh penghantaran ke Semenanjung, Sabah dan Sarawak, kurier dan tracking untuk pesanan MKE Perfume."],
  "refund.html": ["Pemulangan & Refund | MKE Perfume", "Cara pulangkan perfume yang rosak, bocor atau salah hantar, syarat tukar fikiran, dan berapa lama refund masuk."],
  "terms.html": ["Terma Jualan | MKE Perfume", "Terma jualan MKE Perfume: harga, bayaran, penghantaran, pembatalan pesanan dan hak pengguna di Malaysia."],
  "privacy.html": ["Polisi Privasi (PDPA) | MKE Perfume", "Notis privasi MKE Perfume di bawah PDPA 2010: data yang dikumpul, tujuan, dengan siapa dikongsi, hak anda dan cara padam data."],
};
for (const [f, [title, desc, noindex]] of Object.entries(PAGES)) {
  const url = abs(f);
  write(f, setSeo(read(f), seoHead({ title, desc, url, noindex })));
  if (!noindex) urls.push({ loc: url, img: [], pri: "0.3" });
}

/* ---------- 6. sitemap.xml dan robots.txt ---------- */
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((x) => `  <url><loc>${x.loc}</loc><lastmod>${TODAY}</lastmod><priority>${x.pri}</priority>${x.img.map((i) => `<image:image><image:loc>${i}</image:loc></image:image>`).join("")}</url>`).join("\n")}
</urlset>
`);
const base = new URL(SITE).pathname;
write("robots.txt", `# MKE Perfume. Fail ni untuk domain sebenar (GitHub Pages project site tak baca robots.txt dalam subfolder).
User-agent: *
Disallow: ${base}checkout.html
Allow: ${base}

Sitemap: ${SITE}sitemap.xml
`);

console.log(`SEO build: ${S.products.length} produk, ${S.collections.length} koleksi, 1 panduan, ${urls.length} URL dalam sitemap. indexable=${SEO.indexable}`);
