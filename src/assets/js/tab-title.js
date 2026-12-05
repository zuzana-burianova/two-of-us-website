(function () {
  if (typeof document.hidden === "undefined") return;

  var originalTitle = document.title;
  var awayTitle = "🎸 Come back? — " + originalTitle;

  document.addEventListener("visibilitychange", function () {
    document.title = document.hidden ? awayTitle : originalTitle;
  });
})();
