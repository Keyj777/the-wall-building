import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { buildHreflangAlternates, buildLocalePath, SITE_URL } from '../src/lib/locale.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR_NAME = process.env.PRERENDER_OUT_DIR || 'dist'
const DIST = path.join(ROOT, OUT_DIR_NAME)
const DIST_SSR = path.join(ROOT, 'dist-ssr')

function stripFallbackHeadTags(html) {
  return html
    .replace(/<html\b[^>]*>/i, '<html>')
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta[^>]*data-rh="true"[^>]*>\s*/gi, '')
    .replace(/<link[^>]*data-rh="true"[^>]*>\s*/gi, '')
    .replace(/<!-- Open Graph \/ Twitter[\s\S]*?-->\s*/i, '')
}

function buildPageHtml(templateClean, { url, basePath, i18nLang, appHtml, helmet, preloadedBrand }) {
  const htmlAttrs = helmet?.htmlAttributes?.toString() || `lang="${i18nLang}" dir="${i18nLang === 'ar' ? 'rtl' : 'ltr'}"`
  const headParts = [
    helmet?.title?.toString() || '',
    helmet?.meta?.toString() || '',
    helmet?.link?.toString() || '',
    helmet?.script?.toString() || '',
  ]
  void basePath

  // Preload only the active language's primary WOFF2 font subset cleanly.
  if (i18nLang === 'ar') {
    headParts.push('<link id="twb-arabic-font" rel="stylesheet" href="/fonts/ibm-plex-sans-arabic.css" />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-sans-arabic/ibm-plex-sans-arabic-arabic-500-normal.woff2" crossorigin />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  } else if (i18nLang === 'uk' || i18nLang === 'ru') {
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-cyrillic.woff2" crossorigin />')
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  } else {
    headParts.push('<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat/montserrat-normal-latin.woff2" crossorigin />')
  }

  // Extract above-the-fold PageHero or ProcurementHero AVIF srcset for immediate inner-route LCP discovery.
  const pageHeroMatch = appHtml.match(/<div class="(?:page-hero__media|procurement-hero__bg)">[\s\S]*?<source[^>]+type="image\/avif"[^>]+srcSet="([^"]+)"[\s\S]*?<\/div>/i)
  if (pageHeroMatch?.[1]) {
    headParts.push(
      `<link rel="preload" as="image" type="image/avif" imagesrcset="${pageHeroMatch[1]}" imagesizes="100vw" fetchpriority="high" />`,
    )
  }

  const headMarkup = headParts.filter(Boolean).join('\n    ')
  const brandJsonScript = preloadedBrand
    ? `<script id="__TWB_BRAND__" type="application/json">${JSON.stringify(preloadedBrand).replace(/</g, '\\u003c')}</script>`
    : ''

  let out = templateClean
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

  const rawTemplate = fs.readFileSync(templatePath, 'utf-8')
  const templateClean = stripFallbackHeadTags(rawTemplate)
  const manifestPath = path.join(DIST, '.vite/manifest.json')
  const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) : null

  // Save clean SPA 404 shell (using root default English head before overwriting index.html)
  const entryPath = path.join(DIST_SSR, 'entry-prerender.js')
  const ssr = await import(pathToFileURL(entryPath).href)
  const { targets } = ssr.getPrerenderRoutes()

  let renderedCount = 0
  let arCount = 0

  for (const route of targets) {
    const { appHtml, helmet, preloadedBrand } = await ssr.render(route.url, route.i18nLang)
    const html = buildPageHtml(templateClean, {
      url: route.url,
      basePath: route.basePath,
      i18nLang: route.i18nLang,
      appHtml,
      helmet,
      preloadedBrand,
      manifest,
    })

    const outFile = routeToFilePath(route.url)
    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, html, 'utf-8')
    renderedCount += 1
    if (route.prefix === 'ar') arCount += 1
  }

  // Write 404.html fallback using root template (with pre-rendered NotFound or root shell)
  fs.copyFileSync(path.join(DIST, 'index.html'), path.join(DIST, '404.html'))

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
  console.log(`Prerendered ${renderedCount} static HTML pages (${arCount} /ar/* RTL pages).`)
  console.log(`Generated sitemap.xml with ${sitemapCount} localized URLs + mutual hreflang links.`)
}

main().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
