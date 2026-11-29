// Controls which languages actually get built as pages.
// Temporarily English-only — flip this back to the full list to re-enable
// Czech. Nothing in locales.json or site.json needs to change to restore it.
const locales = require("./locales.json");

module.exports = locales.filter((l) => l.code === "en");
