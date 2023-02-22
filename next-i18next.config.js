const path = require('path')

module.exports = {
    i18n: {
      defaultLocale: "ar",
      locales: ["ar", "tr", "en"],
    },
    localePath: path.resolve('./public/locales/')
  };