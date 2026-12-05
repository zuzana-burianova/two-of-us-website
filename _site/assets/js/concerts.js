(function () {
  function mapUrl(address) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
  }

  function fmtDate(iso, intlLocale) {
    var d = new Date(iso);
    return d.toLocaleDateString(intlLocale || "en-GB", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // Re-check upcoming/past split at runtime, in case the page was built
  // before a listed show's date has actually passed.
  document.querySelectorAll(".concert-item[data-date]").forEach(function (item) {
    var isFuture = new Date(item.getAttribute("data-date")) >= new Date();
    var badge = item.querySelector(".badge-upcoming");
    if (!isFuture && badge) {
      badge.remove();
    }
  });

  var slot = document.getElementById("next-concert-slot");
  var dataEl = document.getElementById("concerts-data");
  if (slot && dataEl) {
    try {
      var lang = slot.getAttribute("data-lang") || "en";
      var intlLocale = slot.getAttribute("data-locale") || "en-GB";
      var upcomingLabel = slot.getAttribute("data-upcoming-label") || "Upcoming";
      var concerts = JSON.parse(dataEl.textContent);
      var now = new Date();
      var upcoming = concerts
        .filter(function (c) { return new Date(c.date) >= now; })
        .sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
      if (upcoming.length) {
        var c = upcoming[0];
        var title = lang === "cs" ? c.titleCs : c.title;
        var blurb = lang === "cs" ? c.blurbCs : c.blurb;
        slot.innerHTML =
          '<div class="card">' +
          '<p class="concert-date">' + fmtDate(c.date, intlLocale) + '</p>' +
          '<h3>' + title + '<span class="badge-upcoming">' + upcomingLabel + '</span></h3>' +
          (c.venue ? '<p class="concert-venue">' + (c.address ? '<a href="' + mapUrl(c.venue + ", " + c.address) + '" target="_blank" rel="noopener">' + c.venue + " — " + c.address + "</a>" : c.venue) + '</p>' : '') +
          (blurb ? '<p>' + blurb + '</p>' : '') +
          '</div>';
      }
    } catch (e) {
      /* leave default empty-state message in place */
    }
  }
})();
