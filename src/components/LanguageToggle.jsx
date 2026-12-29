import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  LANGUAGE_OPTIONS,
  buildLocalePath,
  extractLocaleRoute,
  i18nToUrlLang,
  normalizeI18nLang,
  toHtmlLangAttr,
} from '../lib/locale'
import { ensureBrandCategoryLocale, ensureLocaleLoaded } from '../lib/localeStore'

export default function LanguageToggle({ className = '' }) {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [switchingTo, setSwitchingTo] = useState(null)
  const rootRef = useRef(null)

  const lang = normalizeI18nLang(i18n.language)
  const activeOption = LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0]
  const { basePath } = extractLocaleRoute(location.pathname)
  const tail = `${basePath}${location.search || ''}${location.hash || ''}`

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const getTargetPath = (targetCode) => {
    if (targetCode === 'en' && basePath === '/') {
      return `/${location.search || ''}${location.hash || ''}`
    }
    return buildLocalePath(tail, i18nToUrlLang(targetCode))
  }

  const switchLang = async (targetCode) => {
    if (targetCode === lang && extractLocaleRoute(location.pathname).isPrefixed) {
      setOpen(false)
      return
    }
    setSwitchingTo(targetCode)
    try {
      if (targetCode !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', targetCode)
      } else if (lang !== 'ar' && typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem('twb_last_ltr_lang', lang)
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('lang', targetCode)
      }
    } catch {
      // Ignore restricted storage contexts
    }

    const nextPath = getTargetPath(targetCode)
    try {
      const tasks = [ensureLocaleLoaded(targetCode, nextPath)]
      if (basePath.startsWith('/brands/') && targetCode !== 'en') {
        const slug = basePath.slice('/brands/'.length).replace(/\/+$/, '')
        if (slug) {
          const { getProcurementBrand } = await import('../data/procurementBrandsIndex')
          const brandEntry = getProcurementBrand(slug)
          if (brandEntry) {
            tasks.push(ensureBrandCategoryLocale(targetCode, brandEntry.detailModule || brandEntry.category))
          }
        }
      }
      await Promise.all(tasks)
    } catch {
      // Fallback safely to English strings if offline during switch
    }

    await i18n.changeLanguage(targetCode)
    setSwitchingTo(null)
    setOpen(false)
    navigate(nextPath)
  }

  const baseUrl = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

  return (
    <div
      ref={rootRef}
      className={`lang-toggle ${open ? 'lang-toggle--open' : ''} ${className}`.trim()}
      dir="ltr"
    >
      <button
        type="button"
        className="lang-toggle__trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t('labels.selectLanguage', {
          defaultValue: 'Language: {{name}}',
          name: activeOption.nativeName,
        })}
      >
        <svg
          className="lang-toggle__globe"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span className="lang-toggle__current">{activeOption.shortLabel}</span>
        <svg
          className="lang-toggle__chev"
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m3 4.5 3 3 3-3" />
        </svg>
      </button>

      {open && (
        <div
          className="lang-toggle__menu"
          role="menu"
          aria-label={t('labels.languageMenu', { defaultValue: 'Languages' })}
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const isActive = opt.code === lang
            const isBusy = switchingTo === opt.code
            const targetPath = getTargetPath(opt.code)
            return (
              <a
                key={opt.code}
                href={`${baseUrl}${targetPath}`}
                role="menuitemradio"
                aria-checked={isActive}
                aria-current={isActive ? 'true' : undefined}
                lang={toHtmlLangAttr(opt.code)}
                dir={opt.dir}
                className={`lang-toggle__item${isActive ? ' lang-toggle__item--active' : ''}${isBusy ? ' lang-toggle__item--loading' : ''}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
                  e.preventDefault()
                  switchLang(opt.code)
                }}
              >
                <span className="lang-toggle__code" dir="ltr">{opt.shortLabel}</span>
                <span className="lang-toggle__native">{opt.nativeName}</span>
                <span className="lang-toggle__dot" aria-hidden="true" />
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
