import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const DETAIL_DIR = path.join(ROOT, 'src', 'data', 'brandDetails')
const PILOT_FILES = ['minotti.js', 'fendiCasa.js', 'gessi.js', 'flos.js', 'blum.js', 'hettich.js', 'hafele.js']
const OUT_INDEX_PATH = path.join(ROOT, 'src', 'data', 'publishedIndex.js')
const OUT_PROC_INDEX_PATH = path.join(ROOT, 'src', 'data', 'procurementBrandsIndex.js')
const OUT_DIR_INDEX_PATH = path.join(ROOT, 'src', 'data', 'brandsDirIndex.js')

const NON_EN_LANGS = ['uk', 'ru', 'ar', 'de', 'fr', 'nl', 'zh', 'tr']

function enVal(node) {
  if (!node) return ''
  if (typeof node === 'string' || Array.isArray(node)) return node
  if (typeof node === 'object') {
    if ('en' in node) return node.en
    if ('uk' in node) return node.uk
  }
  return ''
}

function buildMetaFromDetail(raw, catMap) {
  const cat = catMap.get(raw.category)
  const slug = raw.slug

  const country = raw.country || { _k: `brand.${slug}.country`, en: '' }
  const categoryLabel = raw.categoryLabel || {
    _k: `brand.${slug}.categoryLabel`,
    en: enVal(cat?.title) || '',
  }

  const cEn = String(enVal(country) || '').trim()
  const col0En = String(enVal(raw.collections?.[0]?.name) || '').replace(/\s*\([^)]*\)/g, '').trim()
  const cardMeta = raw.cardMeta || {
    _k: `brand.${slug}.cardMeta`,
    en: cEn && col0En ? `${cEn} · ${col0En}` : String(enVal(raw.origin) || ''),
  }

  const htEn = String(enVal(raw.heroText) || '').trim()
  const summary = raw.summary || {
    _k: `brand.${slug}.summary`,
    en: htEn.length > 165 ? `${htEn.slice(0, 162).replace(/\s+\S*$/, '')}…` : htEn,
  }

  const productTypes = raw.productTypes || {
    _k: `brand.${slug}.productTypes`,
    en: (raw.collections || []).map((c) => String(enVal(c.name) || '')).filter(Boolean),
  }

  return {
    id: raw.id,
    slug,
    code: raw.code,
    name: raw.name,
    aliases: raw.aliases || [raw.name],
    publicationStatus: raw.publicationStatus || 'published',
    category: raw.category,
    categories: raw.categories || [raw.category],
    founded: raw.founded || null,
    country,
    origin: raw.origin,
    leadTime: raw.leadTime,
    categoryLabel,
    cardMeta,
    summary,
    productTypes,
    heroImage: raw.heroImage ?? null,
    heroPosition: raw.heroPosition || '50% 48%',
    ...(raw.heroMobileImage ? { heroMobileImage: raw.heroMobileImage, heroMobilePosition: raw.heroMobilePosition || '50% 46%' } : {}),
    cardImage: raw.cardImage ?? null,
    cardPosition: raw.cardPosition || '50% 48%',
    imageStatus: raw.imageStatus || (raw.cardImage || raw.heroImage ? 'temp_staging_photo' : 'needs_google_flow'),
    alternativeSlugs: raw.alternativeSlugs || [],
    relatedServices: raw.relatedServices || ['procurement', 'interior-design'],
    relatedProjects: raw.relatedProjects || ['dubai-palm-jumeirah', 'lipky-residence', 'skyline-penthouse'],
    detailModule: raw.detailModule || null,
  }
}

