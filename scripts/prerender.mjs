import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as sass from 'sass'
import { buildHreflangAlternates, SITE_URL, toHtmlLangAttr } from '../src/lib/locale.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR_NAME = process.env.PRERENDER_OUT_DIR || 'dist'
const DIST = path.join(ROOT, OUT_DIR_NAME)
const DIST_SSR = path.join(ROOT, 'dist-ssr')

const HOME_HERO_PRELOADS = [
  '<link rel="preload" as="image" type="image/avif" media="(max-width: 767px) and (orientation: portrait)" imagesrcset="/img/hero-palm-villa-mobile-9x16-v2-480.avif 480w, /img/hero-palm-villa-mobile-9x16-v2-768.avif 768w, /img/hero-palm-villa-mobile-9x16-v2-1125.avif 1125w" imagesizes="100vw" fetchpriority="high" />',
  '<link rel="preload" as="image" type="image/avif" media="(min-width: 768px) and (max-width: 1199px) and (orientation: portrait)" imagesrcset="/img/hero-palm-villa-tablet-3x4-v2-900.avif 900w, /img/hero-palm-villa-tablet-3x4-v2-1200.avif 1200w, /img/hero-palm-villa-tablet-3x4-v2-1500.avif 1500w" imagesizes="100vw" fetchpriority="high" />',
  '<link rel="preload" as="image" type="image/avif" media="(min-width: 1200px), (orientation: landscape)" imagesrcset="/img/hero-palm-villa-1200-v1.avif 1200w, /img/hero-palm-villa-1440-v1.avif 1440w, /img/hero-palm-villa-1920-v1.avif 1920w, /img/hero-palm-villa-2000-v1.avif 2000w" imagesizes="100vw" fetchpriority="high" />',
]

function compileCriticalCssVariants() {
  const baseModules = [
    "@use 'src/styles/abstracts';",
    "@use 'src/styles/base/fonts';",
    "@use 'src/styles/base/reset';",
    "@use 'src/styles/base/typography';",
    "@use 'src/styles/base/layout';",
    "@use 'src/styles/components/buttons';",
    "@use 'src/styles/components/header';",
    "@use 'src/styles/components/ui';",
    "@use 'src/styles/components/dock';",
  ]
  const compile = (extra) =>
    sass.compileString([...baseModules, ...extra].join('\n'), {
      style: 'compressed',
      quietDeps: true,
      loadPaths: [ROOT],
    }).css

  return {
    home: compile(["@use 'src/styles/components/home-hero';"]),
    procurement: compile([
      "@use 'src/styles/components/procurement-hero';",
      "@use 'src/styles/components/procurement';",
    ]),
    brands: compile(["@use 'src/styles/components/page-hero';", "@use 'src/styles/components/brand-cta';"]),
    page: compile(["@use 'src/styles/components/page-hero';"]),
    notfound: compile(["@use 'src/styles/components/misc';"]),
  }
}

function pickCriticalVariant(basePath = '/') {
  const clean = basePath === '/' ? '/' : String(basePath).replace(/\/+$/, '')
  if (clean === '/') return 'home'
  if (clean === '/procurement' || clean.startsWith('/procurement/')) return 'procurement'
  if (clean === '/brands' || clean.startsWith('/brands/')) return 'brands'
  return 'page'
}

function matchRouteManifestKey(basePath = '/') {
  const clean = basePath === '/' ? '/' : String(basePath).replace(/\/+$/, '')
  if (clean === '/') return null
  if (clean === '/about') return 'src/pages/About.jsx'
  if (clean === '/services') return 'src/pages/Services.jsx'
  if (clean.startsWith('/services/')) return 'src/pages/ServiceDetail.jsx'
  if (clean === '/projects') return 'src/pages/Projects.jsx'
  if (clean.startsWith('/projects/')) return 'src/pages/ProjectDetail.jsx'
  if (clean === '/team') return 'src/pages/Team.jsx'
  if (clean === '/journal') return 'src/pages/Journal.jsx'
  if (clean.startsWith('/journal/')) return 'src/pages/JournalPost.jsx'
  if (clean === '/procurement' || clean.startsWith('/procurement/')) return 'src/pages/Procurement.jsx'
  if (clean === '/brands') return 'src/pages/Brands.jsx'
  if (clean.startsWith('/brands/')) return 'src/pages/BrandDetail.jsx'
  if (clean === '/estimate') return 'src/pages/Estimate.jsx'
  if (clean === '/guarantees') return 'src/pages/Guarantees.jsx'
  if (clean === '/contacts') return 'src/pages/Contacts.jsx'
  if (clean === '/privacy' || clean === '/cookies') return 'src/pages/Legal.jsx'
  return null
}

