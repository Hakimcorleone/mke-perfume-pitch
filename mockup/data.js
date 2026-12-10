/* =========================================================
   data.js — edit the store here.
   [PRICE] and [PHOTO] are placeholders. Product names and notes
   are SAMPLES for the pitch. Replace with MKE's real catalogue.
   photo: "" shows the drawn bottle. Put "images/xxx.jpg" for a real photo.
   ========================================================= */
const IMG = (id, w = 1400) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

window.SHOP = {
  brand: "MKE",
  brandFull: "MKE Perfume",
  whatsapp: "60123456789",                 // mock number
  freeShipping: "Free delivery above RM [XX] in West Malaysia",
  shipping: "RM [SHIPPING]",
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

  sizes: [
    { id: "30", label: "30 ml", price: "[PRICE]" },
    { id: "50", label: "50 ml", price: "[PRICE]" },
    { id: "100", label: "100 ml", price: "[PRICE]" },
  ],
  defaultSize: "50",

  images: {
    hero: IMG("photo-1563241527-3004b7be0ffd", 1600),   // soft bouquet
    story: IMG("photo-1518895949257-7621c3c786d7", 1400), // rose in glass
    notes: IMG("photo-1527061011665-3652c757a4d4", 1200), // peony
    stem: IMG("photo-1525310072745-f49212b5ac6d", 1200),  // single stem
  },

  families: ["All", "Woody", "Fresh", "Floral", "Musky", "Amber"],

  products: [
    { id: "santal-blanc", name: "Santal Blanc", family: "Woody", type: "Eau de Parfum", tag: "Signature",
      notes: { top: ["Cardamom", "Bergamot"], heart: ["Sandalwood", "Iris"], base: ["Cedar", "White musk"] },
      desc: "Creamy sandalwood softened with iris. Calm, warm and close to the skin.", liquid: "#e9dcc9", cap: "#1c1915" },
    { id: "rose-de-mai", name: "Rose de Mai", family: "Floral", type: "Eau de Parfum", tag: "New",
      notes: { top: ["Pink pepper", "Lychee"], heart: ["May rose", "Peony"], base: ["Musk", "Cashmere wood"] },
      desc: "A fresh-cut rose with a soft, powdery trail. Elegant from day to night.", liquid: "#f1d9d4", cap: "#c9b8a6" },
    { id: "eau-de-lin", name: "Eau de Lin", family: "Fresh", type: "Eau de Toilette", tag: "",
      notes: { top: ["Neroli", "Lemon"], heart: ["Linen accord", "Lily"], base: ["Clean musk", "Vetiver"] },
      desc: "Sun-dried linen and orange blossom. Clean, light and easy to wear every day.", liquid: "#eef0ec", cap: "#e8e2d8" },
    { id: "oud-ivoire", name: "Oud Ivoire", family: "Amber", type: "Extrait de Parfum", tag: "",
      notes: { top: ["Saffron", "Rose"], heart: ["Oud", "Amber"], base: ["Vanilla", "Benzoin"] },
      desc: "Rich oud wrapped in soft amber and vanilla. For evenings and special days.", liquid: "#d8b9a0", cap: "#1c1915" },
    { id: "musc-poudre", name: "Musc Poudré", family: "Musky", type: "Eau de Parfum", tag: "",
      notes: { top: ["Aldehydes", "Pear"], heart: ["Orris", "Heliotrope"], base: ["White musk", "Tonka"] },
      desc: "Powdery musk like fresh skin after a bath. Soft, comforting, quietly lasting.", liquid: "#efe4e0", cap: "#c9b8a6" },
    { id: "figue-verte", name: "Figue Verte", family: "Fresh", type: "Eau de Parfum", tag: "",
      notes: { top: ["Fig leaf", "Grapefruit"], heart: ["Green fig", "Coconut milk"], base: ["Cedar", "Moss"] },
      desc: "Green fig leaves and creamy fruit. Bright, natural and a little unexpected.", liquid: "#e3e6d6", cap: "#e8e2d8" },
    { id: "cuir-nuit", name: "Cuir de Nuit", family: "Woody", type: "Extrait de Parfum", tag: "",
      notes: { top: ["Black pepper", "Plum"], heart: ["Leather", "Tobacco leaf"], base: ["Vetiver", "Patchouli"] },
      desc: "Smooth leather and dark plum. Bold, confident and made to be noticed.", liquid: "#cdb7a5", cap: "#1c1915" },
    { id: "fleur-coton", name: "Fleur de Coton", family: "Musky", type: "Eau de Toilette", tag: "",
      notes: { top: ["Mandarin", "Aldehydes"], heart: ["Cotton flower", "Jasmine"], base: ["Musk", "Ambrette"] },
      desc: "Soft cotton and white flowers. A clean, gentle scent for every day.", liquid: "#f4efe8", cap: "#e8e2d8" },
  ],

  discovery: { id: "discovery-set", name: "Discovery Set", desc: "Eight 2 ml vials of the full collection. Find your scent at home, then choose the full size.", price: "[PRICE]" },

  payments: [
    { id: "fpx", name: "FPX Online Banking", sub: "Maybank2u, CIMB Clicks, Bank Islam and more" },
    { id: "duitnow", name: "DuitNow QR", sub: "Scan with any banking or e-wallet app" },
    { id: "tng", name: "Touch 'n Go eWallet", sub: "Pay in the TNG app" },
    { id: "grab", name: "GrabPay", sub: "Pay in the Grab app" },
    { id: "card", name: "Credit / Debit Card", sub: "Visa, Mastercard" },
  ],
  banks: ["Maybank2u", "CIMB Clicks", "Public Bank", "RHB Now", "Bank Islam", "Hong Leong Connect", "AmOnline", "BSN", "Bank Rakyat", "Affin"],
};
