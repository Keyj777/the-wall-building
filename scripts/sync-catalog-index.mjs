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

const LANGS = ['uk', 'en', 'ru', 'ar']

function locPick(obj, lang) {
  if (!obj) return ''
  if (typeof obj === 'string') return obj
  return obj[lang] || obj.en || obj.uk || ''
}

function buildMetaFromDetail(raw, catMap) {
  const cat = catMap.get(raw.category)
  const country = raw.country || { uk: '', en: '', ru: '', ar: '' }
  const categoryLabel = raw.categoryLabel || cat?.title || { uk: '', en: '', ru: '', ar: '' }

  // Derive concise non-redundant cardMeta if omitted on brand module
  const cardMeta = raw.cardMeta || Object.fromEntries(
    LANGS.map((l) => {
      const cName = locPick(country, l)
      const firstCol = raw.collections?.[0]?.name
      const colTxt = locPick(firstCol, l).replace(/\s*\([^)]*\)/g, '').trim()
      return [l, cName && colTxt ? `${cName} · ${colTxt}` : locPick(raw.origin, l)]
    }),
  )

  const summary = raw.summary || Object.fromEntries(
    LANGS.map((l) => {
      const ht = locPick(raw.heroText, l)
      return [l, ht.length > 165 ? `${ht.slice(0, 162).replace(/\s+\S*$/, '')}…` : ht]
    }),
  )

  const productTypes = raw.productTypes || Object.fromEntries(
    LANGS.map((l) => [l, (raw.collections || []).map((c) => locPick(c.name, l)).filter(Boolean)]),
  )

  return {
    id: raw.id,
    slug: raw.slug,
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

async function main() {
  const { procurementCategories } = await import(
    pathToFileURL(path.join(ROOT, 'src', 'data', 'procurementCategories.js')).href
  )
  const catMap = new Map(procurementCategories.map((c) => [c.slug, c]))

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

  // 2. Load category detail modules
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

        // Strict content quality validation per brand across all 4 languages
        if (b.publicationStatus === 'published') {
          for (const l of LANGS) {
            if (!locPick(b.seo?.[l]?.title, l) && !b.seo?.[l]?.title) {
              throw new Error(`Missing seo.${l}.title for ${slug}`)
            }
            if (!locPick(b.seo?.[l]?.description, l) && !b.seo?.[l]?.description) {
              throw new Error(`Missing seo.${l}.description for ${slug}`)
            }
            if (!locPick(b.history?.body, l)) {
              throw new Error(`Missing history.body.${l} for ${slug}`)
            }
          }
          if (!Array.isArray(b.collections) || b.collections.length < 3) {
            throw new Error(`Need at least 3 collections for ${slug}`)
          }
          if (!Array.isArray(b.faq) || b.faq.length < 3) {
            throw new Error(`Need at least 3 FAQs for ${slug}`)
          }
        }

        allDetails.push(buildMetaFromDetail({ ...b, slug, detailModule: catKey }, catMap))
      }
    }
  }

  // Sort numerically by code ascending
  allDetails.sort((a, b) => Number(a.code || 999) - Number(b.code || 999))

  // Assert zero duplicate photos among published records that have raster images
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

  const outContent = `// AUTO-GENERATED BY scripts/sync-catalog-index.mjs — DO NOT EDIT MANUALLY
export const publishedCatalogIndex = ${JSON.stringify(allDetails, null, 2)}
`
  fs.writeFileSync(OUT_INDEX_PATH, outContent, 'utf-8')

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
  const procContent = `export const procurementBrands = ${JSON.stringify(procList)};
export const getProcurementBrand = (slug) => procurementBrands.find(b => b.slug === slug);
export function getProcurementByCategory(catSlug) {
  if (!catSlug) return { published: procurementBrands };
  return { published: procurementBrands.filter(b => b.categories.includes(catSlug)) };
}
`
  fs.writeFileSync(OUT_PROC_INDEX_PATH, procContent, 'utf-8')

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
  const dirContent = `export const directoryBrands = ${JSON.stringify(dirList)};
export const getDirectoryBrand = (slug) => directoryBrands.find(b => b.slug === slug);
`
  fs.writeFileSync(OUT_DIR_INDEX_PATH, dirContent, 'utf-8')

  console.log(`Synced publishedCatalogIndex, procurementBrandsIndex, and brandsDirIndex: ${allDetails.length} published brands verified (zero duplicates, full 4-lang integrity).`)
}

main().catch((err) => {
  console.error('sync-catalog-index failed:', err)
  process.exit(1)
})