function collectModulePreloads(manifest, basePath, i18nLang, preloadedBrand) {
  if (!manifest) return []
  const keys = []

  if (i18nLang && i18nLang !== 'en') {
    // Preload lightweight UI copy only (~10 KB); deferring 98 KB core dicts avoids V8 parse bloat during FCP while hydrateRoot preserves SSR LCP.
    keys.push(`src/locales/ui/${i18nLang}.js`)
    const lower = String(basePath || '/').toLowerCase()
    if (lower.startsWith('/procurement') || lower.startsWith('/brands') || lower.startsWith('/services')) {
      keys.push(`src/locales/catalog/${i18nLang}.js`)
    }
    const brandCat = preloadedBrand?.detailModule || preloadedBrand?.category
    if (lower.startsWith('/brands/') && brandCat) {
      keys.push(`src/locales/brandDetails/${brandCat}/${i18nLang}.js`)
    }
  }

  const routeKey = matchRouteManifestKey(basePath)
  if (routeKey) keys.push(routeKey)

  const seen = new Set()
  const files = []
  const pushFile = (k) => {
    const entry = manifest[k]
    if (!entry?.file || seen.has(entry.file)) return
    seen.add(entry.file)
    files.push(entry.file)
    // Only cascade static imports for route chunks and small UI/core bundles to avoid over-preloading.
    if (k.startsWith('src/pages/') && Array.isArray(entry.imports)) {
      for (const imp of entry.imports) {
        if (!imp.startsWith('src/main')) pushFile(imp)
      }
    }
  }
  for (const k of keys) pushFile(k)
  return files
}

function stripFallbackHeadTags(html) {
  return html
    .replace(/<html\b[^>]*>/i, '<html>')
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta[^>]*data-rh="true"[^>]*>\s*/gi, '')
    .replace(/<link[^>]*data-rh="true"[^>]*>\s*/gi, '')
    .replace(/<!-- Open Graph \/ Twitter[\s\S]*?-->\s*/i, '')
    .replace(/<!-- twb-dev-hero-preload -->[\s\S]*?<!-- \/twb-dev-hero-preload -->\s*/i, '')
}

function buildPageHtml(templateClean, { url, basePath, i18nLang, appHtml, helmet, preloadedBrand, criticalCss, manifest }) {
  const htmlAttrs = helmet?.htmlAttributes?.toString() || `lang="${toHtmlLangAttr(i18nLang)}" dir="${i18nLang === 'ar' ? 'rtl' : 'ltr'}"`
  const headParts = [
    helmet?.title?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]

  // Preload only the active language's primary WOFF2 font subset cleanly.
  if (i18nLang === 'ar') {
    headParts.push('<link id="twb-arabic-font" rel="stylesheet" href="/fonts/ibm-plex-sans-arabic.css" />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-arabic-500-normal.woff2" crossorigin />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  } else if (i18nLang === 'uk' || i18nLang === 'ru') {
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-cyrillic.woff2" crossorigin />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  } else if (i18nLang === 'tr' || i18nLang === 'fr') {
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin-ext.woff2" crossorigin />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  } else {
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  }

  // Emit static responsive HomeHero AVIF preloads directly in HTML for immediate preload-scanner discovery.
  if (basePath === '/') {
    headParts.push(...HOME_HERO_PRELOADS)
  } else {
    // Extract above-the-fold PageHero or ProcurementHero AVIF srcset for immediate inner-route LCP discovery,
    // preserving media queries when Desktop/Mobile art-directed <source> tags exist.
    const heroBoxMatch = appHtml.match(/<div class="(?:page-hero__media|procurement-hero__media)"[^>]*>([\s\S]*?)<div class="(?:page-hero__overlay|procurement-hero__overlay)"/i)
    if (heroBoxMatch?.[1]) {
      const avifSources = [...heroBoxMatch[1].matchAll(/<source\b([^>]*\btype="image\/avif"[^>]*)>/gi)]
      for (const [, attrs] of avifSources) {
        const srcsetMatch = attrs.match(/\bsrcset="([^"]+)"/i)
        const mediaMatch = attrs.match(/\bmedia="([^"]+)"/i)
        if (srcsetMatch?.[1]) {
          const mediaAttr = mediaMatch?.[1] ? ` media="${mediaMatch[1]}"` : ''
          headParts.push(
            `<link rel="preload" as="image" type="image/avif"${mediaAttr} imagesrcset="${srcsetMatch[1]}" imagesizes="100vw" fetchpriority="high" />`,
          )
        }
      }
    }
  }

  const modulePreloads = collectModulePreloads(manifest, basePath, i18nLang, preloadedBrand)
  for (const chunkFile of modulePreloads) {
    headParts.push(`<link rel="modulepreload" crossorigin href="/${chunkFile}" />`)
  }

  const headMarkup = headParts.filter(Boolean).join('\n    ')
  const brandJsonScript = preloadedBrand
    ? `<script id="__TWB_BRAND__" type="application/json">${JSON.stringify(preloadedBrand).replace(/</g, '\\u003c')}</script>`
    : ''

  let out = templateClean
  if (criticalCss) {
    out = out.replace(
      /<link\s+rel="stylesheet"\s+crossorigin\s+href="([^"]+\.css)"\s*\/?>/i,
      `<style id="twb-critical">${criticalCss}</style>\n    <link rel="preload" as="style" crossorigin href="$1" onload="this.onload=null;this.rel='stylesheet'" />\n    <noscript><link rel="stylesheet" crossorigin href="$1" /></noscript>`,
    )
  }
  out = out
    .replace('<html>', `<html ${htmlAttrs}>`)
    .replace('</head>', `    ${headMarkup}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>${brandJsonScript}`)

  void url
  return out
}

