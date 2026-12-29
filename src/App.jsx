import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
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
  URL_LANGS,
  extractLocaleRoute,
  getSavedLtrLang,
  normalizeI18nLang,
  syncDocumentLocale,
} from './lib/locale'
import { ensureLocaleLoaded } from './lib/localeStore'
import { markHydrated } from './lib/hydration'
import { trackPageView } from './lib/analytics'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import {
  PageAbout,
  PageBrandDetail,
  PageBrands,
  PageContacts,
  PageEstimate,
  PageGuarantees,
  PageJournal,
  PageJournalPost,
  PageLegal,
  PageProcurement,
  PageProjectDetail,
  PageProjects,
  PageServiceDetail,
  PageServices,
  PageTeam,
} from './lib/routePreload'

// Preloadable route components — initial mount resolves before render (0 CLS) while keeping heavy sub-routes split; Home & NotFound stay inline in entry to keep homepage immune to WRS chunk aborts.
const About = PageAbout
const Services = PageServices
const ServiceDetail = PageServiceDetail
const Projects = PageProjects
const ProjectDetail = PageProjectDetail
const Team = PageTeam
const Journal = PageJournal
const JournalPost = PageJournalPost
const Procurement = PageProcurement
const Brands = PageBrands
const BrandDetail = PageBrandDetail
const Estimate = PageEstimate
const Guarantees = PageGuarantees
const Contacts = PageContacts
const Legal = PageLegal

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function LocaleRouteSync() {
  const { pathname, search } = useLocation()
  const { i18n } = useTranslation()

  const resolveTargetLang = () => {
    const { isPrefixed, i18nLang } = extractLocaleRoute(pathname)
    if (isPrefixed && i18nLang) return i18nLang
    if (i18n.language === 'ar') return getSavedLtrLang()
    return normalizeI18nLang(i18n.language)
  }

  useIsomorphicLayoutEffect(() => {
    syncDocumentLocale(resolveTargetLang())
  }, [pathname, i18n.language])

  useEffect(() => {
    let active = true
    const target = resolveTargetLang()
    ensureLocaleLoaded(target, pathname)
      .catch(() => {})
      .finally(() => {
        if (!active) return
        if (i18n.language !== target) {
          i18n.changeLanguage(target)
        }
        syncDocumentLocale(target)
      })
    return () => {
      active = false
    }
  }, [pathname, i18n])

  useEffect(() => {
    const { i18nLang } = extractLocaleRoute(pathname)
    trackPageView(`${pathname}${search}`, i18nLang || i18n.language)
  }, [pathname, search, i18n.language])

  return null
}

function renderInnerRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="services" element={<Services />} />
      <Route path="services/:slug" element={<ServiceDetail />} />
      <Route path="projects" element={<Projects />} />
      <Route path="projects/:slug" element={<ProjectDetail />} />
      <Route path="team" element={<Team />} />
      <Route path="journal" element={<Journal />} />
      <Route path="journal/:slug" element={<JournalPost />} />
      <Route path="procurement" element={<Procurement />} />
      <Route path="procurement/:categorySlug" element={<Procurement />} />
      <Route path="brands" element={<Brands />} />
      <Route path="brands/:slug" element={<BrandDetail />} />
      <Route path="estimate" element={<Estimate />} />
      <Route path="guarantees" element={<Guarantees />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="privacy" element={<Legal kind="privacy" />} />
      <Route path="cookies" element={<Legal kind="cookies" />} />
      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  useLenis()
  useEffect(() => {
    markHydrated()
  }, [])
  const location = useLocation()
  const { t } = useTranslation()
  // Keep Procurement page mounted when switching category filters (/procurement/:slug)
  const routeKey = location.pathname.replace(
    /^(\/(?:ua|ru|en|ar|de|fr|nl|zh|tr))?\/procurement(?:\/.*)?$/,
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
                {URL_LANGS.map((prefix) => (
                  <Route key={prefix} path={`/${prefix}`}>
                    {renderInnerRoutes()}
                  </Route>
                ))}
                <Route path="/">{renderInnerRoutes()}</Route>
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
