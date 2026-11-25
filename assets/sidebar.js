/*
 * Perilaku sidebar yang diinginkan:
 * 1. Sidebar tidak lompat ke atas saat dropdown dibuka (Material memanggil
 *    scrollTo() programatik untuk menengahkan link aktif).
 * 2. navigation.instant mengganti seluruh .md-container — termasuk sidebar —
 *    sehingga sidebar seolah "ter-render ulang" tiap kali ada link diklik.
 *    Kita pakai ulang shell sidebar dan hanya mengganti isi <nav>-nya, supaya
 *    elemen scrollwrap tidak pernah diganti.
 * 3. Posisi scroll dipulihkan tepat setelah <nav> diganti. Mengandalkan
 *    MutationObserver tidak aman: callback bisa keburu jalan sebelum swap,
 *    lalu browser meng-clamp scroll ke 0 saat <nav> lama dilepas.
 */
(function () {
  var NAV_SELECTOR = ".md-sidebar__scrollwrap > .md-sidebar__inner > .md-nav";

  /* --- 1. Blokir scrollTo() programatik pada wrapper sidebar --- */
  var originalScrollTo = Element.prototype.scrollTo;
  Element.prototype.scrollTo = function () {
    if (this.classList && this.classList.contains("md-sidebar__scrollwrap")) {
      return;
    }
    return originalScrollTo.apply(this, arguments);
  };

  /* --- 2. Pakai ulang shell sidebar saat Material mengganti container --- */
  var originalReplaceWith = Element.prototype.replaceWith;
  Element.prototype.replaceWith = function () {
    var nodes = Array.prototype.slice.call(arguments);

    if (
      this.matches &&
      this.matches('[data-md-component="container"]') &&
      nodes[0] &&
      nodes[0].nodeType === 1
    ) {
      /* Rekam posisi scroll sebelum container lama dilepas dari DOM. */
      var states = Array.prototype.slice
        .call(this.querySelectorAll(".md-sidebar"))
        .map(function (sidebar) {
          var wrap = sidebar.querySelector(".md-sidebar__scrollwrap");
          return {
            sidebar: sidebar,
            kind: sidebar.classList.contains("md-sidebar--primary")
              ? "primary"
              : "secondary",
            wrap: wrap,
            top: wrap ? wrap.scrollTop : 0,
          };
        });
      var newContainer = nodes[0];

      /* Lakukan penggantian container seperti biasa dulu. */
      originalReplaceWith.apply(this, nodes);

      states.forEach(function (state) {
        var freshSidebar = newContainer.querySelector(
          ".md-sidebar--" + state.kind
        );
        if (!freshSidebar || !state.wrap) return;

        /* Isi nav diambil dari halaman baru (state aktif & daftar isi benar). */
        var oldNav = state.sidebar.querySelector(NAV_SELECTOR);
        var freshNav = freshSidebar.querySelector(NAV_SELECTOR);
        if (oldNav && freshNav) oldNav.replaceWith(freshNav);

        /* Shell lama dipasang kembali, termasuk scrollwrap-nya. */
        freshSidebar.replaceWith(state.sidebar);

        /* Pulihkan scroll setelah tinggi konten sempat berubah saat swap.
         * Beberapa frame dipakai karena Material menjadwalkan scroll-to-active
         * dan head-swap secara async; satu rAF saja kadang keburu ditimpa. */
        (function (wrap, top) {
          var frames = 0;
          function apply() {
            if (!wrap.isConnected) return;
            wrap.scrollTop = top;
            if (++frames < 12) requestAnimationFrame(apply);
          }
          requestAnimationFrame(apply);
          setTimeout(function () {
            if (wrap.isConnected) wrap.scrollTop = top;
          }, 250);
        })(state.wrap, state.top);
      });
      return;
    }

    return originalReplaceWith.apply(this, nodes);
  };

  /* --- 3. Jaga aria-expanded pada label setelah nav diganti --- */
  document.addEventListener(
    "change",
    function (e) {
      if (!e.target.matches || !e.target.matches(".md-nav__toggle")) return;
      var label = document.querySelector('label[for="' + e.target.id + '"]');
      if (label) {
        label.setAttribute("aria-expanded", String(e.target.checked));
      }
    },
    true
  );
})();
