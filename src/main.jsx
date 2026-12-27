import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './i18n'
import App from './App.jsx'
import './styles/main.scss'
import { preloadRouteChunk } from './lib/routePreload'

// Preload the active route's lazy module while static pre-rendered HTML stays painted,
// preventing initial Suspense collapse and 0.40 layout shift on mount.
preloadRouteChunk(window.location.pathname).finally(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <HelmetProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </React.StrictMode>,
  )
})
