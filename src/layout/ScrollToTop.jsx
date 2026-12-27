import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToElement, scrollToTop } from '../hooks/useLenis'

// Resets scroll (or scrolls to #hash anchor) + moves focus to <main> on route changes (a11y).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    const id = hash ? hash.slice(1) : ''
    const target = id ? document.getElementById(id) : null
    if (target) {
      requestAnimationFrame(() => scrollToElement(target, -96))
    } else {
      scrollToTop(true)
    }
    const main = document.getElementById('main')
    if (main && !target) {
      // Focus without scrolling so the smooth reset above isn't interrupted.
      main.focus({ preventScroll: true })
    }
  }, [pathname, hash])
  return null
}
