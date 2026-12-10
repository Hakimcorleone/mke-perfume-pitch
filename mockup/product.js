/* Product page: products/<id>/ and ms/produk/<id>/ (built by tools/build.js).
   The first HTML is prerendered for Google; this script only wires the buttons. */
(function () {
  const S = SHOP, { $, add, toast, views, lu, t } = MKE;
  const p = S.products.find((x) => x.id === window.PRODUCT_ID);
  if (!p) return;
  const st = { size: p.sizes[0].id, qty: 1, picks: Array(p.picks || 0).fill("") };
  const pg = $("#page");

  function bind() {
    pg.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => { st.size = b.dataset.s; render(); $(`[data-s="${st.size}"]`).focus(); }));
    pg.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => { const d = b.dataset.q; st.qty = Math.max(1, Math.min(9, st.qty + +d)); render(); $(`[data-q="${d}"]`).focus(); }));
    pg.querySelectorAll("[data-pick]").forEach((sel) => (sel.onchange = () => { st.picks[+sel.dataset.pick] = sel.value; sel.classList.toggle("border-ink", !!sel.value); sel.classList.toggle("border-line", !sel.value); }));
    const ready = () => { if (!p.picks || st.picks.every(Boolean)) return true; toast(t("choose_all", p.picks)); $(`[data-pick="${st.picks.findIndex((v) => !v)}"]`).focus(); return false; };
    const picks = () => (p.picks ? [...st.picks] : undefined);
    $("#addBtn").onclick = () => ready() && add(p.id, st.size, st.qty, true, picks());
    $("#buyBtn").onclick = () => { if (!ready()) return; add(p.id, st.size, st.qty, false, picks()); location.href = lu("checkout.html"); };
  }
  function render() { pg.innerHTML = views.product(p, st); bind(); }
  pg.children.length ? bind() : render();
})();
