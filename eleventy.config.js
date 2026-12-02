module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ public: "." });
  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  eleventyConfig.addCollection("concerts", (collectionApi) => {
    return collectionApi.getFilteredByGlob("src/concerts/*.md").sort((a, b) => {
      return new Date(a.data.date) - new Date(b.data.date);
    });
  });

  // A concert stays "upcoming" for its entire calendar day, regardless of its
  // start time, and only becomes "past" the following day. Comparisons are
  // date-only (local midnight), never time-of-day.
  function startOfDay(d) {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  eleventyConfig.addCollection("upcomingConcerts", (collectionApi) => {
    const today = startOfDay(new Date());
    return collectionApi
      .getFilteredByGlob("src/concerts/*.md")
      .filter((item) => startOfDay(item.data.date) >= today)
      .sort((a, b) => new Date(a.data.date) - new Date(b.data.date));
  });

  eleventyConfig.addCollection("pastConcerts", (collectionApi) => {
    const today = startOfDay(new Date());
    return collectionApi
      .getFilteredByGlob("src/concerts/*.md")
      .filter((item) => startOfDay(item.data.date) < today)
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString());

  eleventyConfig.addFilter("yearOf", (date) => new Date(date).getFullYear());

  eleventyConfig.addFilter("mapUrl", (venue, address) => {
    const query = address ? `${venue}, ${address}` : venue;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  });

  eleventyConfig.addFilter("dateDisplay", (isoDate, intlLocale) => {
    const d = new Date(isoDate);
    return d.toLocaleDateString(intlLocale || "en-GB", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  });

  eleventyConfig.addFilter("otherLocale", (locales, currentCode) => {
    return locales.find((l) => l.code !== currentCode);
  });

  eleventyConfig.addFilter("cloudSize", (count, maxCount) => {
    const minRem = 1.0;
    const maxRem = 2.75;
    const ratio = Math.sqrt(count / maxCount);
    return (minRem + (maxRem - minRem) * ratio).toFixed(2);
  });

  eleventyConfig.addFilter("songLabel", (count, localeCode) => {
    if (localeCode === "cs") {
      if (count === 1) return "píseň";
      if (count >= 2 && count <= 4) return "písně";
      return "písní";
    }
    return count === 1 ? "song" : "songs";
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
  };
};
