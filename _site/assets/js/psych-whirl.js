(function () {
  var bg = document.getElementById("psych-bg");
  if (!bg) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sparkColors = ["#e8972c", "#c4328f", "#256267", "#a33429", "#5b2a86", "#e2679a"];

  function spawnBurst(x, y) {
    var count = 14;
    for (var i = 0; i < count; i++) {
      var spark = document.createElement("span");
      spark.className = "psych-spark";
      var angle = (360 / count) * i + (Math.random() * 20 - 10);
      var distance = 120 + Math.random() * 160;
      spark.style.setProperty("--angle", angle + "deg");
      spark.style.setProperty("--distance", distance + "px");
      spark.style.setProperty("--spark-color", sparkColors[i % sparkColors.length]);
      spark.style.left = x + "px";
      spark.style.top = y + "px";
      document.body.appendChild(spark);
      spark.addEventListener("animationend", function () {
        this.remove();
      });
    }
  }

  bg.addEventListener("dblclick", function (e) {
    // Re-trigger cleanly even on rapid repeat double-clicks.
    bg.classList.remove("is-whirling");
    void bg.offsetWidth;
    bg.classList.add("is-whirling");

    if (!reduceMotion) {
      spawnBurst(e.clientX, e.clientY);
    }
  });

  bg.addEventListener("animationend", function (e) {
    if (e.animationName === "psychWhirl") {
      bg.classList.remove("is-whirling");
    }
  });
})();
