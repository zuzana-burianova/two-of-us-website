(function () {
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  var targets = document.querySelectorAll(".section, .page-hero");
  if (!targets.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  targets.forEach(function (el, i) {
    el.classList.add("reveal-on-scroll");
    // Reveal the very first panel immediately so there's no awkward blank-on-load moment.
    if (i === 0) {
      requestAnimationFrame(function () {
        el.classList.add("is-visible");
      });
    } else {
      observer.observe(el);
    }
  });
})();