async function loadLocaleMaps() {
  const catalog = {}
  const details = {}
  for (const l of NON_EN_LANGS) {
    const catMod = await import(pathToFileURL(path.join(ROOT, 'src', 'locales', 'catalog', `${l}.js`)).href)
    catalog[l] = catMod.default || {}
    details[l] = {}
  }
  const bdRoot = path.join(ROOT, 'src', 'locales', 'brandDetails')
  if (fs.existsSync(bdRoot)) {
    for (const catSlug of fs.readdirSync(bdRoot)) {
      const catDir = path.join(bdRoot, catSlug)
      if (!fs.statSync(catDir).isDirectory()) continue
      for (const l of NON_EN_LANGS) {
        const f = path.join(catDir, `${l}.js`)
        if (fs.existsSync(f)) {
          const mod = await import(pathToFileURL(f).href)
          Object.assign(details[l], mod.default || {})
        }
      }
    }
  }
  return { catalog, details }
}

async function main() {
  const { procurementCategories } = await import(
    pathToFileURL(path.join(ROOT, 'src', 'data', 'procurementCategories.js')).href
  )
  const catMap = new Map(procurementCategories.map((c) => [c.slug, c]))
  const { catalog, details } = await loadLocaleMaps()

  const allDetails = []
  const seenSlugs = new Set()

  // 1. Load 7 pilot modules
  for (const fname of PILOT_FILES) {
    const fpath = path.join(ROOT, 'src', 'data', 'brands', fname)
    const mod = await import(pathToFileURL(fpath).href)
    const item = mod.default
    if (!item?.slug) continue
    seenSlugs.add(item.slug)
    allDetails.push(buildMetaFromDetail({ ...item, detailModule: null }, catMap))
  }

  // 2. Load 25 category detail modules
  if (fs.existsSync(DETAIL_DIR)) {
    const catFiles = fs.readdirSync(DETAIL_DIR).filter((f) => f.endsWith('.js')).sort()
    for (const fname of catFiles) {
      const catKey = fname.replace(/\.js$/, '')
      const fpath = path.join(DETAIL_DIR, fname)
      const mod = await import(pathToFileURL(fpath).href)
      const map = mod.default || mod.brandsMap || {}
      for (const [slugKey, obj] of Object.entries(map)) {
        const b = obj || {}
        const slug = b.slug || slugKey
        if (seenSlugs.has(slug)) {
          throw new Error(`Duplicate brand slug detected across pilot/category modules: ${slug}`)
        }
        seenSlugs.add(slug)

        if (b.publicationStatus === 'published') {
          if (!enVal(b.seo)?.title || !enVal(b.seo)?.description) {
            throw new Error(`Missing seo.en for ${slug}`)
          }
          if (!enVal(b.history?.body)) {
            throw new Error(`Missing history.body.en for ${slug}`)
          }
          if (!Array.isArray(b.collections) || b.collections.length < 3) {
            throw new Error(`Need at least 3 collections for ${slug}`)
          }
          if (!Array.isArray(b.faq) || b.faq.length < 3) {
            throw new Error(`Need at least 3 FAQs for ${slug}`)
          }
          for (const l of NON_EN_LANGS) {
            const det = details[l]
            const cat = catalog[l]
            if (!det[`brand.${slug}.seo`]?.title) throw new Error(`Missing ${l} brand.${slug}.seo.title`)
            if (!det[`brand.${slug}.seo`]?.description) throw new Error(`Missing ${l} brand.${slug}.seo.description`)
            if (!det[`brand.${slug}.history.body`]) throw new Error(`Missing ${l} brand.${slug}.history.body`)
            if (!cat[`brand.${slug}.cardMeta`]) throw new Error(`Missing ${l} brand.${slug}.cardMeta`)
          }
        }

        allDetails.push(buildMetaFromDetail({ ...b, slug, detailModule: catKey }, catMap))
      }
    }
  }

  // Validate 7 pilots against all 8 non-English locale bundles too
  for (const b of allDetails.filter((x) => x.detailModule === null)) {
    for (const l of NON_EN_LANGS) {
      if (!details[l][`brand.${b.slug}.seo`]?.title) throw new Error(`Missing ${l} pilot seo for ${b.slug}`)
      if (!catalog[l][`brand.${b.slug}.cardMeta`]) throw new Error(`Missing ${l} pilot cardMeta for ${b.slug}`)
    }
  }

  // Sort numerically by code ascending
  allDetails.sort((a, b) => Number(a.code || 999) - Number(b.code || 999))

  // Assert zero duplicate photos among published records
  const usedCards = new Map()
  const usedHeroes = new Map()
  const usedMobileHeroes = new Map()
  for (const b of allDetails) {
    if (b.cardImage) {
      if (usedCards.has(b.cardImage)) {
        throw new Error(`Duplicate cardImage "${b.cardImage}" shared between ${usedCards.get(b.cardImage)} and ${b.slug}`)
      }
      usedCards.set(b.cardImage, b.slug)
    }
    if (b.heroImage) {
      if (usedHeroes.has(b.heroImage)) {
        throw new Error(`Duplicate heroImage "${b.heroImage}" shared between ${usedHeroes.get(b.heroImage)} and ${b.slug}`)
      }
      usedHeroes.set(b.heroImage, b.slug)
    }
    if (b.heroMobileImage) {
      if (usedMobileHeroes.has(b.heroMobileImage)) {
        throw new Error(`Duplicate heroMobileImage "${b.heroMobileImage}" shared between ${usedMobileHeroes.get(b.heroMobileImage)} and ${b.slug}`)
      }
      usedMobileHeroes.set(b.heroMobileImage, b.slug)
    }
  }

  fs.writeFileSync(
    OUT_INDEX_PATH,
    `// AUTO-GENERATED BY scripts/sync-catalog-index.mjs — DO NOT EDIT MANUALLY\nexport const publishedCatalogIndex = ${JSON.stringify(allDetails, null, 2)}\n`,
    'utf-8',
  )

  const procList = allDetails.map((b) => ({
    slug: b.slug,
    code: b.code,
    name: b.name,
    category: b.category,
    categories: b.categories,
    cardMeta: b.cardMeta,
    cardImage: b.cardImage,
    heroImage: b.heroImage,
    cardPosition: b.cardPosition,
    ...(b.heroMobileImage
      ? {
          heroPosition: b.heroPosition,
          heroMobileImage: b.heroMobileImage,
          heroMobilePosition: b.heroMobilePosition,
        }
      : {}),
    detailModule: b.detailModule,
    alternativeSlugs: b.alternativeSlugs,
  }))
  fs.writeFileSync(
    OUT_PROC_INDEX_PATH,
    `export const procurementBrands = ${JSON.stringify(procList)};\nexport const getProcurementBrand = (slug) => procurementBrands.find(b => b.slug === slug);\nexport function getProcurementByCategory(catSlug) {\n  if (!catSlug) return { published: procurementBrands };\n  return { published: procurementBrands.filter(b => b.categories.includes(catSlug)) };\n}\n`,
    'utf-8',
  )

  const dirList = allDetails.map((b) => ({
    slug: b.slug,
    code: b.code,
    name: b.name,
    category: b.category,
    categories: b.categories,
    cardMeta: b.cardMeta,
    cardImage: b.cardImage,
    heroImage: b.heroImage,
    cardPosition: b.cardPosition,
    origin: b.origin,
    categoryLabel: b.categoryLabel,
    summary: b.summary,
    alternativeSlugs: b.alternativeSlugs,
    detailModule: b.detailModule,
  }))
  fs.writeFileSync(
    OUT_DIR_INDEX_PATH,
    `export const directoryBrands = ${JSON.stringify(dirList)};\nexport const getDirectoryBrand = (slug) => directoryBrands.find(b => b.slug === slug);\n`,
    'utf-8',
  )

  console.log(`Synced publishedCatalogIndex, procurementBrandsIndex, and brandsDirIndex: ${allDetails.length} published brands verified across all 9 languages (zero duplicates).`)
}

main().catch((err) => {
  console.error('sync-catalog-index failed:', err)
  process.exit(1)
})
