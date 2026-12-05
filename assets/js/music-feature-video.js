(function () {
  var video = document.getElementById("music-feature-video");
  var toggle = document.getElementById("music-feature-sound-toggle");
  if (!video || !toggle) return;

  var onLabel = toggle.getAttribute("data-sound-on-label");
  var offLabel = toggle.getAttribute("data-sound-off-label");
  var icon = toggle.querySelector(".music-feature-sound-icon");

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
    toggle.classList.toggle("is-playing", !isMuted);
  });
})();
