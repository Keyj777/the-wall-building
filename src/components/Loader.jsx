import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import LoaderLogo from './LoaderLogo'

/**
 * Brand intro preloader — shown once per browser session until initial page & fonts settle.
 */
export default function Loader() {
  const { t } = useTranslation()
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const seen = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('intro')
  const [show, setShow] = useState(typeof window !== 'undefined' && !seen && !reduced)
  const [loaded, setLoaded] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (!show) return
    let cancelled = false
    let settleTimer
    let exitTimer
    let cleanupTimer
    let safetyTimer
    let onLoad = null

    document.body.style.overflow = 'hidden'
    const mountedAt = typeof performance !== 'undefined' ? performance.now() : Date.now()

    const waitLoad = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        resolve()
      } else {
        onLoad = () => resolve()
        window.addEventListener('load', onLoad, { once: true })
      }
    })
    const waitFonts = document.fonts?.ready?.catch(() => {}) || Promise.resolve()
    // Cap third-party script stalls so slow external tags never hold the screen hostage.
    const safetyCap = new Promise((resolve) => {
      safetyTimer = setTimeout(resolve, 2500)
    })

    Promise.race([Promise.all([waitLoad, waitFonts]), safetyCap]).then(() => {
      if (cancelled) return
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
      // Ensure the logo stays visible at least 1000 ms total before exit starts (780 ms + 220 ms bar completion),
      // without adding any extra 1s delay if actual page load already took >= 780 ms.
      const barFinishDelay = Math.max(0, 780 - (now - mountedAt))
      settleTimer = setTimeout(() => {
        if (cancelled) return
        setLoaded(true)
        sessionStorage.setItem('intro', '1')
        document.body.style.overflow = ''
        exitTimer = setTimeout(() => {
          if (cancelled) return
          setExiting(true)
          // Fallback unmount in case background-tab throttling stalls animation callbacks.
          cleanupTimer = setTimeout(() => {
            if (!cancelled) setShow(false)
          }, 600)
        }, 220)
      }, barFinishDelay)
    })

    return () => {
      cancelled = true
      clearTimeout(safetyTimer)
      clearTimeout(settleTimer)
      clearTimeout(exitTimer)
      clearTimeout(cleanupTimer)
      if (onLoad) window.removeEventListener('load', onLoad)
      document.body.style.overflow = ''
    }
  }, [show])

  if (!show) return null

  return (
    <div
      className="loader"
      role="status"
      aria-live="polite"
      aria-label="The Wall Building"
      style={{
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? 'none' : undefined,
        transition: 'opacity 460ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onTransitionEnd={(e) => {
        if (exiting && e.target === e.currentTarget && e.propertyName === 'opacity') {
          setShow(false)
        }
      }}
    >
      <div
        className="loader__inner"
        style={{
          opacity: exiting ? 0 : 1,
          transform: exiting ? 'translate3d(0, -8px, 0) scale(0.985)' : 'translate3d(0, 0, 0) scale(1)',
          transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
            <motion.div
              className="loader__logo"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              <LoaderLogo />
            </motion.div>

            <motion.span
              className="loader__tagline"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {t('loaderTagline')}
            </motion.span>

            <span className="loader__bar" aria-hidden="true">
              <motion.span
                className="loader__bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: loaded ? 1 : 0.85 }}
                transition={{ duration: loaded ? 0.22 : 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
      </div>
    </div>
  )
}
