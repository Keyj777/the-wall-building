import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { localize } from '../lib/localize'
import { buildLocalePath, extractLocaleRoute, i18nToUrlLang, normalizeI18nLang } from '../lib/locale'

/**
 * Current language, RTL flag, `loc()` leaf resolver, prefix-preserving `lp(path)` builder,
 * and `tx()` UI dictionary reader supporting structured objects.
 */
export default function useLocale() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()
  const lang = normalizeI18nLang(i18n.language)
  const { prefix } = extractLocaleRoute(pathname)

  return {
    lang,
    urlLang: prefix || i18nToUrlLang(lang),
    isRtl: lang === 'ar',
    loc: (node) => localize(node, lang),
    lp: (to) => buildLocalePath(to, prefix),
    tx: (key, opts) => t(key, { returnObjects: true, ...opts }),
  }
}
