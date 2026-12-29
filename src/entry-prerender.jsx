import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { Route, Routes } from 'react-router-dom'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import i18n from './i18n'
import Layout from './layout/Layout'
import ErrorBoundary from './components/ErrorBoundary'
import BlueprintGrid from './components/BlueprintGrid'
import Grain from './components/Grain'
import FloatingDock from './components/FloatingDock'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Team from './pages/Team'
import Journal from './pages/Journal'
import JournalPost from './pages/JournalPost'
import Procurement from './pages/Procurement'
import Brands from './pages/Brands'
import BrandDetail from './pages/BrandDetail'
import Estimate from './pages/Estimate'
import Guarantees from './pages/Guarantees'
import Contacts from './pages/Contacts'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import { services } from './data/services'
import { projects } from './data/projects'
import { posts } from './data/journal'
import { procurementCategories } from './data/procurementCategories'
import { publishedBrands } from './data/brands'
import { BrandDetailProvider, loadBrandDetailAsync } from './data/brandDetailContext'
import { URL_LANGS, URL_TO_I18N, buildLocalePath, extractLocaleRoute, normalizeI18nLang, syncDocumentLocale } from './lib/locale'
import { ensureLocaleLoaded } from './lib/localeStore'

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

export function getPrerenderRoutes() {
  const baseRoutes = [
    { path: '/', priority: '1.0' },
    { path: '/about', priority: '0.8' },
    { path: '/services', priority: '0.8' },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: '0.7' })),
    { path: '/projects', priority: '0.8' },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: '0.6' })),
    { path: '/team', priority: '0.7' },
    { path: '/journal', priority: '0.7' },
    ...posts.map((p) => ({ path: `/journal/${p.slug}`, priority: '0.6' })),
    { path: '/procurement', priority: '0.9' },
    ...procurementCategories.map((c) => ({ path: `/procurement/${c.slug}`, priority: '0.8' })),
    { path: '/brands', priority: '0.8' },
    ...publishedBrands.map((b) => ({ path: `/brands/${b.slug}`, priority: '0.7' })),
    { path: '/estimate', priority: '0.8' },
    { path: '/guarantees', priority: '0.6' },
    { path: '/contacts', priority: '0.7' },
    { path: '/privacy', priority: '0.4' },
    { path: '/cookies', priority: '0.4' },
  ]

  const targets = []

  // Root URL & unprefixed routes (default English preview on root link; keeps existing URLs working directly)
  for (const r of baseRoutes) {
    targets.push({
      url: r.path,
      basePath: r.path,
      prefix: null,
      i18nLang: 'en',
      priority: r.priority,
      inSitemap: r.path === '/',
    })
  }

  // All 9 indexable language trees (/ua, /ru, /en, /ar, /de, /fr, /nl, /zh, /tr); /en/ home defers to canonical `/`
  for (const prefix of URL_LANGS) {
    const i18nLang = URL_TO_I18N[prefix]
    for (const r of baseRoutes) {
      targets.push({
        url: buildLocalePath(r.path, prefix),
        basePath: r.path,
        prefix,
        i18nLang,
        priority: r.priority,
        inSitemap: !(prefix === 'en' && r.path === '/'),
      })
    }
  }

  return { baseRoutes, targets }
}

export async function render(url, i18nLang = 'en') {
  const normLang = normalizeI18nLang(i18nLang)
  const { basePath } = extractLocaleRoute(url)
  const brandMatch = basePath.match(/^\/brands\/([^/]+)$/i)

  await ensureLocaleLoaded(normLang, url, { withCatalog: Boolean(brandMatch || basePath.startsWith('/procurement') || basePath.startsWith('/brands') || basePath.startsWith('/services')) })

  if (i18n.language !== normLang) {
    await i18n.changeLanguage(normLang)
  }
  syncDocumentLocale(normLang)

  const preloadedBrand = brandMatch ? await loadBrandDetailAsync(brandMatch[1], normLang) : null

  const helmetContext = {}
  const skipText = i18n.t('labels.skipToContent', { lng: normLang })

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <MotionConfig reducedMotion="always">
        <BrandDetailProvider value={preloadedBrand}>
          <StaticRouter location={url}>
            <BlueprintGrid />
            <Grain />
            <a className="skip-link" href="#main">{skipText}</a>
            <Layout>
              <ErrorBoundary>
                <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
                  <Routes>
                    {URL_LANGS.map((prefix) => (
                      <Route key={prefix} path={`/${prefix}`}>
                        {renderInnerRoutes()}
                      </Route>
                    ))}
                    <Route path="/">{renderInnerRoutes()}</Route>
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </Layout>
            <FloatingDock />
          </StaticRouter>
        </BrandDetailProvider>
      </MotionConfig>
    </HelmetProvider>,
  )

  return { appHtml, helmet: helmetContext.helmet, preloadedBrand }
}
