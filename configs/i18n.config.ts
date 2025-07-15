import deLocale from '../assets/locales/de-locale'
import enLocale from '../assets/locales/en-locale'
import frLocale from '../assets/locales/fr-locale'
import itLocale from '../assets/locales/it-locale'

export default defineI18nConfig(() => ({
  legacy: false,
  defaultLocale: 'en',
  locales: ['en', 'fr', 'de', 'it'],
  messages: {
    en: enLocale,
    fr: frLocale,
    de: deLocale,
    it: itLocale,
  },
}))
