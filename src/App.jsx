import { Suspense, lazy, useEffect, useLayoutEffect } from 'react'
import { Routes, Route, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import useLenis from './hooks/useLenis'
import Layout from './layout/Layout'
import ScrollToTop from './layout/ScrollToTop'
import ErrorBoundary from './components/ErrorBoundary'
import Loader from './components/Loader'
import Grain from './components/Grain'
import BlueprintGrid from './components/BlueprintGrid'
import CookieConsent from './components/CookieConsent'
import FloatingDock from './components/FloatingDock'
import {
  extractLocaleRoute,
  getSavedLtrLang,
  normalizeUrlLang,
  syncDocumentLocale,
} from './lib/locale'

// Route-level code splitting — each page is its own chunk.
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Team = lazy(() => import('./pages/Team'))
const Journal = lazy(() => import('./pages/Journal'))
const JournalPost = lazy(() => import('./pages/JournalPost'))
const Procurement = lazy(() => import('./pages/Procurement'))
const Brands = lazy(() => import('./pages/Brands'))
const BrandDetail = lazy(() => import('./pages/BrandDetail'))
const Estimate = lazy(() => import('./pages/Estimate'))
const Guarantees = lazy(() => import('./pages/Guarantees'))
const Contacts = lazy(() => import('./pages/Contacts'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function LocaleRouteSync() {
  const { pathname } = useLocation()
  const { i18n } = useTranslation()

  const applySync = () => {
    const { isPrefixed, i18nLang } = extractLocaleRoute(pathname)
    if (isPrefixed && i18nLang) {
      if (i18n.language !== i18nLang) {
        i18n.changeLanguage(i18nLang)
      }
      syncDocumentLocale(i18nLang)
      return
    }
    if (i18n.language === 'ar') {
      const ltr = getSavedLtrLang()
      i18n.changeLanguage(ltr)
      syncDocumentLocale(ltr)
    } else {
      syncDocumentLocale(i18n.language)
    }
  }

  useIsomorphicLayoutEffect(applySync, [pathname, i18n])

  return null
}

function PrefixedPage({ element }) {
  const { lang } = useParams()
  if (!normalizeUrlLang(lang)) return <NotFound />
  return element
}

function renderInnerRoutes(prefixed = false) {
  const wrap = (el) => (prefixed ? <PrefixedPage element={el} /> : el)
  return (
    <>
      <Route index element={wrap(<Home />)} />
      <Route path="about" element={wrap(<About />)} />
      <Route path="services" element={wrap(<Services />)} />
      <Route path="services/:slug" element={wrap(<ServiceDetail />)} />
      <Route path="projects" element={wrap(<Projects />)} />
      <Route path="projects/:slug" element={wrap(<ProjectDetail />)} />
      <Route path="team" element={wrap(<Team />)} />
      <Route path="journal" element={wrap(<Journal />)} />
      <Route path="journal/:slug" element={wrap(<JournalPost />)} />
      <Route path="procurement" element={wrap(<Procurement />)} />
      <Route path="procurement/:categorySlug" element={wrap(<Procurement />)} />
      <Route path="brands" element={wrap(<Brands />)} />
      <Route path="brands/:slug" element={wrap(<BrandDetail />)} />
      <Route path="estimate" element={wrap(<Estimate />)} />
      <Route path="guarantees" element={wrap(<Guarantees />)} />
      <Route path="contacts" element={wrap(<Contacts />)} />
      <Route path="privacy" element={wrap(<Legal kind="privacy" />)} />
      <Route path="cookies" element={wrap(<Legal kind="cookies" />)} />
      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  useLenis()
  const location = useLocation()
  const { t } = useTranslation()
  // Keep Procurement page mounted when switching category filters (/procurement/:slug)
  const routeKey = location.pathname.replace(
    /^(\/(?:ua|en|ru|ar))?\/procurement(?:\/.*)?$/,
    (_, prefix) => `${prefix || ''}/procurement`,
  )

  return (
    <>
      <LocaleRouteSync />
      <Loader />
      <BlueprintGrid />
      <Grain />
      <a className="skip-link" href="#main">{t('labels.skipToContent')}</a>

      <Layout>
        <ScrollToTop />
        <ErrorBoundary>
          <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={routeKey}>
                <Route path="/:lang">{renderInnerRoutes(true)}</Route>
                <Route path="/">{renderInnerRoutes(false)}</Route>
              </Routes>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </Layout>

      <FloatingDock />
      <CookieConsent />
    </>
  )
}
