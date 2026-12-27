import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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
  const [show, setShow] = useState(!seen && !reduced)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!show) return
    let cancelled = false
    let settleTimer
    let exitTimer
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
      const minRevealWait = Math.max(0, 380 - (now - mountedAt))
      settleTimer = setTimeout(() => {
        if (cancelled) return
        setLoaded(true)
        sessionStorage.setItem('intro', '1')
        document.body.style.overflow = ''
        exitTimer = setTimeout(() => {
          if (!cancelled) setShow(false)
        }, 220)
      }, minRevealWait)
    })

    return () => {
      cancelled = true
      clearTimeout(safetyTimer)
      clearTimeout(settleTimer)
      clearTimeout(exitTimer)
      if (onLoad) window.removeEventListener('load', onLoad)
      document.body.style.overflow = ''
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader"
          role="status"
          aria-live="polite"
          aria-label="The Wall Building"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            pointerEvents: 'none',
            transition: { duration: 0.38, delay: 0.24, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <motion.div
            className="loader__inner"
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.985,
              transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
