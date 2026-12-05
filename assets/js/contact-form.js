(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var sendingLabel = form.getAttribute("data-sending-label");
  var successLabel = form.getAttribute("data-success-label");
  var errorLabel = form.getAttribute("data-error-label");
  var sendLabel = form.getAttribute("data-send-label");

  function encode(data) {
    return Object.keys(data)
      .map(function (key) { return encodeURIComponent(key) + "=" + encodeURIComponent(data[key]); })
      .join("&");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var formData = {};
    new FormData(form).forEach(function (value, key) { formData[key] = value; });

    submitBtn.disabled = true;
    submitBtn.textContent = sendingLabel;
    status.textContent = "";
    status.className = "form-status";

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode(formData),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Form submission failed");
        form.reset();
        var fields = form.querySelector(".form-fields");
        if (fields) fields.style.display = "none";
        status.textContent = "🎉 " + successLabel;
        status.className = "form-status form-status--success";
      })
      .catch(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = sendLabel;
        status.textContent = errorLabel;
        status.className = "form-status form-status--error";
      });
  });
})();
