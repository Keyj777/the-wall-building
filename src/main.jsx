import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import i18n from './i18n'
import App from './App.jsx'
import './styles/main.scss'
import { preloadRouteChunk } from './lib/routePreload'

// Preload the active route's lazy module AND active language dictionaries while static HTML stays painted,
// preventing initial Suspense collapse, zero untranslated flash, and keeping SSR HTML intact on WRS aborts.
const rootEl = document.getElementById('root')
const hasPrerenderedDom = Boolean(rootEl && rootEl.firstElementChild)

preloadRouteChunk(window.location.pathname, i18n.language).then((ok) => {
  if (!ok && hasPrerenderedDom) {
    document.getElementById('twb-early-loader')?.remove()
    return
  }
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>,
  )
})
