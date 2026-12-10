/* =========================================================
   app.js — shared header, footer, bag drawer and bottle art.
   Bag is saved in localStorage so it survives page changes.
   ========================================================= */
(function () {
  const S = window.SHOP;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "mke-bag-v3";
  const bag = { items: JSON.parse(localStorage.getItem(KEY) || "[]") };
  const save = () => { localStorage.setItem(KEY, JSON.stringify(bag.items)); renderCount(); renderDrawer(); };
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
  const totalText = () => (typeof S.shippingFee === "number" ? money2(subtotal() + S.shippingFee) : `${money2(subtotal())} + shipping`);
  /* price with the normal price crossed out */
  const priceHTML = (sz, big = "") => `<span class="${big}text-ink">${money(sz.price)}</span>${sz.was ? ` <s class="ml-1.5 text-taupe text-[0.85em]" aria-label="Normal price ${money(sz.was)}">${money(sz.was)}</s>` : ""}`;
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
    return `<img src="${esc(p.img)}" alt="${esc(altOf(p))}" class="${cls}" ${eager ? "" : 'loading="lazy"'} decoding="async" width="900" height="900">`;
  }

  /* ---------- Bottle art (placeholder when a product has no photo) ---------- */
  let uid = 0;
  function bottle(p, cls = "h-full w-auto") {
    const g = "b" + uid++;
    const cap = p.cap || "#1c1915", liq = p.liquid || "#efe6da";
    const capHi = cap === "#1c1915" ? "#4a443c" : "#ffffff";
    return `<svg viewBox="0 0 220 340" class="${cls}" role="img" aria-label="${esc(p.name)} bottle">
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
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "fixed left-1/2 bottom-6 z-[90] -translate-x-1/2 bg-ink text-cream-50 text-sm px-5 py-3 transition-opacity duration-300 opacity-0 pointer-events-none"; document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = 1; clearTimeout(t._t); t._t = setTimeout(() => (t.style.opacity = 0), 2200);
  }

  /* ---------- Header ---------- */
  const NAV = [["Shop all", "index.html#shop"], ["Bundles & sets", "index.html#sets"], ["Where to start", "index.html#finder"], ["Our story", "index.html#story"]];
  function header() {
    const el = $("#header"); if (!el) return;
    el.innerHTML = `
    <div class="bg-ink text-cream-100 text-[11px] tracking-[.2em] uppercase text-center py-2.5 px-4">${esc(S.freeShipping)}</div>
    <header class="sticky top-0 z-40 bg-cream-50/95 backdrop-blur border-b border-line">
      <div class="max-w-7xl mx-auto h-16 md:h-20 px-5 md:px-8 grid grid-cols-[1fr_auto_1fr] items-center">
        <div class="flex items-center gap-7">
          <button id="menuBtn" class="md:hidden -ml-1 p-1" aria-label="Menu" aria-expanded="false" aria-controls="mnav">${ic("menu", "w-6 h-6")}</button>
          <nav class="hidden md:flex gap-7 text-[12px] uppercase tracking-[.18em] text-ink-soft">${NAV.slice(0, 3).map(([l, h]) => `<a class="hover:text-ink transition" href="${h}">${l}</a>`).join("")}</nav>
        </div>
        <a href="index.html" aria-label="MKE Perfume, home" class="font-serif text-[30px] md:text-[34px] leading-none tracking-[.32em] pl-[.32em] text-ink">MKE</a>
        <div class="flex items-center justify-end gap-4 md:gap-5 text-ink">
          <button class="hidden sm:block" aria-label="Search" data-mock="Search">${ic("search")}</button>
          <button class="hidden sm:block" aria-label="Account" data-mock="Account">${ic("user")}</button>
          <button id="bagBtn" class="relative" aria-label="Bag" aria-haspopup="dialog">${ic("bag", "w-[22px] h-[22px]")}<span id="bagCount" aria-hidden="true" class="absolute -right-2 -top-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-ink text-cream-50 text-[10px] grid place-items-center hidden">0</span></button>
        </div>
      </div>
      <div id="mnav" class="hidden md:hidden border-t border-line bg-cream-50 px-5 pb-5">${NAV.map(([l, h]) => `<a href="${h}" class="block py-4 border-b border-line font-serif text-2xl text-ink">${l}</a>`).join("")}</div>
    </header>`;
    const mb = $("#menuBtn");
    mb.onclick = () => { const open = $("#mnav").classList.toggle("hidden") === false; mb.setAttribute("aria-expanded", open); };
    el.querySelectorAll("#mnav a").forEach((a) => (a.onclick = () => { $("#mnav").classList.add("hidden"); mb.setAttribute("aria-expanded", "false"); }));
    $("#bagBtn").onclick = openDrawer;
    el.querySelectorAll("[data-mock]").forEach((b) => (b.onclick = () => toast(`${b.dataset.mock} (mockup)`)));
  }

  /* ---------- Footer ----------
     Business details + policy links: Consumer Protection
     (Electronic Trade Transactions) Regulations 2012. */
  const LEGAL = [["Shipping", "shipping.html"], ["Refunds & returns", "refund.html"], ["Terms of sale", "terms.html"], ["Privacy policy", "privacy.html"]];
  function footer() {
    const el = $("#footer"); if (!el) return;
    const B = S.business, col = (t, links) => `<div class="md:col-span-2"><p class="text-[11px] uppercase tracking-[.22em] text-ink">${t}</p><ul class="mt-4 space-y-2.5 text-sm text-taupe">${links.map(([l, h, ext]) => `<li><a class="hover:text-ink transition" href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${l}</a></li>`).join("")}</ul></div>`;
    el.innerHTML = `
    <footer class="bg-cream-200 border-t border-line">
      <div class="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
        <div class="col-span-2 md:col-span-5">
          <p class="font-serif text-4xl tracking-[.3em] text-ink">MKE</p>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-taupe">Fine fragrance, made to be worn every day. [Short brand line from MKE.]</p>
          <form id="news" class="mt-8 max-w-sm">
            <label for="newsEmail" class="text-[11px] uppercase tracking-[.22em] text-ink">New launches and offers</label>
            <div class="mt-2 flex border-b border-ink"><input id="newsEmail" required type="email" autocomplete="email" placeholder="Your email" aria-describedby="newsNote" class="flex-1 min-w-0 bg-transparent py-3 text-sm placeholder:text-taupe"><button class="text-[11px] uppercase tracking-[.2em] text-ink px-1">Join</button></div>
            <p id="newsNote" class="mt-3 text-xs leading-relaxed text-taupe">By joining, you agree to get emails from ${esc(S.brandFull)} about new launches and offers. Every email has an unsubscribe link. See our <a class="underline underline-offset-2 text-ink" href="privacy.html">Privacy policy</a>.</p>
          </form>
        </div>
        ${col("Shop", [["All fragrances", "index.html#shop"], ["Bundles & sets", "index.html#sets"], ["Café Tester Set", "product.html?id=tester-set"]])}
        ${col("Help", [["Shipping", "shipping.html"], ["Refunds & returns", "refund.html"], ["WhatsApp us", `https://wa.me/${S.whatsapp}`, 1]])}
        <div class="md:col-span-3"><p class="text-[11px] uppercase tracking-[.22em] text-ink">Legal</p><ul class="mt-4 space-y-2.5 text-sm text-taupe"><li><a class="hover:text-ink transition" href="terms.html">Terms of sale</a></li><li><a class="hover:text-ink transition" href="privacy.html">Privacy policy</a></li><li><a class="hover:text-ink transition" href="privacy.html#delete">Delete my data</a></li></ul></div>
      </div>
      <div class="border-t border-line"><div class="max-w-7xl mx-auto px-5 md:px-8 py-10 grid gap-10 md:grid-cols-12">
        <div class="md:col-span-7"><p class="text-[11px] uppercase tracking-[.22em] text-ink">Sold by</p>
          <address class="mt-4 not-italic text-sm leading-relaxed text-taupe">
            <span class="block text-ink">${esc(S.brandFull)} · ${esc(B.name)}</span>
            <span class="block">SSM ${esc(B.ssm)}</span>
            <span class="block">${esc(B.address)}</span>
            <span class="block">Phone ${esc(B.phone)} · Email ${esc(B.email)}</span>
          </address></div>
        <div class="md:col-span-5"><p class="text-[11px] uppercase tracking-[.22em] text-ink">We accept</p>
          <ul class="mt-4 flex flex-wrap gap-2 text-[10px] tracking-wider text-ink-soft" aria-label="Payment methods">${["FPX", "DuitNow QR", "TNG eWallet", "GrabPay", "Visa", "Mastercard"].map((m) => `<li class="border border-line bg-cream-50 px-2.5 py-1.5">${m}</li>`).join("")}</ul></div>
      </div></div>
      <div class="border-t border-line"><div class="max-w-7xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-[11px] tracking-wider text-taupe"><span>© ${new Date().getFullYear()} ${esc(S.brandFull)}. All prices in RM.</span><span>Mockup by Wartel Trading · <a class="underline" href="../">Pitch pack</a></span></div></div>
    </footer>`;
    $("#news").onsubmit = (e) => { e.preventDefault(); e.target.reset(); toast("Thank you. You are on the list."); };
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
      <a href="product.html?id=${p.id}" class="w-20 h-20 shrink-0 bg-cream-200 overflow-hidden" tabindex="-1">${photo(p)}</a>
      <div class="flex-1 min-w-0">
        <div class="flex justify-between gap-3"><p class="font-serif text-xl leading-tight text-ink">${esc(p.name)}</p><p class="text-sm text-ink whitespace-nowrap">${money((priceOf(it) || 0) * it.qty)}</p></div>
        <p class="mt-1 text-xs text-taupe">${esc(sizeLabel(it))} · ${money(priceOf(it))} each</p>
        ${it.picks ? `<p class="mt-1 text-xs text-ink-soft">${it.picks.map((x) => esc(product(x)?.name)).join(", ")}</p>` : ""}
        ${editable ? `<div class="mt-3 flex items-center justify-between">
          <div class="flex items-center border border-line"><button data-q="${i}" data-d="-1" aria-label="One less ${esc(p.name)}" class="w-8 h-8 grid place-items-center">${ic("minus", "w-3.5 h-3.5")}</button><span class="w-7 text-center text-sm" aria-label="Quantity ${it.qty}">${it.qty}</span><button data-q="${i}" data-d="1" aria-label="One more ${esc(p.name)}" class="w-8 h-8 grid place-items-center">${ic("plus", "w-3.5 h-3.5")}</button></div>
          <button data-rm="${i}" aria-label="Remove ${esc(p.name)}" class="text-[11px] uppercase tracking-[.15em] text-taupe underline underline-offset-4">Remove</button></div>` : `<p class="mt-2 text-xs text-taupe">Qty ${it.qty}</p>`}
      </div></div>`;
  }

  function renderDrawer() {
    const d = $("#drawer"); if (!d) return;
    const n = count();
    const a = document.activeElement, keep = d.contains(a) ? [...a.attributes].filter((x) => x.name.startsWith("data-")).map((x) => `[${x.name}="${x.value}"]`).join("") : "";
    d.innerHTML = `
      <div class="flex items-center justify-between px-6 h-20 border-b border-line"><h2 id="dTitle" class="font-serif text-2xl text-ink">Your bag <span class="text-taupe text-lg">(${n})</span></h2><button id="dClose" aria-label="Close bag">${ic("x", "w-6 h-6")}</button></div>
      <div class="flex-1 overflow-y-auto px-6">${n ? bag.items.map((it, i) => lineHTML(it, i)).join("") : `<div class="h-full grid place-items-center text-center"><div><p class="font-serif text-2xl text-ink">Your bag is empty</p><a href="index.html#shop" class="mt-6 inline-block border border-ink px-8 py-3.5 text-[11px] uppercase tracking-[.22em]">Shop the collection</a></div></div>`}</div>
      ${n ? `<div class="border-t border-line px-6 pt-5 pb-6 bg-cream-100">
        <div class="flex items-center gap-2 text-xs text-taupe">${ic("gift", "w-4 h-4")}Complimentary gift wrapping [confirm with MKE]</div>
        <div class="mt-4 flex justify-between text-ink"><span class="text-[12px] uppercase tracking-[.2em]">Subtotal</span><span>${money2(subtotal())}</span></div>
        <p class="mt-1 text-xs text-taupe">Shipping ${esc(shippingText())} is added at checkout. You see the full total before you pay.</p>
        <a href="checkout.html" class="mt-5 block bg-ink text-cream-50 text-center py-4 text-[12px] uppercase tracking-[.24em] hover:bg-ink-soft transition">Checkout</a>
        <button id="dKeep" class="mt-3 w-full text-[11px] uppercase tracking-[.2em] text-taupe">Continue shopping</button></div>` : ""}`;
    $("#dClose").onclick = closeDrawer; $("#dKeep") && ($("#dKeep").onclick = closeDrawer);
    d.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => { const it = bag.items[b.dataset.q]; it.qty = Math.max(1, Math.min(9, it.qty + +b.dataset.d)); save(); }));
    d.querySelectorAll("[data-rm]").forEach((b) => (b.onclick = () => { bag.items.splice(+b.dataset.rm, 1); save(); }));
    if (keep || d.contains(a) || (a && !document.contains(a) && isOpen())) (keep && d.querySelector(keep) || $("#dClose")).focus({ preventScroll: true });
  }

  function renderCount() { const c = $("#bagCount"); if (!c) return; const n = count(); c.textContent = n; c.classList.toggle("hidden", !n); $("#bagBtn")?.setAttribute("aria-label", n ? `Bag, ${n} item${n > 1 ? "s" : ""}` : "Bag, empty"); }

  function add(id, size, qty = 1, open = true, picks) {
    const pr = product(id); if (!pr) return;
    size = size || pr.sizes[0].id;
    const key = picks ? picks.join("+") : "";
    const it = bag.items.find((x) => x.id === id && x.size === size && (x.picks || []).join("+") === key);
    it ? (it.qty = Math.min(9, it.qty + qty)) : bag.items.push(picks ? { id, size, qty, picks } : { id, size, qty });
    save();
    const p = product(id);
    if (open) openDrawer(); else toast(`${p.name} added to your bag`);
  }

  /* ---------- Fill shop details into static pages (legal pages) ---------- */
  function fillDetails() {
    document.querySelectorAll("[data-biz]").forEach((e) => (e.textContent = S.business[e.dataset.biz] ?? ""));
    document.querySelectorAll("[data-shop]").forEach((e) => (e.textContent = S[e.dataset.shop] ?? ""));
    document.querySelectorAll("[data-wa]").forEach((e) => { e.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(e.dataset.wa)}`; e.target = "_blank"; e.rel = "noopener"; });
  }

  window.MKE = { $, esc, ic, bottle, photo, toast, add, bag, product, priceOf, sizeLabel, money, money2, priceHTML, fromPrice, collection, subtotal, shippingText, totalText, lineHTML, openDrawer, closeDrawer, clear: () => { bag.items = []; save(); } };
  header(); footer(); drawerShell(); renderCount(); fillDetails();
})();
