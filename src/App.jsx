import { Suspense, useEffect, useLayoutEffect } from 'react'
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
import {
  PageAbout,
  PageBrandDetail,
  PageBrands,
  PageContacts,
  PageEstimate,
  PageGuarantees,
  PageHome,
  PageJournal,
  PageJournalPost,
  PageLegal,
  PageNotFound,
  PageProcurement,
  PageProjectDetail,
  PageProjects,
  PageServiceDetail,
  PageServices,
  PageTeam,
} from './lib/routePreload'

// Preloadable route components — initial mount resolves before render (0 CLS) while keeping route splitting.
const Home = PageHome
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
const NotFound = PageNotFound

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
