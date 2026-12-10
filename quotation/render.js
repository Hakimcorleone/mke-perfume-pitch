// Renders quotation.html to PDF. Private details (bank, client name, address)
// come from private.json, which is gitignored and never pushed.
// Usage: node render.js
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const dir = __dirname;
const privFile = path.join(dir, "private.json");
const priv = fs.existsSync(privFile) ? JSON.parse(fs.readFileSync(privFile, "utf8")) : {};
const fallback = { attn: "[Name]", from_address: "[Business address]", bank: "[Bank] · Wartel Trading · [Account no.]" };
let html = fs.readFileSync(path.join(dir, "quotation.html"), "utf8");
html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => {
  const v = priv[k] ?? fallback[k];
  if (v === undefined) throw new Error("No value for " + k);
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;");
});
fs.mkdirSync(path.join(dir, "out"), { recursive: true });
const tmp = path.join(dir, "out", "quotation.filled.html");
fs.writeFileSync(tmp, html);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + tmp, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.emulateMedia({ media: "print" });
  const out = path.join(dir, "out", "MKE_Perfume_Quotation_WT-Q-2612-01.pdf");
  await p.pdf({ path: out, format: "A4", preferCSSPageSize: true, printBackground: true });
  const over = await p.evaluate(() => [...document.querySelectorAll(".page")].map((el, i) => {
    el.style.height = "auto"; el.style.overflow = "visible";
    const h = el.getBoundingClientRect().height; el.style.height = ""; el.style.overflow = "";
    return `page ${i + 1}: ${Math.round(h)}px`;
  }));
  console.log(out, "\n" + over.join("\n"), "(A4 = 1123px)", Object.keys(priv).length ? "" : "\nNo private.json: placeholders used");
  await b.close();
})();
