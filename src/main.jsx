import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'
import App from './App.jsx'
import Loader from './components/Loader.jsx'
import './styles/main.scss'
import { extractLocaleRoute, normalizeI18nLang } from './lib/locale'
import { preloadRouteChunk } from './lib/routePreload'

function mountIntroLoader() {
  if (typeof document === 'undefined') return
  let host = document.getElementById('twb-loader-root')
  if (!host) {
    host = document.createElement('div')
    host.id = 'twb-loader-root'
    document.body.appendChild(host)
  }
  ReactDOM.createRoot(host).render(
    <MotionConfig reducedMotion="user">
      <I18nextProvider i18n={i18n}>
        <Loader />
      </I18nextProvider>
    </MotionConfig>,
  )
}

// Preload active route & active language bundles while static HTML stays painted,
// mount intro Loader in its own portal host (never delaying or blocking SSR #root),
// and hydrate #root cleanly inside startTransition for low TBT + fast LCP across all 9 languages.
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

  mountIntroLoader()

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
