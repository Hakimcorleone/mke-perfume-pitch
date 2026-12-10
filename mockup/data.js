/* =========================================================
   data.js: edit the store here.
   Products, photos and prices come from MKE's TikTok Shop (Dec 2026).
   Text that differs by language is written as { en: "...", ms: "..." }.
   English is the main language; Malay pages live under ms/.
   After any change here, run inside mockup/:  npm run build
   Prices are the shop's own prices (the RM45 / RM55 on the photos),
   not TikTok campaign prices such as RM44.99.
   Photos are cropped from TikTok screenshots: swap for MKE's
   full-size photos in img/products/ before launch.
   price: number in RM. was: the normal price, shown crossed out.
   ========================================================= */
const IMG = (id, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
window.SHOP = {
  brand: "MKE",
  brandFull: "MKE Perfume",

  /* SEO. The demo is noindex so Google does not list a store with a fake checkout.
     At launch: set site to MKE's domain and indexable to true, then npm run build. */
  seo: {
    site: "https://hakimcorleone.github.io/mke-perfume-pitch/mockup/",
    indexable: false,
    ogImage: "img/products/cafe-collection.jpg",
    sameAs: ["[TikTok URL]", "[Instagram URL]"],   // MKE's social accounts, for the Organization schema
  },
  whatsapp: "60123456789",                 // mock number
  freeShipping: { en: "Free delivery above RM [XX] in West Malaysia", ms: "Free pos atas RM [XX] untuk Semenanjung" },
  shipping: "RM [SHIPPING]",
  shippingFee: null,                       // set a number (e.g. 8) to show real totals
  deliveryDays: { en: "[X] working days", ms: "[X] hari bekerja" },
  returnDays: "[7]",                       // return window in days, owner to confirm

  /* Business details shown in the footer and legal pages.
     Required by the Consumer Protection (Electronic Trade Transactions) Regulations 2012. */
  business: {
    name: "[Registered business name]",
    ssm: "[SSM no.]",
    address: "[Business address, postcode, city, state]",
    phone: "[Phone]",
    email: "[hello@site]",
  },

  images: {
    hero: IMG("photo-1563241527-3004b7be0ffd", 1600),   // soft bouquet
    story: IMG("photo-1518895949257-7621c3c786d7", 1400), // rose in glass
    notes: IMG("photo-1527061011665-3652c757a4d4", 1200), // peony
  },

  collections: [
    { id: "signature", slug: { en: "mke-signature", ms: "mke-signature" }, name: "MKE Signature", short: "Signature",
      line: { en: "Extrait de Parfum in 30 ml. Rich, with stamp-style labels, 26 scents to choose from.",
              ms: "Extrait de Parfum 30 ml. Pekat, label gaya setem, 26 bau nak pilih." },
      h1: { en: "MKE Signature: Extrait de Parfum perfume, 30 ml", ms: "MKE Signature: perfume Extrait de Parfum 30 ml" },
      title: { en: "MKE Signature Extrait de Parfum 30ml | Perfume from RM45", ms: "MKE Signature Extrait de Parfum 30ml | Perfume Pekat RM45" },
      desc: { en: "26 MKE Signature scents in Extrait de Parfum 30 ml, RM45 each. Perfume for men and women with stamp-style labels. Any 2 for RM85. Delivery across Malaysia.",
              ms: "26 bau MKE Signature Extrait de Parfum 30 ml, RM45 sebotol. Perfume lelaki dan perempuan, label gaya setem. Combo 2 botol RM85. Pos seluruh Malaysia." },
      intro: { en: ["MKE Signature is MKE's Extrait de Parfum collection. Extrait is the most concentrated type of perfume, usually stronger than EDP and EDT, so a little goes a long way, and it usually stays on skin longer than an EDT.",
                    "Every 30 ml bottle has its own stamp-style label, made for everyday wear or as a gift. Want to save? Take Mix & Match, any 2 bottles for RM85, or the 3 + 1 Scent Bundle: buy 3, get 1 free."],
               ms: ["MKE Signature ialah koleksi Extrait de Parfum MKE. Extrait ialah jenis perfume paling pekat, biasanya lebih pekat dari EDP dan EDT, jadi sikit pun dah cukup, dan biasanya kekal lebih lama di kulit berbanding EDT.",
                    "Setiap botol 30 ml ada label gaya setem sendiri, sesuai untuk pakai hari-hari atau buat hadiah. Nak lebih jimat? Ambil Mix & Match 2 botol RM85, atau 3 + 1 Scent Bundle, beli 3 percuma 1."] } },
    { id: "cafe", slug: { en: "cafe-collection", ms: "cafe-collection" }, name: "Café Collection", short: "Café",
      line: { en: "From MKE Artistry. Scents inspired by the coffee shop: mocha, caramel, chocolate.",
              ms: "Dari MKE Artistry. Bau yang diinspirasi kedai kopi: mocha, karamel, coklat." },
      h1: { en: "Café Collection: coffee and sweet perfumes", ms: "Café Collection: perfume bau kopi dan manis" },
      title: { en: "Café Collection: Coffee & Sweet Perfumes | MKE Perfume", ms: "Café Collection: Perfume Bau Kopi & Manis | MKE Perfume" },
      desc: { en: "Café Collection by MKE Artistry: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse, Velour Mocha. From RM7. Tester set of all 6 for RM39.",
              ms: "Café Collection by MKE Artistry: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse, Velour Mocha. Dari RM7. Tester set 6 bau RM39." },
      intro: { en: ["The Café Collection from MKE Artistry has 6 scents named after the coffee shop: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse and Velour Mocha. For people who love sweet, warm (gourmand) perfumes.",
                    "Not sure which one? Try all 6 first with the Café Tester Set, 6 × 3 ml, RM39."],
               ms: ["Café Collection dari MKE Artistry ada 6 bau yang namanya diambil dari kedai kopi: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse dan Velour Mocha. Untuk yang suka perfume manis dan hangat (gourmand).",
                    "Tak pasti nak pilih yang mana? Cuba semua 6 bau dulu dengan Café Tester Set, 6 × 3 ml, RM39."] } },
    { id: "sets", slug: { en: "gift-sets", ms: "set-combo" }, name: { en: "Bundles & sets", ms: "Set & combo" }, short: { en: "Sets", ms: "Set" },
      line: { en: "Mix your own Signature set, or try every Café scent first with the tester set.",
              ms: "Mix sendiri set Signature, atau cuba semua bau Café dulu dengan tester set." },
      h1: { en: "Perfume gift sets and bundles", ms: "Set perfume & combo hadiah" },
      title: { en: "Perfume Gift Sets & Bundles | Mix & Match, 3+1 | MKE Perfume", ms: "Set Perfume & Combo Hadiah | Mix & Match, 3+1 | MKE Perfume" },
      desc: { en: "MKE perfume bundles: Mix & Match any 2 Signature scents RM85, 3 + 1 Scent Bundle RM109, Café Tester Set 6 × 3 ml RM39. Made for gifting.",
              ms: "Combo perfume MKE: Mix & Match pilih 2 bau Signature RM85, 3 + 1 Scent Bundle RM109, Café Tester Set 6 × 3 ml RM39. Sesuai untuk hadiah." },
      intro: { en: ["For yourself or as a gift, a bundle costs less. Mix & Match: any 2 MKE Signature scents in 30 ml, RM85. 3 + 1 Scent Bundle: choose 4 scents and pay for 3, RM109.",
                    "New to MKE? The Café Tester Set lets you try all 6 Café Collection scents in 3 ml bottles before you buy a full size."],
               ms: ["Nak beli untuk diri sendiri atau buat hadiah, combo lagi jimat. Mix & Match: pilih mana-mana 2 bau MKE Signature 30 ml, RM85. 3 + 1 Scent Bundle: pilih 4 bau, bayar 3 je, RM109.",
                    "Baru nak kenal MKE? Café Tester Set bagi awak cuba 6 bau Café Collection dalam botol 3 ml sebelum beli saiz penuh."] } },
    { id: "more", slug: { en: "more-from-mke", ms: "lain-lain" }, name: { en: "More from MKE", ms: "Lagi dari MKE" }, short: { en: "More", ms: "Lain-lain" },
      line: { en: "Noir Privé, Raudhah Al Madinah and last-stock bottles.", ms: "Noir Privé, Raudhah Al Madinah dan botol last stock." },
      h1: { en: "More from MKE Perfume", ms: "Lagi dari MKE Perfume" },
      title: { en: "Noir Privé, Raudhah Al Madinah & Last Stock | MKE Perfume", ms: "Noir Privé, Raudhah Al Madinah & Last Stock | MKE Perfume" },
      desc: { en: "Noir Privé Eau de Parfum 15 ml RM25, Raudhah Al Madinah Parfum RM19 and the MKE Signature black bottle, last stock, RM29. Shop online, delivery across Malaysia.",
              ms: "Noir Privé Eau de Parfum 15 ml RM25, Raudhah Al Madinah Parfum RM19 dan MKE Signature botol hitam last stock RM29. Beli online, pos seluruh Malaysia." },
      intro: { en: ["Besides Signature and the Café Collection, MKE makes Noir Privé (Eau de Parfum in an easy-to-carry 15 ml) and Raudhah Al Madinah Parfum.",
                    "There is also the MKE Signature black bottle: the original formula, in limited stock. When it is gone, it is gone."],
               ms: ["Selain Signature dan Café Collection, MKE ada Noir Privé (Eau de Parfum 15 ml, saiz senang bawa) dan Raudhah Al Madinah Parfum.",
                    "Ada juga MKE Signature versi botol hitam, formula asal, stok terhad. Bila habis, habislah."] } },
  ],

  products: [],   // filled below
  bundlePool: "signature",   // bundles are built from these scents
  payments: [
    { id: "fpx", name: "FPX Online Banking", sub: { en: "Maybank2u, CIMB Clicks, Bank Islam and more", ms: "Maybank2u, CIMB Clicks, Bank Islam dan lain-lain" } },
    { id: "duitnow", name: "DuitNow QR", sub: { en: "Scan with any banking or e-wallet app", ms: "Imbas guna mana-mana app bank atau e-wallet" } },
    { id: "tng", name: "Touch 'n Go eWallet", sub: { en: "Pay in the TNG app", ms: "Bayar dalam app TNG" } },
    { id: "grab", name: "GrabPay", sub: { en: "Pay in the Grab app", ms: "Bayar dalam app Grab" } },
    { id: "card", name: { en: "Credit / Debit Card", ms: "Kad kredit / debit" }, sub: "Visa, Mastercard" },
  ],
  banks: ["Maybank2u", "CIMB Clicks", "Public Bank", "RHB Now", "Bank Islam", "Hong Leong Connect", "AmOnline", "BSN", "Bank Rakyat", "Affin"],
};

/* ---------- Catalogue ---------- */
(function () {
  const P = window.SHOP.products;
  const img = (id) => `img/products/${id}.jpg`;
  const sig = ["Myself", "Talisman Extrait", "Smoking Hot", "Tiléa", "Noir Xtreme", "Valaya", "Bianca Latte", "Ganemade",
    "Bougie Marshmallow", "Hibiscus Mahadjad", "DHI", "Wild Vetiver", "Man Ultra", "Spice Xtreme", "Grand Eve", "De Beau Le Parfum",
    "Man Essence", "Most Wanted", "Man Le Parfum", "Aqua Profumo", "Hacivad", "Absolutely You", "Man Elixir", "Symphonie",
    "Savage Elixir", "Absolu Aventure"];
  const slug = (n) => n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  sig.forEach((name) => P.push({ id: slug(name), name, collection: "signature", type: "Extrait de Parfum",
    gender: /^Man /.test(name) ? "men" : "", sizes: [{ id: "30", label: "30 ml", price: 45, was: 55 }], img: img(slug(name)) }));

  ["Morning Brew", "Café Chocolat", "Dark Mocha", "Roasted Caramel", "Café Mousse", "Velour Mocha"].forEach((name) =>
    P.push({ id: slug(name), name, collection: "cafe", type: "MKE Artistry",
      sizes: [{ id: "s", label: "[Size] ml", price: 7, was: 9 }], img: img(slug(name)) }));

  P.push(
    { id: "tester-set", name: "Café Tester Set", collection: "sets", type: "6 × 3 ml", tag: { en: "Try first", ms: "Cuba dulu" },
      desc: { en: "All six Café Collection scents in 3 ml testers. Try them at home, then choose your full size.", ms: "Semua 6 bau Café Collection dalam botol tester 3 ml. Cuba kat rumah dulu, lepas tu baru pilih saiz penuh." },
      sizes: [{ id: "set", label: "6 × 3 ml", price: 39, was: 54 }], img: img("tester-set") },
    { id: "mix-match", name: "Mix & Match Set", collection: "sets", type: { en: "Any 2 × 30 ml Signature", ms: "Mana-mana 2 × 30 ml Signature" }, tag: { en: "Set", ms: "Combo" }, picks: 2,
      desc: { en: "Choose any two MKE Signature scents, 30 ml each.", ms: "Pilih mana-mana 2 bau MKE Signature, 30 ml setiap satu." },
      sizes: [{ id: "set", label: "2 × 30 ml", price: 85, was: 110 }], img: img("mix-match-bundle") },
    { id: "scent-bundle", name: "3 + 1 Scent Bundle", collection: "sets", type: { en: "Pick 3, get 1 free", ms: "Beli 3, percuma 1" }, tag: { en: "Set", ms: "Combo" }, picks: 4,
      desc: { en: "Pick four MKE Signature scents and pay for three.", ms: "Pilih 4 bau MKE Signature, bayar untuk 3 je." },
      sizes: [{ id: "set", label: "4 × 30 ml", price: 109, was: 156 }], img: img("scent-bundle-3-1") },
    { id: "noir-prive", name: "Noir Privé", collection: "more", type: "Eau de Parfum",
      sizes: [{ id: "15", label: "15 ml", price: 25 }], img: img("noir-prive") },
    { id: "raudhah-al-madinah", name: "Raudhah Al Madinah", collection: "more", type: "Parfum",
      sizes: [{ id: "s", label: "[Size] ml", price: 19, was: 29 }], img: img("raudhah-al-madinah") },
    { id: "black-bottle", name: "Signature Black Bottle", collection: "more", type: "Last stock", tag: "Last stock",
      desc: { en: "The original formula in the black bottle version. Limited units.", ms: "Formula asal dalam versi botol hitam. Stok terhad." },
      sizes: [{ id: "30", label: "30 ml", price: 29, was: 55 }], img: img("clearance-black-bottle") },
  );
})();
