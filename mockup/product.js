/* Product page: products/<id>/ and ms/produk/<id>/ (built by tools/build.js).
   The first HTML is prerendered for Google; this script only wires the buttons. */
(function () {
  const S = SHOP, { $, add, toast, views, lu, t, esc, photo, priceHTML } = MKE;
  const p = S.products.find((x) => x.id === window.PRODUCT_ID);
  if (!p) return;
  const st = { size: p.sizes[0].id, qty: 1, picks: Array(p.picks || 0).fill("") };
  const pg = $("#page");
  const pool = S.products.filter((x) => x.collection === S.bundlePool);

  /* Phones: a bar at the bottom with the price and the add button, shown once
     the main "Add to bag" button has scrolled off the top of the screen. */
  const bar = document.createElement("div");
  bar.id = "stickyBuy";
  bar.className = "off md:hidden fixed inset-x-0 bottom-0 z-40 bg-cream-50 border-t border-line px-4 py-3 flex items-center gap-3";
  document.body.appendChild(bar);
  document.body.classList.add("pb-[76px]", "md:pb-0");
  const drawBar = () => {
    const sz = p.sizes.find((x) => x.id === st.size);
    bar.innerHTML = `<div class="w-12 h-12 shrink-0 bg-cream-200 overflow-hidden" aria-hidden="true">${photo(p, "w-full h-full object-cover", true)}</div>
      <div class="min-w-0 flex-1"><p class="font-serif text-lg leading-tight text-ink truncate">${esc(p.name)}</p><p class="text-sm">${priceHTML(sz)}</p></div>
      <button id="stickyAdd" aria-label="${esc(t("sticky_add", p.name))}" class="btn-dark h-12 !py-0 !px-5 shrink-0">${p.picks ? t("choose_scents") : t("add_to_bag")}</button>`;
    $("#stickyAdd").onclick = () => $("#addBtn").click();
  };
  let io;
  const watch = () => {
    io?.disconnect();
    io = new IntersectionObserver(([e]) => bar.classList.toggle("off", e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe($("#addBtn"));
  };

  function bind() {
    pg.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => { st.size = b.dataset.s; render(); $(`[data-s="${st.size}"]`).focus(); }));
    pg.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => { const d = b.dataset.q; st.qty = Math.max(1, Math.min(9, st.qty + +d)); render(); $(`[data-q="${d}"]`).focus(); }));
    pg.querySelectorAll("[data-pick]").forEach((sel) => (sel.onchange = () => {
      const i = +sel.dataset.pick, x = pool.find((y) => y.id === sel.value);
      st.picks[i] = sel.value;
      sel.classList.toggle("border-ink", !!sel.value); sel.classList.toggle("border-line", !sel.value);
      $(`[data-thumb="${i}"]`).innerHTML = x ? photo(x, "w-full h-full object-cover", true) : i + 1;
    }));
    const ready = () => {
      if (!p.picks || st.picks.every(Boolean)) return true;
      toast(t("choose_all", p.picks));
      const el = $(`[data-pick="${st.picks.findIndex((v) => !v)}"]`);
      el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus({ preventScroll: true });
      return false;
    };
    const picks = () => (p.picks ? [...st.picks] : undefined);
    $("#addBtn").onclick = () => ready() && add(p.id, st.size, st.qty, true, picks());
    $("#buyBtn").onclick = () => { if (!ready()) return; add(p.id, st.size, st.qty, false, picks()); location.href = lu("checkout.html"); };
    drawBar(); watch();
  }
  function render() { pg.innerHTML = views.product(p, st); bind(); }
  pg.children.length ? bind() : render();
})();
