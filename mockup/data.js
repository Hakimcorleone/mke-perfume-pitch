/* =========================================================
   data.js — edit the store here.
   Products, photos and prices come from MKE's TikTok Shop (Dec 2026).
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
  whatsapp: "60123456789",                 // mock number
  freeShipping: "Free delivery above RM [XX] in West Malaysia",
  shipping: "RM [SHIPPING]",
  shippingFee: null,                       // set a number (e.g. 8) to show real totals
  deliveryDays: "[X] working days",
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
    { id: "signature", name: "MKE Signature", short: "Signature", line: "Extrait de Parfum in 30 ml bottles, each with its own stamp-style label." },
    { id: "cafe", name: "Café Collection", short: "Café", line: "By MKE Artistry. Scents named after the coffee house: mocha, caramel, chocolat." },
    { id: "sets", name: "Bundles & sets", short: "Sets", line: "Mix your own set, or try the Café Collection first." },
    { id: "more", name: "More from MKE", short: "More", line: "Noir Privé, Raudhah Al Madinah and last-stock bottles." },
  ],

  products: [],   // filled below
  bundlePool: "signature",   // bundles are built from these scents
  payments: [
    { id: "fpx", name: "FPX Online Banking", sub: "Maybank2u, CIMB Clicks, Bank Islam and more" },
    { id: "duitnow", name: "DuitNow QR", sub: "Scan with any banking or e-wallet app" },
    { id: "tng", name: "Touch 'n Go eWallet", sub: "Pay in the TNG app" },
    { id: "grab", name: "GrabPay", sub: "Pay in the Grab app" },
    { id: "card", name: "Credit / Debit Card", sub: "Visa, Mastercard" },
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
    sizes: [{ id: "30", label: "30 ml", price: 45, was: 55 }], img: img(slug(name)) }));

  ["Morning Brew", "Café Chocolat", "Dark Mocha", "Roasted Caramel", "Café Mousse", "Velour Mocha"].forEach((name) =>
    P.push({ id: slug(name), name, collection: "cafe", type: "MKE Artistry",
      sizes: [{ id: "s", label: "[Size] ml", price: 7, was: 9 }], img: img(slug(name)) }));

  P.push(
    { id: "tester-set", name: "Café Tester Set", collection: "sets", type: "6 × 3 ml", tag: "Try first",
      desc: "All six Café Collection scents in 3 ml testers. Try them at home, then choose your full size.",
      sizes: [{ id: "set", label: "6 × 3 ml", price: 39, was: 54 }], img: img("tester-set") },
    { id: "mix-match", name: "Mix & Match Set", collection: "sets", type: "Any 2 × 30 ml Signature", tag: "Set", picks: 2,
      desc: "Choose any two MKE Signature scents, 30 ml each.",
      sizes: [{ id: "set", label: "2 × 30 ml", price: 85, was: 110 }], img: img("mix-match-bundle") },
    { id: "scent-bundle", name: "3 + 1 Scent Bundle", collection: "sets", type: "Pick 3, get 1 free", tag: "Set", picks: 4,
      desc: "Pick four MKE Signature scents and pay for three.",
      sizes: [{ id: "set", label: "4 × 30 ml", price: 109, was: 156 }], img: img("scent-bundle-3-1") },
    { id: "noir-prive", name: "Noir Privé", collection: "more", type: "Eau de Parfum",
      sizes: [{ id: "15", label: "15 ml", price: 25 }], img: img("noir-prive") },
    { id: "raudhah-al-madinah", name: "Raudhah Al Madinah", collection: "more", type: "Parfum",
      sizes: [{ id: "s", label: "[Size] ml", price: 19, was: 29 }], img: img("raudhah-al-madinah") },
    { id: "black-bottle", name: "Signature Black Bottle", collection: "more", type: "Last stock", tag: "Last stock",
      desc: "The original formula in the black bottle version. Limited units.",
      sizes: [{ id: "30", label: "30 ml", price: 29, was: 55 }], img: img("clearance-black-bottle") },
  );
})();