function routeToFilePath(url) {
  const clean = url.split('?')[0].split('#')[0]
  if (clean === '/' || clean === '') return path.join(DIST, 'index.html')
  const rel = clean.replace(/^\/+|\/+$/g, '')
  return path.join(DIST, rel, 'index.html')
}

function generateSitemap(targets) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ]

  for (const t of targets) {
    if (!t.inSitemap) continue
    const locUrl = t.url === '/' ? `${SITE_URL}/` : `${SITE_URL}${t.url}`
    const alts = buildHreflangAlternates(t.basePath)
    lines.push('  <url>')
    lines.push(`    <loc>${locUrl}</loc>`)
    for (const alt of alts) {
      const altHref = alt.href === '/' ? `${SITE_URL}/` : `${SITE_URL}${alt.href}`
      lines.push(`    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${altHref}" />`)
    }
    lines.push(`    <priority>${t.priority}</priority>`)
    lines.push('  </url>')
  }

  lines.push('</urlset>')
  return `${lines.join('\n')}\n`
}

async function main() {
  const templatePath = path.join(DIST, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing ${templatePath}. Run vite build before prerender.`)
  }

  const criticalVariants = compileCriticalCssVariants()
  const manifestPath = path.join(DIST, '.vite', 'manifest.json')
  const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) : null
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8')
  const templateClean = stripFallbackHeadTags(rawTemplate)

  const entryPath = path.join(DIST_SSR, 'entry-prerender.js')
  const ssr = await import(pathToFileURL(entryPath).href)
  const { targets } = ssr.getPrerenderRoutes()

  let renderedCount = 0
  const byPrefix = {}

  for (const route of targets) {
    const { appHtml, helmet, preloadedBrand } = await ssr.render(route.url, route.i18nLang)
    const criticalCss = criticalVariants[pickCriticalVariant(route.basePath)] || criticalVariants.page
    const html = buildPageHtml(templateClean, {
      url: route.url,
      basePath: route.basePath,
      i18nLang: route.i18nLang,
      appHtml,
      helmet,
      preloadedBrand,
      criticalCss,
      manifest,
    })

    const outFile = routeToFilePath(route.url)
    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, html, 'utf-8')
    renderedCount += 1
    if (route.prefix) byPrefix[route.prefix] = (byPrefix[route.prefix] || 0) + 1
  }

  // Render dedicated styled 404.html fallback (noindex, nofollow, zero canonical) instead of copying homepage
  const notFoundRender = await ssr.render('/404', 'en')
  const notFoundHtml = buildPageHtml(templateClean, {
    url: '/404',
    basePath: '/404',
    i18nLang: 'en',
    appHtml: notFoundRender.appHtml,
    helmet: notFoundRender.helmet,
    preloadedBrand: null,
    criticalCss: criticalVariants.notfound,
  })
  fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml, 'utf-8')

  // Write multilingual sitemap.xml to dist/ (and public/ on standard production builds only)
  const sitemapXml = generateSitemap(targets)
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf-8')
  if (OUT_DIR_NAME === 'dist') {
    fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf-8')
  }

  // Remove internal build metadata & SSR bundle before deployment.
  fs.rmSync(DIST_SSR, { recursive: true, force: true })
  fs.rmSync(path.join(DIST, '.vite'), { recursive: true, force: true })
  const distImgDir = path.join(DIST, 'img')
  if (fs.existsSync(distImgDir)) {
    for (const f of fs.readdirSync(distImgDir)) {
      if (/^brand-emblem-v\d+\.svg$/i.test(f)) {
        fs.rmSync(path.join(distImgDir, f), { force: true })
      }
    }
  }

  const sitemapCount = targets.filter((t) => t.inSitemap).length
  console.log(`Prerendered ${renderedCount} static HTML pages (${JSON.stringify(byPrefix)}). Critical CSS home=${Buffer.byteLength(criticalVariants.home)}B, procurement=${Buffer.byteLength(criticalVariants.procurement)}B, brands=${Buffer.byteLength(criticalVariants.brands)}B.`)
  console.log(`Generated sitemap.xml with ${sitemapCount} localized URLs + mutual hreflang links.`)
}

main().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
