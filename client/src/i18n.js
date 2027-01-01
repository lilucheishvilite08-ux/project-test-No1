import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import english from "./translations/en.json";
import georgian from "./translations/ka.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: english,
    },
    ka: {
      translation: georgian,
    },
  },

  lng: localStorage.getItem("language") || "ka",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
