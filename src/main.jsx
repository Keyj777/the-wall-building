import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import i18n from './i18n'
import App from './App.jsx'
import './styles/main.scss'
import { extractLocaleRoute, normalizeI18nLang } from './lib/locale'
import { preloadRouteChunk } from './lib/routePreload'

// Preload the active route's lazy module AND active language dictionaries while static HTML stays painted,
// then hydrate SSR markup in place so LCP elements never get torn down and recreated.
const rootEl = document.getElementById('root')
const hasPrerenderedDom = Boolean(rootEl && rootEl.firstElementChild)
const routeInfo = extractLocaleRoute(window.location.pathname)
const expectedSsrLang = routeInfo.isPrefixed && routeInfo.i18nLang ? routeInfo.i18nLang : 'en'
const activeLang = routeInfo.isPrefixed && routeInfo.i18nLang
  ? routeInfo.i18nLang
  : normalizeI18nLang(i18n.language)

preloadRouteChunk(window.location.pathname, activeLang).then((ok) => {
  if (!ok && hasPrerenderedDom) {
    document.getElementById('twb-early-loader')?.remove()
    return
  }

  const appTree = (
    <React.StrictMode>
      <HelmetProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <App />
          </BrowserRouter>
        </MotionConfig>
      </HelmetProvider>
    </React.StrictMode>
  )

  const canHydrateInPlace = hasPrerenderedDom && normalizeI18nLang(activeLang) === expectedSsrLang
  if (canHydrateInPlace) {
    React.startTransition(() => {
      ReactDOM.hydrateRoot(rootEl, appTree)
    })
  } else {
    ReactDOM.createRoot(rootEl).render(appTree)
  }
})
