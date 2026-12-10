/* =========================================================
   app.js: header, footer, troli (bag drawer), views.
   Teks kedai dalam BM santai. Troli disimpan dalam localStorage.
   Views (card, product, faq) ialah string HTML biasa supaya
   tools/build.js boleh guna yang sama untuk prerender halaman SEO.
   ========================================================= */
(function () {
  const W = typeof window !== "undefined" ? window : globalThis;
  const DOM = typeof document !== "undefined";
  const S = W.SHOP;
  const R = W.ROOT || "";                       // "../../" untuk halaman dalam produk/ dan koleksi/
  const HOME = R || "./";
  const u = (path) => R + path;
  const purl = (p) => `${R}produk/${p.id}/`;
  const curl = (c) => `${R}koleksi/${(typeof c === "string" ? S.collections.find((x) => x.id === c) : c).slug}/`;
  const store = (() => { try { return W.localStorage || null; } catch (e) { return null; } })();
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "mke-bag-v3";
  const bag = { items: (() => { try { return JSON.parse(store?.getItem(KEY) || "[]"); } catch (e) { return []; } })() };
  const save = () => { store?.setItem(KEY, JSON.stringify(bag.items)); renderCount(); renderDrawer(); };
  const product = (id) => S.products.find((p) => p.id === id);
  const sizeOf = (it) => { const p = product(it.id); return p?.sizes.find((s) => s.id === it.size) || p?.sizes[0]; };
  const sizeLabel = (it) => sizeOf(it)?.label;
  const priceOf = (it) => sizeOf(it)?.price;
  const money = (n) => (typeof n === "number" ? "RM " + (Number.isInteger(n) ? n : n.toFixed(2)) : "RM [PRICE]");
  const money2 = (n) => "RM " + n.toFixed(2);
  const collection = (id) => S.collections.find((c) => c.id === id);
  const count = () => bag.items.reduce((a, b) => a + b.qty, 0);
  bag.items = bag.items.filter((it) => product(it.id));
  const subtotal = () => bag.items.reduce((a, it) => a + (priceOf(it) || 0) * it.qty, 0);
  const shippingText = () => (typeof S.shippingFee === "number" ? money2(S.shippingFee) : S.shipping);
  const totalText = () => (typeof S.shippingFee === "number" ? money2(subtotal() + S.shippingFee) : `${money2(subtotal())} + pos`);
  /* price with the normal price crossed out */
  const priceHTML = (sz, big = "") => `<span class="${big}text-ink">${money(sz.price)}</span>${sz.was ? ` <s class="ml-1.5 text-taupe text-[0.85em]" aria-label="Harga biasa ${money(sz.was)}">${money(sz.was)}</s>` : ""}`;
  const fromPrice = (p) => p.sizes.reduce((a, b) => (b.price < a.price ? b : a), p.sizes[0]);

  /* ---------- Icons ---------- */
  const P = {
    bag: '<path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    menu: '<path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    truck: '<path d="M3 6h11v10H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    gift: '<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9"/><path d="M12 8v13"/><path d="M12 8S10 3 7.5 4.5 9 8 12 8Zm0 0s2-5 4.5-3.5S15 8 12 8Z"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
  };
  const ic = (n, c = "w-5 h-5") => `<svg class="${c}" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

  /* ---------- Product photo (falls back to drawn bottle) ---------- */
  const altOf = (p) => `${p.name}, ${collection(p.collection)?.name || "MKE"} ${p.sizes[0].label}`.replace(/\[|\]/g, "");
  function photo(p, cls = "w-full h-full object-cover", eager = false) {
    if (!p.img) return bottle(p, "h-[86%] w-auto");
    return `<img src="${esc(u(p.img))}" alt="${esc(altOf(p))}" class="${cls}" ${eager ? "" : 'loading="lazy"'} decoding="async" width="900" height="900">`;
  }

  /* ---------- Bottle art (placeholder when a product has no photo) ---------- */
  let uid = 0;
  function bottle(p, cls = "h-full w-auto") {
    const g = "b" + uid++;
    const cap = p.cap || "#1c1915", liq = p.liquid || "#efe6da";
    const capHi = cap === "#1c1915" ? "#4a443c" : "#ffffff";
    return `<svg viewBox="0 0 220 340" class="${cls}" role="img" aria-label="Botol ${esc(p.name)}">
      <defs>
        <linearGradient id="${g}l" x1="0" x2="1"><stop offset="0" stop-color="${liq}" stop-opacity=".55"/><stop offset=".45" stop-color="${liq}" stop-opacity=".95"/><stop offset="1" stop-color="${liq}" stop-opacity=".6"/></linearGradient>
        <linearGradient id="${g}c" x1="0" x2="1"><stop offset="0" stop-color="${cap}"/><stop offset=".35" stop-color="${capHi}" stop-opacity=".55"/><stop offset=".6" stop-color="${cap}"/><stop offset="1" stop-color="${cap}"/></linearGradient>
        <radialGradient id="${g}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5a4b3a" stop-opacity=".22"/><stop offset="1" stop-color="#5a4b3a" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="110" cy="318" rx="86" ry="12" fill="url(#${g}s)"/>
      <rect x="80" y="40" width="60" height="58" rx="3" fill="url(#${g}c)"/>
      <rect x="94" y="96" width="32" height="18" fill="#cfc4b5"/>
      <rect x="36" y="110" width="148" height="204" rx="10" fill="rgba(255,255,255,.55)" stroke="rgba(120,104,86,.35)" stroke-width="1.2"/>
      <rect x="44" y="124" width="132" height="182" rx="6" fill="url(#${g}l)"/>
      <rect x="50" y="128" width="9" height="170" rx="4.5" fill="#fff" opacity=".55"/>
      <rect x="62" y="176" width="96" height="76" fill="#fdfbf7" stroke="rgba(28,25,21,.12)"/>
      <text x="110" y="203" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="17" font-weight="600" letter-spacing="5" fill="#1c1915">MKE</text>
      <line x1="94" x2="126" y1="212" y2="212" stroke="#1c1915" stroke-width=".6"/>
      <text x="110" y="230" text-anchor="middle" font-family="Jost, sans-serif" font-size="8.5" letter-spacing="1.6" fill="#3a342d">${esc(p.name.toUpperCase()).slice(0, 18)}</text>
      <text x="110" y="244" text-anchor="middle" font-family="Jost, sans-serif" font-size="6" letter-spacing="1.2" fill="#8a7d6d">${esc((p.type || "").toUpperCase())}</text>
    </svg>`;
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    if (!DOM) return;
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "fixed left-1/2 bottom-6 z-[90] -translate-x-1/2 bg-ink text-cream-50 text-sm px-5 py-3 transition-opacity duration-300 opacity-0 pointer-events-none"; document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = 1; clearTimeout(t._t); t._t = setTimeout(() => (t.style.opacity = 0), 2200);
  }

  /* ---------- Header ---------- */
  const NAV = () => [["Signature", curl("signature")], ["Café", curl("cafe")], ["Set & combo", curl("sets")], ["Semua perfume", HOME + "#shop"], ["Panduan perfume", u("panduan/")], ["Kisah kami", HOME + "#story"]];
  function header() {
    const el = $("#header"); if (!el) return;
    el.innerHTML = `
    <div class="bg-ink text-cream-100 text-[11px] tracking-[.2em] uppercase text-center py-2.5 px-4">${esc(S.freeShipping)}</div>
    <header class="sticky top-0 z-40 bg-cream-50/95 backdrop-blur border-b border-line">
      <div class="max-w-7xl mx-auto h-16 md:h-20 px-5 md:px-8 grid grid-cols-[1fr_auto_1fr] items-center">
        <div class="flex items-center gap-7">
          <button id="menuBtn" class="lg:hidden -ml-1 p-1" aria-label="Menu" aria-expanded="false" aria-controls="mnav">${ic("menu", "w-6 h-6")}</button>
          <nav aria-label="Utama" class="hidden lg:flex gap-7 text-[12px] uppercase tracking-[.18em] text-ink-soft">${NAV().slice(0, 3).map(([l, h]) => `<a class="hover:text-ink transition" href="${h}">${l}</a>`).join("")}</nav>
        </div>
        <a href="${HOME}" aria-label="MKE Perfume, halaman utama" class="font-serif text-[30px] md:text-[34px] leading-none tracking-[.32em] pl-[.32em] text-ink">MKE</a>
        <div class="flex items-center justify-end gap-4 md:gap-5 text-ink">
          <button class="hidden sm:block" aria-label="Cari" data-mock="Cari">${ic("search")}</button>
          <button class="hidden sm:block" aria-label="Akaun" data-mock="Akaun">${ic("user")}</button>
          <button id="bagBtn" class="relative" aria-label="Troli" aria-haspopup="dialog">${ic("bag", "w-[22px] h-[22px]")}<span id="bagCount" aria-hidden="true" class="absolute -right-2 -top-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-ink text-cream-50 text-[10px] grid place-items-center hidden">0</span></button>
        </div>
      </div>
      <nav id="mnav" aria-label="Menu" class="hidden lg:hidden border-t border-line bg-cream-50 px-5 pb-5">${NAV().map(([l, h]) => `<a href="${h}" class="block py-4 border-b border-line font-serif text-2xl text-ink">${l}</a>`).join("")}</nav>
    </header>`;
    const mb = $("#menuBtn");
    mb.onclick = () => { const open = $("#mnav").classList.toggle("hidden") === false; mb.setAttribute("aria-expanded", open); };
    el.querySelectorAll("#mnav a").forEach((a) => (a.onclick = () => { $("#mnav").classList.add("hidden"); mb.setAttribute("aria-expanded", "false"); }));
    $("#bagBtn").onclick = openDrawer;
    el.querySelectorAll("[data-mock]").forEach((b) => (b.onclick = () => toast(`${b.dataset.mock}: ada dalam kedai sebenar`)));
  }

  /* ---------- Footer ----------
     Business details + policy links: Consumer Protection
     (Electronic Trade Transactions) Regulations 2012. */
  function footer() {
    const el = $("#footer"); if (!el) return;
    const B = S.business, col = (t, links) => `<div class="md:col-span-2"><p class="text-[11px] uppercase tracking-[.22em] text-ink">${t}</p><ul class="mt-4 space-y-2.5 text-sm text-taupe">${links.map(([l, h, ext]) => `<li><a class="hover:text-ink transition" href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${l}</a></li>`).join("")}</ul></div>`;
    el.innerHTML = `
    <footer class="bg-cream-200 border-t border-line">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
        <div class="col-span-2 md:col-span-5">
          <p class="font-serif text-4xl tracking-[.3em] text-ink">MKE</p>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-taupe">Minyak wangi yang sedap dipakai hari-hari. [Ayat ringkas brand dari MKE.]</p>
          <form id="news" class="mt-8 max-w-sm">
            <label for="newsEmail" class="text-[11px] uppercase tracking-[.22em] text-ink">Produk baru &amp; promo</label>
            <div class="mt-2 flex border-b border-ink"><input id="newsEmail" required type="email" autocomplete="email" placeholder="Email awak" aria-describedby="newsNote" class="flex-1 min-w-0 bg-transparent py-3 text-sm placeholder:text-taupe"><button class="text-[11px] uppercase tracking-[.2em] text-ink px-1">Langgan</button></div>
            <p id="newsNote" class="mt-3 text-xs leading-relaxed text-taupe">Bila langgan, awak setuju terima email dari ${esc(S.brandFull)} pasal produk baru dan promo. Setiap email ada link untuk berhenti langgan. Baca <a class="underline underline-offset-2 text-ink" href="${u("privacy.html")}">Polisi privasi</a> kami.</p>
          </form>
        </div>
        ${col("Kedai", [["Semua perfume", HOME + "#shop"], ...S.collections.map((c) => [c.name, curl(c)]), ["Café Tester Set", `${R}produk/tester-set/`], ["Panduan perfume", u("panduan/")]])}
        ${col("Bantuan", [["Penghantaran", u("shipping.html")], ["Pemulangan &amp; refund", u("refund.html")], ["WhatsApp kami", `https://wa.me/${S.whatsapp}`, 1]])}
        <div class="md:col-span-3"><p class="text-[11px] uppercase tracking-[.22em] text-ink">Polisi</p><ul class="mt-4 space-y-2.5 text-sm text-taupe"><li><a class="hover:text-ink transition" href="${u("terms.html")}">Terma jualan</a></li><li><a class="hover:text-ink transition" href="${u("privacy.html")}">Polisi privasi</a></li><li><a class="hover:text-ink transition" href="${u("privacy.html#padam")}">Padam data saya</a></li></ul></div>
      </div>
      <div class="border-t border-line"><div class="max-w-7xl mx-auto px-5 md:px-8 py-10 grid gap-10 md:grid-cols-12">
        <div class="md:col-span-7"><p class="text-[11px] uppercase tracking-[.22em] text-ink">Dijual oleh</p>
          <address class="mt-4 not-italic text-sm leading-relaxed text-taupe">
            <span class="block text-ink">${esc(S.brandFull)} · ${esc(B.name)}</span>
            <span class="block">SSM ${esc(B.ssm)}</span>
            <span class="block">${esc(B.address)}</span>
            <span class="block">Tel ${esc(B.phone)} · Email ${esc(B.email)}</span>
          </address></div>
        <div class="md:col-span-5"><p class="text-[11px] uppercase tracking-[.22em] text-ink">Cara bayar</p>
          <ul class="mt-4 flex flex-wrap gap-2 text-[10px] tracking-wider text-ink-soft" aria-label="Cara bayar">${["FPX", "DuitNow QR", "TNG eWallet", "GrabPay", "Visa", "Mastercard"].map((m) => `<li class="border border-line bg-cream-50 px-2.5 py-1.5">${m}</li>`).join("")}</ul></div>
      </div></div>
      <div class="border-t border-line"><div class="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-[11px] tracking-wider text-taupe"><span>© ${new Date().getFullYear()} ${esc(S.brandFull)}. Semua harga dalam RM.</span><span>Mockup oleh Wartel Trading · <a class="underline" href="${u("../")}">Pitch pack</a></span></div></div>
    </footer>`;
    $("#news").onsubmit = (e) => { e.preventDefault(); e.target.reset(); toast("Terima kasih! Email awak dah masuk senarai."); };
  }

  /* ---------- Bag drawer (keyboard: focus moves in, Tab stays inside, Esc closes) ---------- */
  let lastFocus = null;
  const isOpen = () => $("#drawer") && !$("#drawer").inert;
  const focusables = (root) => [...root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')];
  function drawerShell() {
    const d = document.createElement("div");
    d.innerHTML = `
      <div id="scrim" aria-hidden="true" class="fixed inset-0 z-50 bg-ink/40 opacity-0 pointer-events-none transition-opacity duration-300"></div>
      <aside id="drawer" role="dialog" aria-modal="true" aria-labelledby="dTitle" class="fixed right-0 top-0 z-50 h-full w-full max-w-[420px] bg-cream-50 translate-x-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] flex flex-col"></aside>`;
    document.body.append(...d.children);
    $("#drawer").inert = true;
    $("#scrim").onclick = closeDrawer;
    addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== "Tab") return;
      const f = focusables($("#drawer")); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!$("#drawer").contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  function openDrawer() {
    if (!isOpen()) lastFocus = document.activeElement;
    renderDrawer();
    const d = $("#drawer"); d.inert = false;
    $("#scrim").classList.remove("opacity-0", "pointer-events-none"); d.classList.remove("translate-x-full");
    $("#bagBtn")?.setAttribute("aria-expanded", "true");
    setTimeout(() => $("#dClose")?.focus({ preventScroll: true }), 30);
  }
  function closeDrawer() {
    const d = $("#drawer"); if (!d || d.inert) return;
    d.inert = true;
    $("#scrim").classList.add("opacity-0", "pointer-events-none"); d.classList.add("translate-x-full");
    $("#bagBtn")?.setAttribute("aria-expanded", "false");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }

  function lineHTML(it, i, editable = true) {
    const p = product(it.id);
    return `<div class="flex gap-4 py-5 ${i ? "border-t border-line" : ""}">
      <a href="${purl(p)}" class="w-20 h-20 shrink-0 bg-cream-200 overflow-hidden" tabindex="-1">${photo(p)}</a>
      <div class="flex-1 min-w-0">
        <div class="flex justify-between gap-3"><p class="font-serif text-xl leading-tight text-ink">${esc(p.name)}</p><p class="text-sm text-ink whitespace-nowrap">${money((priceOf(it) || 0) * it.qty)}</p></div>
        <p class="mt-1 text-xs text-taupe">${esc(sizeLabel(it))} · ${money(priceOf(it))} seunit</p>
        ${it.picks ? `<p class="mt-1 text-xs text-ink-soft">${it.picks.map((x) => esc(product(x)?.name)).join(", ")}</p>` : ""}
        ${editable ? `<div class="mt-3 flex items-center justify-between">
          <div class="flex items-center border border-line"><button data-q="${i}" data-d="-1" aria-label="Kurang satu ${esc(p.name)}" class="w-8 h-8 grid place-items-center">${ic("minus", "w-3.5 h-3.5")}</button><span class="w-7 text-center text-sm" aria-label="Kuantiti ${it.qty}">${it.qty}</span><button data-q="${i}" data-d="1" aria-label="Tambah satu ${esc(p.name)}" class="w-8 h-8 grid place-items-center">${ic("plus", "w-3.5 h-3.5")}</button></div>
          <button data-rm="${i}" aria-label="Buang ${esc(p.name)}" class="text-[11px] uppercase tracking-[.15em] text-taupe underline underline-offset-4">Buang</button></div>` : `<p class="mt-2 text-xs text-taupe">Kuantiti ${it.qty}</p>`}
      </div></div>`;
  }

  function renderDrawer() {
    if (!DOM) return;
    const d = $("#drawer"); if (!d) return;
    const n = count();
    const a = document.activeElement, keep = d.contains(a) ? [...a.attributes].filter((x) => x.name.startsWith("data-")).map((x) => `[${x.name}="${x.value}"]`).join("") : "";
    d.innerHTML = `
      <div class="flex items-center justify-between px-6 h-20 border-b border-line"><h2 id="dTitle" class="font-serif text-2xl text-ink">Troli awak <span class="text-taupe text-lg">(${n})</span></h2><button id="dClose" aria-label="Tutup troli">${ic("x", "w-6 h-6")}</button></div>
      <div class="flex-1 overflow-y-auto px-6">${n ? bag.items.map((it, i) => lineHTML(it, i)).join("") : `<div class="h-full grid place-items-center text-center"><div><p class="font-serif text-2xl text-ink">Troli awak masih kosong</p><a href="${HOME}#shop" class="mt-6 inline-block border border-ink px-8 py-3.5 text-[11px] uppercase tracking-[.22em]">Tengok koleksi</a></div></div>`}</div>
      ${n ? `<div class="border-t border-line px-6 pt-5 pb-6 bg-cream-100">
        <div class="flex items-center gap-2 text-xs text-taupe">${ic("gift", "w-4 h-4")}Balut hadiah percuma [sahkan dengan MKE]</div>
        <div class="mt-4 flex justify-between text-ink"><span class="text-[12px] uppercase tracking-[.2em]">Subjumlah</span><span>${money2(subtotal())}</span></div>
        <p class="mt-1 text-xs text-taupe">Kos pos ${esc(shippingText())} dicampur masa checkout. Awak nampak jumlah penuh sebelum bayar.</p>
        <a href="${u("checkout.html")}" class="mt-5 block bg-ink text-cream-50 text-center py-4 text-[12px] uppercase tracking-[.24em] hover:bg-ink-soft transition">Checkout</a>
        <button id="dKeep" class="mt-3 w-full text-[11px] uppercase tracking-[.2em] text-taupe">Sambung pilih</button></div>` : ""}`;
    $("#dClose").onclick = closeDrawer; $("#dKeep") && ($("#dKeep").onclick = closeDrawer);
    d.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => { const it = bag.items[b.dataset.q]; it.qty = Math.max(1, Math.min(9, it.qty + +b.dataset.d)); save(); }));
    d.querySelectorAll("[data-rm]").forEach((b) => (b.onclick = () => { bag.items.splice(+b.dataset.rm, 1); save(); }));
    if (keep || d.contains(a) || (a && !document.contains(a) && isOpen())) (keep && d.querySelector(keep) || $("#dClose")).focus({ preventScroll: true });
  }

  function renderCount() { if (!DOM) return; const c = $("#bagCount"); if (!c) return; const n = count(); c.textContent = n; c.classList.toggle("hidden", !n); $("#bagBtn")?.setAttribute("aria-label", n ? `Troli, ${n} barang` : "Troli, kosong"); }

  function add(id, size, qty = 1, open = true, picks) {
    const pr = product(id); if (!pr) return;
    size = size || pr.sizes[0].id;
    const key = picks ? picks.join("+") : "";
    const it = bag.items.find((x) => x.id === id && x.size === size && (x.picks || []).join("+") === key);
    it ? (it.qty = Math.min(9, it.qty + qty)) : bag.items.push(picks ? { id, size, qty, picks } : { id, size, qty });
    save();
    const p = product(id);
    if (open) openDrawer(); else toast(`${p.name} dah masuk troli`);
  }

  /* ---------- Fill shop details into static pages (legal pages) ---------- */
  function fillDetails() {
    document.querySelectorAll("[data-biz]").forEach((e) => (e.textContent = S.business[e.dataset.biz] ?? ""));
    document.querySelectorAll("[data-shop]").forEach((e) => (e.textContent = S[e.dataset.shop] ?? ""));
    document.querySelectorAll("[data-wa]").forEach((e) => { e.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(e.dataset.wa)}`; e.target = "_blank"; e.rel = "noopener"; });
  }

  /* ---------- Views (dipakai juga oleh tools/build.js) ---------- */
  const sig = () => S.products.filter((x) => x.collection === "signature");
  /* Ayat pendek untuk setiap produk. Tak tulis nota bau: itu MKE yang isi. */
  function about(p) {
    if (p.desc) return p.desc;
    if (p.collection === "signature") return `${p.name} ialah salah satu daripada ${sig().length} bau MKE Signature${p.gender === "lelaki" ? " untuk lelaki" : ""}. Extrait de Parfum 30 ml, jenis perfume paling pekat, jadi 2 hingga 3 semburan dah cukup. Label gaya setem, sesuai pakai sendiri atau buat hadiah.`;
    if (p.collection === "cafe") return `${p.name} dari Café Collection by MKE Artistry, bau yang diinspirasi kedai kopi. Untuk yang suka perfume manis dan hangat. Nak cuba dulu? Ambil Café Tester Set, 6 × 3 ml, RM39.`;
    return collection(p.collection).line;
  }
  function card(p, h = "h3") {
    const sz = fromPrice(p), c = collection(p.collection), href = purl(p);
    const cta = p.picks
      ? `<a href="${href}" class="qa">${ic("plus", "w-3.5 h-3.5")}Pilih bau</a>`
      : `<button data-quick="${p.id}" aria-label="Masukkan ${esc(p.name)}, ${esc(sz.label)}, ke troli" class="qa">${ic("plus", "w-3.5 h-3.5")}<span class="hidden sm:inline">Masuk troli</span><span class="sm:hidden">Tambah</span></button>`;
    return `<article class="group">
      <div class="relative aspect-square bg-cream-200 overflow-hidden">
        <a href="${href}" tabindex="-1" aria-hidden="true" class="absolute inset-0">${photo(p, "w-full h-full object-cover transition duration-700 group-hover:scale-[1.04]")}</a>
        ${p.tag ? `<span class="absolute left-3 top-3 bg-cream-50 px-2.5 py-1 text-[10px] uppercase tracking-[.2em] text-ink">${esc(p.tag)}</span>` : ""}
        ${cta}
      </div>
      <a href="${href}" class="block mt-4">
        <p class="text-[10px] uppercase tracking-[.22em] text-taupe">${esc(c.name)}</p>
        <${h} class="mt-1.5 font-serif text-[22px] md:text-2xl leading-tight text-ink">${esc(p.name)}</${h}>
        <p class="mt-1 text-xs text-taupe truncate">${esc(p.sizes.length > 1 ? "" : sz.label)}${p.type ? " · " + esc(p.type) : ""}</p>
        <p class="mt-2 text-sm">${p.sizes.length > 1 ? "Dari " : ""}${priceHTML(sz)}</p>
      </a>
    </article>`;
  }
  const acc = (t, body, open = false) => `<details class="border-b border-line" ${open ? "open" : ""}><summary class="flex justify-between items-center py-5 cursor-pointer list-none text-[12px] uppercase tracking-[.22em] text-ink">${t}<span class="plus text-xl font-light transition" aria-hidden="true">+</span></summary><div class="pb-6 text-sm leading-relaxed text-taupe">${body}</div></details>`;
  /* Halaman produk. st = { size, qty, picks } */
  function productView(p, st = {}) {
    const C = collection(p.collection), size = st.size || p.sizes[0].id, qty = st.qty || 1, picks = st.picks || Array(p.picks || 0).fill("");
    const sz = p.sizes.find((x) => x.id === size), pool = S.products.filter((x) => x.collection === S.bundlePool);
    const more = S.products.filter((x) => x.id !== p.id && x.collection === p.collection).slice(0, 4);
    const pickers = !p.picks ? "" : `
      <fieldset class="mt-8"><legend class="text-[11px] uppercase tracking-[.22em] text-ink">Pilih ${p.picks} bau</legend>
        <div class="mt-3 grid sm:grid-cols-2 gap-2">${picks.map((v, i) => `<label class="block"><span class="sr-only">Bau ${i + 1}</span>
          <select data-pick="${i}" class="w-full border ${v ? "border-ink" : "border-line"} bg-white px-3 py-3.5 text-sm text-ink"><option value="">Bau ${i + 1}${p.id === "scent-bundle" && i === 3 ? " (percuma)" : ""}</option>${pool.map((x) => `<option value="${x.id}" ${x.id === v ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>`).join("")}</div>
        <p class="mt-2 text-xs text-taupe">Boleh pilih bau yang sama lebih dari sekali.</p></fieldset>`;
    return `
    <nav aria-label="Breadcrumb" class="max-w-7xl mx-auto px-5 md:px-8 pt-6 text-[11px] uppercase tracking-[.18em] text-taupe"><a href="${HOME}">Utama</a> / <a href="${curl(C)}">${esc(C.name)}</a> / <span class="text-ink">${esc(p.name)}</span></nav>
    <section class="max-w-7xl mx-auto md:px-8 pt-6 pb-20 grid md:grid-cols-12 gap-8 md:gap-14">
      <div class="md:col-span-7"><div class="relative aspect-square bg-cream-200 overflow-hidden">${photo(p, "w-full h-full object-cover", true)}</div>
        <p class="mt-3 px-5 md:px-0 text-[11px] text-taupe">Gambar dari kedai MKE. [Gambar saiz penuh dari MKE]</p></div>

      <div class="md:col-span-5 px-5 md:px-0 md:sticky md:top-28 self-start">
        <p class="eyebrow">${esc(C.name)}${p.type ? " · " + esc(p.type) : ""}</p>
        <h1 class="mt-3 font-serif text-5xl md:text-6xl leading-none text-ink">${esc(p.name)}</h1>
        <p class="mt-5 text-[15px] leading-relaxed text-taupe">${esc(about(p))}</p>
        <p class="mt-6 font-serif text-3xl">${priceHTML(sz)}</p>
        ${sz.was ? `<p class="mt-1 text-xs text-taupe">Jimat ${money(sz.was - sz.price)}</p>` : ""}

        ${p.sizes.length > 1 || !p.picks ? `<p class="mt-8 text-[11px] uppercase tracking-[.22em] text-ink">Saiz</p>
        <div class="mt-3 grid grid-cols-3 gap-2">${p.sizes.map((x) => `<button data-s="${x.id}" aria-pressed="${x.id === size}" class="py-3.5 border text-sm transition ${x.id === size ? "border-ink bg-ink text-cream-50" : "border-line hover:border-ink text-ink"}">${esc(x.label)}</button>`).join("")}</div>` : ""}
        ${pickers}

        <div class="mt-6 flex gap-3">
          <div class="flex items-center border border-line"><button data-q="-1" aria-label="Kurang satu" class="w-11 h-14 grid place-items-center">${ic("minus", "w-4 h-4")}</button><span class="w-8 text-center text-ink" aria-live="polite" aria-label="Kuantiti ${qty}">${qty}</span><button data-q="1" aria-label="Tambah satu" class="w-11 h-14 grid place-items-center">${ic("plus", "w-4 h-4")}</button></div>
          <button id="addBtn" class="btn-dark flex-1 h-14 !py-0">Masuk troli</button>
        </div>
        <button id="buyBtn" class="btn-line w-full mt-3 h-14 !py-0">Beli sekarang</button>

        <div class="mt-6 grid grid-cols-2 gap-3 text-xs text-taupe">
          <p class="flex gap-2 items-center">${ic("truck", "w-4 h-4")}Pos dalam ${esc(S.deliveryDays)}</p>
          <p class="flex gap-2 items-center">${ic("lock", "w-4 h-4")}FPX, DuitNow, e-wallet</p>
        </div>

        <div class="mt-8 border-t border-line">
          ${acc("Nota bau", "[Top, heart dan base notes dari MKE.]", true)}
          ${acc("Cara pakai", "Sembur 2 hingga 3 kali kat nadi: pergelangan tangan, leher, belakang telinga. Jangan gosok. Simpan jauh dari panas dan cahaya matahari.")}
          ${acc("Pos &amp; pemulangan", `Pos dalam ${esc(S.deliveryDays)} ke seluruh Malaysia. Kos pos ${esc(S.shipping)}. Botol yang belum dibuka boleh dipulangkan dalam ${esc(S.returnDays)} hari. <a class="underline underline-offset-4 text-ink" href="${u("shipping.html")}">Penghantaran</a> · <a class="underline underline-offset-4 text-ink" href="${u("refund.html")}">Pemulangan &amp; refund</a>`)}
        </div>
        <a target="_blank" rel="noopener" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(`Hi MKE, saya nak tanya pasal ${p.name}.`)}" class="mt-6 inline-flex items-center gap-2 text-sm text-ink underline underline-offset-4">${ic("chat", "w-4 h-4")}Ada soalan? WhatsApp kami</a>
      </div>
    </section>

    ${more.length ? `<section class="bg-cream-100 border-t border-line">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <div class="flex flex-wrap items-end justify-between gap-4"><h2 class="font-serif text-4xl text-ink">Lagi dari ${esc(C.name)}</h2><a href="${curl(C)}" class="text-[11px] uppercase tracking-[.2em] text-ink border-b border-ink pb-1">Tengok semua</a></div>
        <div class="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">${more.map((x) => card(x)).join("")}</div>
      </div>
    </section>` : ""}`;
  }
  /* Soalan lazim. Jawapan dari data.js, bracket kekal sampai MKE isi. */
  const faq = () => [
    ["Apa beza Extrait de Parfum, EDP dan EDT?", "Bezanya pada kepekatan minyak wangi. Extrait de Parfum paling pekat (biasanya sekitar 20 hingga 40%), diikuti Eau de Parfum atau EDP (sekitar 15 hingga 20%) dan Eau de Toilette atau EDT (sekitar 5 hingga 15%). Lagi pekat, lagi sikit awak perlu sembur. Semua MKE Signature ialah Extrait de Parfum."],
    ["Berapa lama bau MKE tahan?", "Bergantung pada jenis kulit, cuaca dan berapa kali awak sembur. Kulit kering biasanya cepat hilang bau, jadi sapu losyen tanpa bau dulu. [MKE isi anggaran jam untuk setiap koleksi.]"],
    ["Tak boleh hidu dulu, macam mana nak pilih?", `Mula dengan Café Tester Set: 6 bau × 3 ml, RM39. Kalau nak Signature, WhatsApp kami dan cerita bau yang awak suka (manis, segar, kayu, bunga), kami tolong cadangkan.`],
    ["Combo Mix & Match dan 3 + 1 tu macam mana?", "Mix & Match: pilih mana-mana 2 bau MKE Signature 30 ml, RM85 (biasa RM110). 3 + 1 Scent Bundle: pilih 4 bau, bayar untuk 3 je, RM109. Boleh pilih bau yang sama lebih dari sekali."],
    ["Berapa lama pos sampai?", `Biasanya ${S.deliveryDays} ke seluruh Malaysia. Kos pos ${S.shipping}. ${S.freeShipping}. Nombor tracking kami hantar melalui WhatsApp dan email.`],
    ["Boleh bayar guna apa?", "FPX (Maybank2u, CIMB Clicks, Bank Islam dan lain-lain), DuitNow QR, Touch 'n Go eWallet, GrabPay, dan kad Visa atau Mastercard. Bayaran diproses oleh [Billplz]. MKE tak simpan nombor kad atau password bank awak."],
    ["Kalau tak suka bau, boleh pulang?", `Botol yang belum dibuka, plastik dan seal masih ada, boleh dipulangkan dalam ${S.returnDays} hari lepas sampai. Barang rosak, bocor atau salah hantar, kami ganti atau refund penuh. Baca polisi Pemulangan &amp; refund untuk butiran.`],
    ["Sesuai buat hadiah tak?", "Sesuai. Combo 2 botol atau set 3 + 1 senang nak bagi, dan label gaya setem MKE Signature nampak kemas. [Balut hadiah: sahkan dengan MKE.]"],
  ];
  const faqHTML = () => faq().map(([q, a]) => acc(esc(q), a)).join("");

  /* ---------- Quick add di mana-mana halaman ---------- */
  if (DOM) document.addEventListener("click", (e) => { const b = e.target.closest("[data-quick]"); if (b) { e.preventDefault(); add(b.dataset.quick); } });

  W.MKE = { $, esc, ic, bottle, photo, toast, add, bag, product, priceOf, sizeLabel, money, money2, priceHTML, fromPrice, collection, subtotal, shippingText, totalText, lineHTML, openDrawer, closeDrawer, clear: () => { bag.items = []; save(); },
    R, HOME, u, purl, curl, views: { card, product: productView, about, faq, faqHTML } };
  if (DOM) { header(); footer(); drawerShell(); renderCount(); fillDetails(); }
})();
