(function () {
  var gallery = document.getElementById("photo-gallery");
  var lightbox = document.getElementById("lightbox");
  if (!gallery || !lightbox) return;

  var links = Array.prototype.slice.call(gallery.querySelectorAll("a[data-lightbox-index]"));
  var thumbs = Array.prototype.slice.call(lightbox.querySelectorAll(".lightbox-thumb"));
  var stage = lightbox.querySelector(".lightbox-stage");
  var img = lightbox.querySelector(".lightbox-img");
  var counter = lightbox.querySelector(".lightbox-counter");
  var caption = lightbox.querySelector(".lightbox-caption");
  var current = 0;
  var lastFocused = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function preload(index) {
    var link = links[(index + links.length) % links.length];
    if (!link) return;
    var pre = new Image();
    pre.src = link.getAttribute("href");
  }

  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    var innerImg = link.querySelector("img");
    var alt = innerImg ? innerImg.alt : "";
    var captionText = link.getAttribute("data-caption") || alt;

    function apply() {
      img.src = link.getAttribute("href");
      img.alt = alt;
      caption.textContent = captionText;
      counter.textContent = (current + 1) + " / " + links.length;
      thumbs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === current);
      });
      var activeThumb = thumbs[current];
      if (activeThumb) activeThumb.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
    }

    if (reduceMotion) {
      apply();
    } else {
      img.classList.add("is-switching");
      window.setTimeout(function () {
        apply();
        img.classList.remove("is-switching");
      }, 120);
    }

    preload(current + 1);
    preload(current - 1);
  }

  function open(index) {
    lastFocused = document.activeElement;
    show(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function close() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      open(i);
    });
  });

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () { show(i); });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () { show(current - 1); });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () { show(current + 1); });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Swipe support for touch devices
  var touchStartX = null;
  stage.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    var delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      if (delta < 0) show(current + 1);
      else show(current - 1);
    }
    touchStartX = null;
  }, { passive: true });
})();
