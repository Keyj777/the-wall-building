import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToElement, scrollToTop } from '../hooks/useLenis'
import { extractLocaleRoute } from '../lib/locale'

// Resets scroll (or scrolls to #hash anchor) + moves focus to <main> on route changes (a11y).
// Preserves viewport position smoothly when switching between Procurement catalog categories.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevBaseRef = useRef(extractLocaleRoute(pathname).basePath)

  useLayoutEffect(() => {
    const currBase = extractLocaleRoute(pathname).basePath
    const prevBase = prevBaseRef.current
    prevBaseRef.current = currBase

    const id = hash ? hash.slice(1) : ''
    const target = id ? document.getElementById(id) : null
    if (target) {
      requestAnimationFrame(() => scrollToElement(target, -96))
      return
    }

    const bothProcurement =
      (prevBase === '/procurement' || prevBase.startsWith('/procurement/')) &&
      (currBase === '/procurement' || currBase.startsWith('/procurement/')) &&
      prevBase !== currBase

    if (bothProcurement) return

    scrollToTop(true)
    const main = document.getElementById('main')
    if (main) {
      main.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return null
}
