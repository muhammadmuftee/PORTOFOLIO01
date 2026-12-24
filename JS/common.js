/* ==========================================
   COMMON.JS — dipakai SEMUA halaman
   Isi: efek muncul saat scroll (elemen ber-atribut data-reveal)
========================================== */

(function () {
  document.documentElement.classList.add("js");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealTargets = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((element) => {
      element.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealTargets.forEach((element, index) => {
      element.style.transitionDelay = `${(index % 4) * 75}ms`;
      revealObserver.observe(element);
    });
  }
})();
