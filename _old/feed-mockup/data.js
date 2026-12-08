/* =========================================================
   data.js: edit products here.
   [PHOTO] and [PRICE] are placeholders. Replace with real data.
   Names and notes below are SAMPLES for the pitch only.
   photo: leave "" to show the bottle placeholder, or put an image path.
   tint: placeholder glow colour (hex), used only when photo is empty.
   ========================================================= */
window.SHOP = {
  brand: "MKE Perfume",
  short: "MKE",
  whatsapp: "60123456789",          // mock number, digits only
  currencyNote: "RM",
  sizes: [
    { id: "30", label: "30 ml", price: "[PRICE]" },
    { id: "50", label: "50 ml", price: "[PRICE]" },
    { id: "100", label: "100 ml", price: "[PRICE]" },
  ],
  shippingNote: "[Shipping fee] · West / East Malaysia",
  products: [
    { id: "p1", name: "Midnight Oud", type: "Eau de Parfum", notes: ["Oud", "Amber", "Vanilla"], mood: "Warm, deep, for evenings", tint: "#2f6bff", photo: "" },
    { id: "p2", name: "Blue Cedar", type: "Eau de Parfum", notes: ["Bergamot", "Cedar", "Sea salt"], mood: "Fresh, clean, daily wear", tint: "#38bdf8", photo: "" },
    { id: "p3", name: "Velvet Rose", type: "Eau de Parfum", notes: ["Rose", "Musk", "Pink pepper"], mood: "Soft, elegant, for her", tint: "#a78bfa", photo: "" },
    { id: "p4", name: "Silver Musk", type: "Eau de Toilette", notes: ["White musk", "Iris", "Cotton"], mood: "Light, close to skin", tint: "#94a3b8", photo: "" },
    { id: "p5", name: "Noir Leather", type: "Extrait", notes: ["Leather", "Tobacco", "Smoke"], mood: "Bold, long lasting", tint: "#1d4ed8", photo: "" },
    { id: "p6", name: "Ocean Mist", type: "Eau de Toilette", notes: ["Lime", "Marine", "Vetiver"], mood: "Sporty, for hot days", tint: "#22d3ee", photo: "" },
  ],
  payments: [
    { id: "fpx", name: "FPX Online Banking", sub: "Maybank2u, CIMB Clicks, Bank Islam and more" },
    { id: "duitnow", name: "DuitNow QR", sub: "Scan with any banking or e-wallet app" },
    { id: "tng", name: "Touch 'n Go eWallet", sub: "Pay in the TNG app" },
    { id: "grab", name: "GrabPay", sub: "Pay in the Grab app" },
    { id: "card", name: "Credit / Debit Card", sub: "Visa, Mastercard" },
  ],
  banks: ["Maybank2u", "CIMB Clicks", "Public Bank", "RHB Now", "Bank Islam", "Hong Leong Connect", "AmOnline", "BSN", "Bank Rakyat", "Affin"],
};
