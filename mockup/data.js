/* =========================================================
   data.js — edit the store here.
   Produk, gambar dan harga dari TikTok Shop MKE (Dis 2026).
   Teks kedai dalam BM santai. Lepas ubah fail ni, jalankan: npm run build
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

  /* SEO. Demo ni noindex supaya Google tak index kedai palsu.
     Masa launch: tukar site ke domain MKE dan indexable ke true, lepas tu npm run build. */
  seo: {
    site: "https://hakimcorleone.github.io/mke-perfume-pitch/mockup/",
    indexable: false,
    ogImage: "img/products/cafe-collection.jpg",
    sameAs: ["[TikTok URL]", "[Instagram URL]"],   // akaun sosial MKE, untuk schema Organization
  },
  whatsapp: "60123456789",                 // mock number
  freeShipping: "Free pos atas RM [XX] untuk Semenanjung",
  shipping: "RM [SHIPPING]",
  shippingFee: null,                       // set a number (e.g. 8) to show real totals
  deliveryDays: "[X] hari bekerja",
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
    { id: "signature", slug: "mke-signature", name: "MKE Signature", short: "Signature",
      line: "Extrait de Parfum 30 ml. Pekat, label gaya setem, 26 bau nak pilih.",
      h1: "MKE Signature: perfume Extrait de Parfum 30 ml",
      title: "MKE Signature Extrait de Parfum 30ml | Perfume Pekat RM45",
      desc: "26 bau MKE Signature Extrait de Parfum 30 ml, RM45 sebotol. Perfume lelaki dan perempuan, label gaya setem. Combo 2 botol RM85. Pos seluruh Malaysia.",
      intro: ["MKE Signature ialah koleksi Extrait de Parfum MKE. Extrait ialah jenis perfume paling pekat, biasanya lebih pekat dari EDP dan EDT, jadi sikit pun dah cukup, dan biasanya kekal lebih lama di kulit berbanding EDT.",
              "Setiap botol 30 ml ada label gaya setem sendiri, sesuai untuk pakai hari-hari atau buat hadiah. Nak lebih jimat? Ambil Mix & Match 2 botol RM85, atau 3 + 1 Scent Bundle, beli 3 percuma 1."] },
    { id: "cafe", slug: "cafe-collection", name: "Café Collection", short: "Café",
      line: "Dari MKE Artistry. Bau yang diinspirasi kedai kopi: mocha, karamel, coklat.",
      h1: "Café Collection: perfume bau kopi dan manis",
      title: "Café Collection: Perfume Bau Kopi & Manis | MKE Perfume",
      desc: "Café Collection by MKE Artistry: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse, Velour Mocha. Dari RM7. Tester set 6 bau RM39.",
      intro: ["Café Collection dari MKE Artistry ada 6 bau yang namanya diambil dari kedai kopi: Morning Brew, Café Chocolat, Dark Mocha, Roasted Caramel, Café Mousse dan Velour Mocha. Untuk yang suka perfume manis dan hangat (gourmand).",
              "Tak pasti nak pilih yang mana? Cuba semua 6 bau dulu dengan Café Tester Set, 6 × 3 ml, RM39."] },
    { id: "sets", slug: "set-combo", name: "Set & combo", short: "Set",
      line: "Mix sendiri set Signature, atau cuba semua bau Café dulu dengan tester set.",
      h1: "Set perfume & combo hadiah",
      title: "Set Perfume & Combo Hadiah | Mix & Match, 3+1 | MKE Perfume",
      desc: "Combo perfume MKE: Mix & Match pilih 2 bau Signature RM85, 3 + 1 Scent Bundle RM109, Café Tester Set 6 × 3 ml RM39. Sesuai untuk hadiah.",
      intro: ["Nak beli untuk diri sendiri atau buat hadiah, combo lagi jimat. Mix & Match: pilih mana-mana 2 bau MKE Signature 30 ml, RM85. 3 + 1 Scent Bundle: pilih 4 bau, bayar 3 je, RM109.",
              "Baru nak kenal MKE? Café Tester Set bagi awak cuba 6 bau Café Collection dalam botol 3 ml sebelum beli saiz penuh."] },
    { id: "more", slug: "lain-lain", name: "Lagi dari MKE", short: "Lain-lain",
      line: "Noir Privé, Raudhah Al Madinah dan botol last stock.",
      h1: "Lagi dari MKE Perfume",
      title: "Noir Privé, Raudhah Al Madinah & Last Stock | MKE Perfume",
      desc: "Noir Privé Eau de Parfum 15 ml RM25, Raudhah Al Madinah Parfum RM19 dan MKE Signature botol hitam last stock RM29. Beli online, pos seluruh Malaysia.",
      intro: ["Selain Signature dan Café Collection, MKE ada Noir Privé (Eau de Parfum 15 ml, saiz senang bawa) dan Raudhah Al Madinah Parfum.",
              "Ada juga MKE Signature versi botol hitam, formula asal, stok terhad. Bila habis, habislah."] },
  ],

  products: [],   // filled below
  bundlePool: "signature",   // bundles are built from these scents
  payments: [
    { id: "fpx", name: "FPX Online Banking", sub: "Maybank2u, CIMB Clicks, Bank Islam dan lain-lain" },
    { id: "duitnow", name: "DuitNow QR", sub: "Imbas guna mana-mana app bank atau e-wallet" },
    { id: "tng", name: "Touch 'n Go eWallet", sub: "Bayar dalam app TNG" },
    { id: "grab", name: "GrabPay", sub: "Bayar dalam app Grab" },
    { id: "card", name: "Kad kredit / debit", sub: "Visa, Mastercard" },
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
    gender: /^Man /.test(name) ? "lelaki" : "", sizes: [{ id: "30", label: "30 ml", price: 45, was: 55 }], img: img(slug(name)) }));

  ["Morning Brew", "Café Chocolat", "Dark Mocha", "Roasted Caramel", "Café Mousse", "Velour Mocha"].forEach((name) =>
    P.push({ id: slug(name), name, collection: "cafe", type: "MKE Artistry",
      sizes: [{ id: "s", label: "[Size] ml", price: 7, was: 9 }], img: img(slug(name)) }));

  P.push(
    { id: "tester-set", name: "Café Tester Set", collection: "sets", type: "6 × 3 ml", tag: "Cuba dulu",
      desc: "Semua 6 bau Café Collection dalam botol tester 3 ml. Cuba kat rumah dulu, lepas tu baru pilih saiz penuh.",
      sizes: [{ id: "set", label: "6 × 3 ml", price: 39, was: 54 }], img: img("tester-set") },
    { id: "mix-match", name: "Mix & Match Set", collection: "sets", type: "Mana-mana 2 × 30 ml Signature", tag: "Combo", picks: 2,
      desc: "Pilih mana-mana 2 bau MKE Signature, 30 ml setiap satu.",
      sizes: [{ id: "set", label: "2 × 30 ml", price: 85, was: 110 }], img: img("mix-match-bundle") },
    { id: "scent-bundle", name: "3 + 1 Scent Bundle", collection: "sets", type: "Beli 3, percuma 1", tag: "Combo", picks: 4,
      desc: "Pilih 4 bau MKE Signature, bayar untuk 3 je.",
      sizes: [{ id: "set", label: "4 × 30 ml", price: 109, was: 156 }], img: img("scent-bundle-3-1") },
    { id: "noir-prive", name: "Noir Privé", collection: "more", type: "Eau de Parfum",
      sizes: [{ id: "15", label: "15 ml", price: 25 }], img: img("noir-prive") },
    { id: "raudhah-al-madinah", name: "Raudhah Al Madinah", collection: "more", type: "Parfum",
      sizes: [{ id: "s", label: "[Size] ml", price: 19, was: 29 }], img: img("raudhah-al-madinah") },
    { id: "black-bottle", name: "Signature Black Bottle", collection: "more", type: "Last stock", tag: "Last stock",
      desc: "Formula asal dalam versi botol hitam. Stok terhad.",
      sizes: [{ id: "30", label: "30 ml", price: 29, was: 55 }], img: img("clearance-black-bottle") },
  );
})();
