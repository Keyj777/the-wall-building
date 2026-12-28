import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import useLocale from '../hooks/useLocale'
import { initAnalytics, revokeAnalytics } from '../lib/analytics'

export default function CookieConsent() {
  const { t, i18n } = useTranslation()
  const { lp } = useLocale()
  const [show, setShow] = useState(false)
  const cookieRef = useRef(null)

  useEffect(() => {
    let choice = null
    try {
      choice = localStorage.getItem('cookie-consent')
    } catch {
      choice = null
    }
    if (choice === 'accepted') initAnalytics()
    else if (choice === 'declined') revokeAnalytics()
    if (!choice) setShow(true)
  }, [])

  // Measures the rendered cookie banner height dynamically across all 4 languages & viewports
  // so FloatingDock lifts cleanly without overlap and animates smoothly back on close.
  useEffect(() => {
    const root = document.documentElement
    document.body.classList.toggle('cookie-open', show)
    if (!show) {
      root.style.removeProperty('--twb-cookie-h')
      return () => document.body.classList.remove('cookie-open')
    }

    const syncHeight = () => {
      const el = cookieRef.current
      if (!el) return
      const h = Math.ceil(el.getBoundingClientRect().height)
      if (h > 0) root.style.setProperty('--twb-cookie-h', `${h}px`)
    }

    syncHeight()
    const raf = requestAnimationFrame(syncHeight)
    let ro = null
    if (typeof ResizeObserver !== 'undefined' && cookieRef.current) {
      ro = new ResizeObserver(syncHeight)
      ro.observe(cookieRef.current)
    }
    window.addEventListener('resize', syncHeight, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      if (ro) ro.disconnect()
      window.removeEventListener('resize', syncHeight)
      document.body.classList.remove('cookie-open')
      root.style.removeProperty('--twb-cookie-h')
    }
  }, [show, i18n.language])

  const decide = (accepted) => {
    try {
      localStorage.setItem('cookie-consent', accepted ? 'accepted' : 'declined')
    } catch {
      // Ignore restricted storage contexts
    }
    if (accepted) initAnalytics()
    else revokeAnalytics()
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          ref={cookieRef}
          className="cookie"
          role="dialog"
          aria-label="Cookies"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="cookie__text">
            {t('cookie.text')}{' '}
            <Link className="cookie__more" to={lp('/cookies')}>{t('cookie.more')}</Link>
          </p>
          <div className="cookie__actions">
            <button className="btn btn--outline cookie__btn" onClick={() => decide(false)}>
              {t('cookie.decline')}
            </button>
            <button className="btn btn--accent cookie__btn" onClick={() => decide(true)}>
              {t('cookie.accept')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
