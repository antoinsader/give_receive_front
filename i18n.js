import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import translationAR from "./public/locales/ar.json";
import translationTR from "./public/locales/tr.json";
import translationEN from "./public/locales/en.json";

const resources = {
  en: {
    translation: translationEN,
  },
  ar: {
    translation: translationAR,
  },
  tr: {
    translation: translationTR,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources: resources,
    lmg:'ar',
    fallbackLng: "ar",
  });

export default i18n;
