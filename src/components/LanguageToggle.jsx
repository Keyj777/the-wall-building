import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { buildLocalePath, extractLocaleRoute, i18nToUrlLang, normalizeI18nLang } from '../lib/locale'

const LANGS = [
  { code: 'uk', label: 'UA' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
]

export default function LanguageToggle({ className = '' }) {
  const { i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const lang = normalizeI18nLang(i18n.language)

  const switchLang = (targetCode) => {
    try {
      if (targetCode !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', targetCode)
      } else if (lang !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', lang)
      }
    } catch {
      // Ignore restricted storage contexts
    }

    const { isPrefixed, basePath } = extractLocaleRoute(location.pathname)
    const tail = `${basePath}${location.search || ''}${location.hash || ''}`

    i18n.changeLanguage(targetCode)

    if (isPrefixed || targetCode === 'ar') {
      navigate(buildLocalePath(tail, i18nToUrlLang(targetCode)))
    }
  }

  return (
    <div className={`lang-toggle ${className}`.trim()} role="group" aria-label="Language" dir="ltr">
      {LANGS.map((l, i) => (
        <span key={l.code} style={{ display: 'contents' }}>
          {i > 0 && <span className="lang-toggle__sep" aria-hidden="true">/</span>}
          <button
            type="button"
            className={`lang-toggle__opt${lang === l.code ? ' lang-toggle__opt--active' : ''}`}
            onClick={() => switchLang(l.code)}
            aria-label={`Switch language to ${l.label}`}
            aria-current={lang === l.code ? 'true' : undefined}
          >
            {l.label}
          </button>
        </span>
      ))}
    </div>
  )
}
