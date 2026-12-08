import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';
import { getLangFromPath } from './routes';

const initialLang =
  typeof window !== 'undefined' ? getLangFromPath(window.location.pathname) : 'az';

i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: initialLang,
    fallbackLng: 'az',
    supportedLngs: ['az', 'en', 'ru'],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: '/loc/{{lng}}/{{ns}}.json',
    },
    ns: ['translation'],
    defaultNS: 'translation',
  });

export default i18n;
