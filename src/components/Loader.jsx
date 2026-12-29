import { startTransition, useEffect, useLayoutEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import LoaderLogo from './LoaderLogo'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Brand intro preloader — shown once per browser session until initial page & fonts settle.
 */
export default function Loader() {
  const { t } = useTranslation()
  const [show, setShow] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [exiting, setExiting] = useState(false)
  const hasEarlySplash = typeof window !== 'undefined' && typeof window.__twbSplashAt === 'number'

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try {
      seen = Boolean(sessionStorage.getItem('intro'))
    } catch {
      seen = false
    }
    if (!seen && !reduced) {
      startTransition(() => setShow(true))
      return
    }
    document.getElementById('twb-early-loader')?.remove()
  }, [])

  useIsomorphicLayoutEffect(() => {
    if (!show) return
    document.getElementById('twb-early-loader')?.remove()
  }, [show])

  useEffect(() => {
    if (!show) return
    let cancelled = false
    let settleTimer
    let exitTimer
    let cleanupTimer
    let safetyTimer
    let onLoad = null

    document.body.style.overflow = 'hidden'
    const mountedAt =
      typeof window !== 'undefined' && typeof window.__twbSplashAt === 'number'
        ? window.__twbSplashAt
        : typeof performance !== 'undefined'
          ? performance.now()
          : Date.now()

    let onHeroDone = null
    const heroImg = typeof document !== 'undefined'
      ? document.querySelector('.home-hero__img, .page-hero__img, .procurement-hero__img')
      : null
    const waitHero = new Promise((resolve) => {
      if (!heroImg || (heroImg.complete && heroImg.naturalWidth > 0)) {
        resolve()
        return
      }
      onHeroDone = () => resolve()
      heroImg.addEventListener('load', onHeroDone, { once: true })
      heroImg.addEventListener('error', onHeroDone, { once: true })
    })
    const waitFonts = document.fonts?.ready?.catch(() => {}) || Promise.resolve()
    // Cap external/slow asset waits at 1050ms from initial splash paint so LCP never stalls on below-fold images.
    const elapsedAtMount = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - mountedAt
    const safetyMs = Math.max(0, 1050 - elapsedAtMount)
    const safetyCap = new Promise((resolve) => {
      safetyTimer = setTimeout(resolve, safetyMs)
    })

    Promise.race([Promise.all([waitHero, waitFonts]), safetyCap]).then(() => {
      if (cancelled) return
      const now = typeof performance !== 'undefined' ? performance.now() : Date.now()
      // Ensure the logo stays visible at least 1000 ms total before exit starts (780 ms + 220 ms bar completion).
      const barFinishDelay = Math.max(0, 780 - (now - mountedAt))
      settleTimer = setTimeout(() => {
        if (cancelled) return
        setLoaded(true)
        try {
          sessionStorage.setItem('intro', '1')
        } catch {
          // Ignore restricted storage contexts
        }
        document.body.style.overflow = ''
        exitTimer = setTimeout(() => {
          if (cancelled) return
          setExiting(true)
          cleanupTimer = setTimeout(() => {
            if (!cancelled) setShow(false)
          }, 420)
        }, 220)
      }, barFinishDelay)
    })

    return () => {
      cancelled = true
      clearTimeout(safetyTimer)
      clearTimeout(settleTimer)
      clearTimeout(exitTimer)
      clearTimeout(cleanupTimer)
      if (heroImg && onHeroDone) {
        heroImg.removeEventListener('load', onHeroDone)
        heroImg.removeEventListener('error', onHeroDone)
      }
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
        transition: 'opacity 360ms cubic-bezier(0.4, 0, 0.2, 1)',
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
          transition: 'opacity 320ms cubic-bezier(0.4, 0, 0.2, 1), transform 320ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
            <motion.div
              className="loader__logo"
              initial={hasEarlySplash ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <LoaderLogo />
            </motion.div>

            <motion.span
              className="loader__tagline"
              initial={hasEarlySplash ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: hasEarlySplash ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {t('loaderTagline')}
            </motion.span>

            <span className="loader__bar" aria-hidden="true">
              <motion.span
                className="loader__bar-fill"
                initial={{ scaleX: hasEarlySplash ? 0.38 : 0 }}
                animate={{ scaleX: loaded ? 1 : 0.85 }}
                transition={{ duration: loaded ? 0.22 : 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
      </div>
    </div>
  )
}
