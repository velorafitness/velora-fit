import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import pl from '@/locales/pl/common.json';
import en from '@/locales/en/common.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pl: { common: pl },
      en: { common: en }
    },
    fallbackLng: 'pl',
    supportedLngs: ['pl', 'en'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'velora:lang',
      caches: ['localStorage']
    }
  });

export default i18n;
