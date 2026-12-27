import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { scrollToTop } from '../hooks/useLenis'
import { contact, getWhatsappUrl } from '../data/site'
import { trackContactClick } from '../lib/analytics'
import useLocale from '../hooks/useLocale'

/**
 * Unified floating action dock (Scroll-to-top + Quick contact).
 * Stays pinned in the bottom-right corner across LTR and RTL locales.
 */
export default function FloatingDock() {
  const { t } = useTranslation()
  const { lang } = useLocale()
  const reduced = useReducedMotion()
  const dockRef = useRef(null)
  const [showTop, setShowTop] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const tgUrl = contact.socials.find((s) => s.label === 'Telegram')?.href || 'https://t.me/The_Wall_Building'
  const waUrl = getWhatsappUrl(lang)

  const topMotion = reduced
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 0 }, transition: { duration: 0 } }
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 8 }, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }

  const menuMotion = reduced
    ? { initial: { opacity: 1, x: 0 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 0 }, transition: { duration: 0 } }
    : { initial: { opacity: 0, x: 8 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 8 }, transition: { duration: 0.24, ease: [0.4, 0, 0.2, 1] } }

  return (
    <div ref={dockRef} className="dock" aria-label={t('labels.quickContact')}>
      <AnimatePresence>
        {showTop && (
          <motion.div className="dock__top-wrap" {...topMotion}>
            <button
              type="button"
              className="dock__btn dock__btn--top"
              onClick={() => scrollToTop(false)}
              aria-label={t('footer.backToTop')}
            >
              <svg className="dock__icon" viewBox="0 0 22 22" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path
                  d="M11 16.5V5.5M6.5 10L11 5.5L15.5 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="dock__menu">
        <AnimatePresence>
          {open && (
            <motion.div className="dock__menu-items" {...menuMotion}>
              <a
                className="dock__btn dock__btn--tg"
                href={tgUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                onClick={() => trackContactClick('telegram', 'floating_dock')}
              >
                <svg className="dock__icon" viewBox="0 0 22 22" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path
                    d="M19.25 3.75L2.75 10.25L8.35 12.35L15.95 6.25L10.55 13.35L14.75 16.5L19.25 3.75Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.35 12.35L9.7 16.8L11.85 14.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                className="dock__btn dock__btn--wa"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() => trackContactClick('whatsapp', 'floating_dock')}
              >
                <svg className="dock__icon" viewBox="0 0 22 22" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path
                    d="M11 3.25A7.75 7.75 0 0 0 4.32 14.9L3.25 18.75L7.2 17.72A7.75 7.75 0 1 0 11 3.25Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.6 8.2C8.8 8 9.1 8.05 9.25 8.3L9.9 9.45C10.02 9.67 9.98 9.93 9.8 10.1L9.4 10.5C9.95 11.4 10.65 12.1 11.55 12.65L11.95 12.25C12.12 12.07 12.38 12.03 12.6 12.15L13.75 12.8C14 12.95 14.05 13.25 13.85 13.45L13.55 13.75C13.1 14.2 12.4 14.37 11.75 14.17C9.9 13.62 8.35 12.07 7.8 10.22C7.6 9.57 7.77 8.87 8.22 8.42L8.6 8.2Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={`dock__btn dock__btn--contact${open ? ' dock__btn--contact-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? t('labels.closeContactMenu') : t('labels.openContactMenu')}
          aria-expanded={open}
        >
          {open ? (
            <svg className="dock__icon" viewBox="0 0 22 22" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path
                d="M6.5 6.5L15.5 15.5M15.5 6.5L6.5 15.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg className="dock__icon" viewBox="0 0 22 22" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path
                d="M4.9 14.41A8 6.75 0 1 1 7.95 16.42L3.35 17.85Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="8.1" cy="10.25" r="0.9" fill="currentColor" />
              <circle cx="11.1" cy="10.25" r="0.9" fill="currentColor" />
              <circle cx="14.1" cy="10.25" r="0.9" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
