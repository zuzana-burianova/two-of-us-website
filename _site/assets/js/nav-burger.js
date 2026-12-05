(function () {
  var burger = document.getElementById("nav-burger-btn");
  var links = document.getElementById("nav-links");
  if (!burger || !links) return;

  function setOpen(open) {
    burger.classList.toggle("is-open", open);
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  burger.addEventListener("click", function () {
    setOpen(!links.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("is-open")) {
      setOpen(false);
      burger.focus();
    }
  });
})();
