(function () {
  var gallery = document.getElementById("photo-gallery");
  var lightbox = document.getElementById("lightbox");
  if (!gallery || !lightbox) return;

  var links = Array.prototype.slice.call(gallery.querySelectorAll("a[data-lightbox-index]"));
  var img = lightbox.querySelector(".lightbox-img");
  var current = 0;
  var lastFocused = null;

  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    var innerImg = link.querySelector("img");
    img.src = link.getAttribute("href");
    img.alt = innerImg ? innerImg.alt : "";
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
})();
