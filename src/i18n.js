import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import uiEn from './locales/ui/en'
import {
  VALID_I18N_LANGS,
  extractLocaleRoute,
  getSavedLtrLang,
  normalizeI18nLang,
  syncDocumentLocale,
} from './lib/locale'
import { setUiBundleRegistrar } from './lib/localeStore'

// Base English UI stays bundled (~4 KB gz) for instant zero-CLS first paint;
// uk, ru, ar, de, fr, nl, zh, tr UI bundles load on demand via localeStore.js.
const resources = {
  en: { translation: uiEn },
}

function getInitialLanguage() {
  if (typeof window !== 'undefined') {
    const route = extractLocaleRoute(window.location.pathname)
    if (route.isPrefixed && route.i18nLang) return route.i18nLang
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
      if (saved && VALID_I18N_LANGS.includes(saved)) return saved
    } catch {
      // Ignore restricted storage contexts
    }
    return getSavedLtrLang()
  }
  return 'en'
}

const initialLng = getInitialLanguage()

i18n.use(initReactI18next).init({
  resources,
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

setUiBundleRegistrar((lng, bundle) => {
  if (!i18n.hasResourceBundle(lng, 'translation')) {
    i18n.addResourceBundle(lng, 'translation', bundle, true, true)
  }
})

if (typeof window !== 'undefined') {
  syncDocumentLocale(i18n.language)
  i18n.on('languageChanged', (lng) => {
    const norm = normalizeI18nLang(lng)
    syncDocumentLocale(norm)
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem('lang', norm)
      if (norm !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', norm)
      }
    } catch {
      // Ignore restricted storage contexts
    }
  })
}

export default i18n
