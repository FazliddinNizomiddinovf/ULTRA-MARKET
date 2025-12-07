import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import uzLanguage from "../../public/language/uz.json"
import enLanguage from "../../public/language/en.json"
import ruLanguage from "../../public/language/ru.json"

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    lng: "uz",
    fallbackLng: 'ru',
    resources: {
      uz: { translation: uzLanguage },
      ru: { translation: ruLanguage },
      en: { translation: enLanguage }
    }
  });

export default i18n;