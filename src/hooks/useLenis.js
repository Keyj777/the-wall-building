import { useEffect } from 'react'
import Lenis from 'lenis'

// Module-scoped singleton so route changes can reset the scroll position.
let lenisInstance = null

export function scrollToTop(immediate = true) {
  if (lenisInstance) lenisInstance.scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function scrollToElement(el, offset = -96) {
  if (!el) return
  if (lenisInstance) lenisInstance.scrollTo(el, { offset, immediate: false })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const DESKTOP_LENIS_MQ = '(min-width: 768px) and (hover: hover) and (pointer: fine)'

/**
 * Global Lenis smooth-scroll on fine-pointer desktops; leaves touch devices 100% native
 * (avoids Lenis non-passive window touchstart/touchmove listeners & extra rAF loop on iOS Safari).
 * Respects prefers-reduced-motion.
 */
export default function useLenis() {
  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopMq = window.matchMedia(DESKTOP_LENIS_MQ)

    let lenis = null
    let rafId = null

    const teardown = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      if (lenis) {
        lenis.destroy()
        lenis = null
        lenisInstance = null
      }
    }

    const sync = () => {
      if (reducedMq.matches || !desktopMq.matches) {
        teardown()
        return
      }
      if (lenis) return

      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenisInstance = lenis

      const raf = (time) => {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    }

    sync()
    reducedMq.addEventListener('change', sync)
    desktopMq.addEventListener('change', sync)

    return () => {
      reducedMq.removeEventListener('change', sync)
      desktopMq.removeEventListener('change', sync)
      teardown()
    }
  }, [])
}
