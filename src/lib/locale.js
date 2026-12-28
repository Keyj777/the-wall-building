export const SITE_URL = 'https://thewallbuilding.com'

export const URL_LANGS = ['ua', 'ru', 'en', 'ar']
export const VALID_I18N_LANGS = ['uk', 'ru', 'en', 'ar']
export const LTR_I18N_LANGS = ['uk', 'ru', 'en']

export const URL_TO_I18N = {
  ua: 'uk',
  ru: 'ru',
  en: 'en',
  ar: 'ar',
}

export const I18N_TO_URL = {
  uk: 'ua',
  ru: 'ru',
  en: 'en',
  ar: 'ar',
}

export const OG_LOCALES = {
  uk: 'uk_UA',
  ru: 'ru_RU',
  en: 'en_AE',
  ar: 'ar_AE',
}

export const HREFLANG_MAP = {
  ua: 'uk',
  ru: 'ru',
  en: 'en',
  ar: 'ar-AE',
}

export function normalizeI18nLang(lang) {
  const code = String(lang || '').toLowerCase()
  if (code.startsWith('ar')) return 'ar'
  if (code.startsWith('uk') || code.startsWith('ua')) return 'uk'
  if (code.startsWith('ru')) return 'ru'
  if (code.startsWith('en')) return 'en'
  return 'en'
}

export function normalizeUrlLang(param) {
  const key = String(param || '').toLowerCase()
  return URL_LANGS.includes(key) ? key : null
}

export function urlLangToI18n(urlLang) {
  const norm = normalizeUrlLang(urlLang)
  return norm ? URL_TO_I18N[norm] : null
}

export function i18nToUrlLang(i18nLang) {
  return I18N_TO_URL[normalizeI18nLang(i18nLang)] || 'en'
}

/**
 * Parses a router pathname into optional language prefix ('ua' | 'ru' | 'en' | 'ar')
 * and unprefixed normalized base path ('/', '/about', '/services/turnkey', etc.).
 */
export function extractLocaleRoute(pathname = '/') {
  const clean = String(pathname || '/').split('?')[0].split('#')[0] || '/'
  const match = clean.match(/^\/(ua|ru|en|ar)(\/.*)?$/i)
  if (!match) {
    const base = clean === '/' ? '/' : clean.replace(/\/+$/, '') || '/'
    return {
      isPrefixed: false,
      prefix: null,
      i18nLang: null,
      basePath: base,
    }
  }
  const prefix = match[1].toLowerCase()
  const rawTail = match[2] || '/'
  const basePath = rawTail === '/' ? '/' : rawTail.replace(/\/+$/, '') || '/'
  return {
    isPrefixed: true,
    prefix,
    i18nLang: URL_TO_I18N[prefix],
    basePath,
  }
}

/**
 * Resolves an internal app path (keeping optional ?query and #hash) for the given URL prefix.
 */
export function buildLocalePath(rawTarget = '/', urlPrefix = null) {
  const target = String(rawTarget || '/')
  const hashIdx = target.indexOf('#')
  const qIdx = target.indexOf('?')
  let cutIdx = target.length
  if (qIdx !== -1) cutIdx = Math.min(cutIdx, qIdx)
  if (hashIdx !== -1) cutIdx = Math.min(cutIdx, hashIdx)

  const pathPart = target.slice(0, cutIdx) || '/'
  const suffix = target.slice(cutIdx)
  const normPath = pathPart === '/' ? '/' : `/${pathPart.replace(/^\/+|\/+$/g, '')}`

  if (!urlPrefix) return `${normPath}${suffix}`
  const normPrefix = normalizeUrlLang(urlPrefix)
  if (!normPrefix) return `${normPath}${suffix}`
  return normPath === '/' ? `/${normPrefix}/${suffix}` : `/${normPrefix}${normPath}${suffix}`
}

/**
 * Builds canonical reciprocal hreflang alternates for all 4 indexable languages + x-default.
 */
export function buildHreflangAlternates(basePath = '/') {
  const cleanBase = basePath === '/' || !basePath ? '/' : `/${String(basePath).replace(/^\/+|\/+$/g, '')}`
  const tail = cleanBase === '/' ? '/' : cleanBase

  return [
    ...URL_LANGS.map((u) => ({
      hreflang: HREFLANG_MAP[u],
      // Unify English home onto `/` so `/` and `/en/` never compete in search or hreflang clusters.
      href: u === 'en' && tail === '/' ? '/' : `/${u}${tail}`,
      urlLang: u,
    })),
    {
      hreflang: 'x-default',
      href: tail === '/' ? '/' : `/en${tail}`,
      urlLang: 'en',
    },
  ]
}

/**
 * Synchronizes <html lang dir> and lazily injects the local IBM Plex Sans Arabic CSS
 * ONLY when Arabic ('ar') is active so UA / RU / EN incur zero Arabic font downloads.
 */
export function syncDocumentLocale(lang) {
  if (typeof document === 'undefined') return
  const norm = normalizeI18nLang(lang)
  const isRtl = norm === 'ar'
  document.documentElement.lang = norm
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr'

  if (isRtl) {
    const existing = document.getElementById('twb-arabic-font')
    if (!existing) {
      const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
      const link = document.createElement('link')
      link.id = 'twb-arabic-font'
      link.rel = 'stylesheet'
      link.href = `${base.replace(/\/$/, '')}/fonts/ibm-plex-sans-arabic.css`
      document.head.appendChild(link)
    }
  }
}

export function getSavedLtrLang() {
  try {
    if (typeof sessionStorage !== 'undefined') {
      const s = sessionStorage.getItem('twb_last_ltr_lang')
      if (s && LTR_I18N_LANGS.includes(s)) return s
    }
    if (typeof localStorage !== 'undefined') {
      const l = localStorage.getItem('lang')
      if (l && LTR_I18N_LANGS.includes(l)) return l
    }
  } catch {
    // Ignore restricted storage contexts
  }
  return 'en'
}
