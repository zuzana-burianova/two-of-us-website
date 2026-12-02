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
    { threshold: 0, rootMargin: "0px 0px -40px 0px" }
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

  // Safety net: mobile Safari can restore a page from the back/forward cache
  // mid-animation, or occasionally skip an intersection callback on a fast
  // scroll. Sweep once after load and once on bfcache restore so nothing is
  // ever left permanently invisible.
  function revealAnythingInView() {
    targets.forEach(function (el) {
      if (el.classList.contains("is-visible")) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("is-visible");
        observer.unobserve(el);
      }
    });
  }
  window.addEventListener("pageshow", revealAnythingInView);
  window.setTimeout(revealAnythingInView, 1200);
})();
