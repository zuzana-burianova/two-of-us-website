(function () {
  var video = document.getElementById("hero-video");
  var toggle = document.getElementById("hero-sound-toggle");
  if (!video || !toggle) return;

  var onLabel = toggle.getAttribute("data-sound-on-label");
  var offLabel = toggle.getAttribute("data-sound-off-label");
  var icon = toggle.querySelector(".hero-sound-icon");

  toggle.addEventListener("click", function () {
    video.muted = !video.muted;
    if (!video.muted) {
      video.play().catch(function () {
        video.muted = true;
      });
    }
    var isMuted = video.muted;
    icon.textContent = isMuted ? "🔇" : "🔊";
    toggle.setAttribute("aria-label", isMuted ? onLabel : offLabel);
  });
})();
