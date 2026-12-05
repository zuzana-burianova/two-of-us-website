(function () {
  var video = document.getElementById("hero-video");
  if (!video) return;

  // The hero background loop is built from 29 distinct 5-second segments
  // concatenated together. Start playback at a random segment on each page
  // load so repeat visitors don't always see the same opening shot. Once the
  // video reaches its natural end it loops back to true position 0 and plays
  // straight through, which is expected and fine.
  var SEGMENT_COUNT = 29;
  var SEGMENT_LENGTH = 5;

  function randomizeStart() {
    var offset = Math.floor(Math.random() * SEGMENT_COUNT) * SEGMENT_LENGTH;
    try {
      video.currentTime = offset;
    } catch (err) {
      // Some browsers throw if metadata isn't loaded yet; retry once it is.
    }
  }

  if (video.readyState >= 1) {
    randomizeStart();
  } else {
    video.addEventListener("loadedmetadata", randomizeStart, { once: true });
  }
})();
