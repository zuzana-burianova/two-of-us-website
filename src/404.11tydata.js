const activeLocales = require("./_data/activeLocales.js");

module.exports = {
  eleventyComputed: {
    locale: () => activeLocales[0],
  },
};
