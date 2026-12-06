/*
 * Perilaku sidebar yang diinginkan:
 * 1. Sidebar tidak lompat ke atas saat dropdown dibuka (Material memanggil
 *    scrollTo() programatik untuk menengahkan link aktif).
 * 2. navigation.instant mengganti seluruh .md-container — termasuk sidebar —
 *    sehingga sidebar seolah "ter-render ulang" tiap kali ada link diklik.
 *    Kita biarkan DOM baru tetap dipakai (agar state internal Material tetap
 *    valid), lalu pulihkan posisi scroll sidebar.
 * 3. Posisi scroll dipulihkan tepat setelah container diganti. Mengandalkan
 *    MutationObserver tidak aman: callback bisa keburu jalan sebelum swap,
 *    lalu browser meng-clamp scroll ke 0 saat <nav> lama dilepas.
 */
(function () {
  /* --- 1. Blokir scrollTo() programatik pada wrapper sidebar --- */
  var originalScrollTo = Element.prototype.scrollTo;
  Element.prototype.scrollTo = function () {
    if (this.classList && this.classList.contains("md-sidebar__scrollwrap")) {
      return;
    }
    return originalScrollTo.apply(this, arguments);
  };

  /* --- 2. Pulihkan posisi scroll sidebar saat Material mengganti container --- */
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
        .call(this.querySelectorAll(".md-sidebar__scrollwrap"))
        .map(function (wrap) {
          var sidebar = wrap.closest(".md-sidebar");
          return {
            kind:
              sidebar && sidebar.classList.contains("md-sidebar--primary")
                ? "primary"
                : "secondary",
            top: wrap.scrollTop,
          };
        });
      var newContainer = nodes[0];

      /* Lakukan penggantian container seperti biasa dulu. */
      originalReplaceWith.apply(this, nodes);

      states.forEach(function (state) {
        var freshSidebar = newContainer.querySelector(
          ".md-sidebar--" + state.kind
        );
        if (!freshSidebar) return;
        var wrap = freshSidebar.querySelector(".md-sidebar__scrollwrap");
        if (!wrap) return;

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
        })(wrap, state.top);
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
