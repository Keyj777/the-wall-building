import { publishedCatalogIndex } from './publishedIndex.js'
import { draftBrands } from './brandDrafts.js'
import { procurementCategories } from './procurementCategories.js'
import { localize } from '../lib/localize.js'
export { brandsCatalog } from './brandsMeta.js'

/**
 * Lightweight central index of all published manufacturers (scales 7 -> 25 -> 50 -> 100 -> 196).
 * Full editorial bodies & per-language dictionaries load on demand via brandDetailContext.jsx + localeStore.js
 * so client entry bundles stay lean and Core Web Vitals stay fast.
 */
export const publishedBrands = publishedCatalogIndex.filter((b) => b.publicationStatus === 'published')

const publishedSlugSet = new Set(publishedBrands.map((b) => b.slug))

/**
 * Draft manufacturers not yet promoted to full standalone detail pages.
 * Automatically shrinks cleanly as batches promote manufacturers into publishedCatalogIndex.
 */
export const draftManufacturers = draftBrands.filter((d) => !publishedSlugSet.has(d.slug))
export const allManufacturers = [...publishedBrands, ...draftManufacturers]

export const brands = publishedBrands
export const brandSlugs = publishedBrands.map((b) => b.slug)

export const getBrand = (slug) => publishedBrands.find((b) => b.slug === slug)

export const brandCategories = [
  {
    id: 'all',
    label: { _k: 'core.brandsMeta.brandCategories[0].label', en: 'All categories' },
  },
  ...procurementCategories.map((c) => ({
    id: c.slug,
    code: c.code,
    label: c.title,
  })),
]

/**
 * Returns both published houses and remaining draft houses for a category slug.
 */
export function getManufacturersByCategory(categorySlug) {
  if (!categorySlug) {
    return { published: publishedBrands, drafts: draftManufacturers }
  }
  return {
    published: publishedBrands.filter((b) => b.categories.includes(categorySlug)),
    drafts: draftManufacturers.filter((d) => d.categories.includes(categorySlug)),
  }
}

/**
 * Instant search across categories, subcategories, localized keywords, published & draft manufacturers.
 */
export function searchProcurementCatalog(rawQuery = '', lang = 'en') {
  const q = String(rawQuery || '').trim().toLowerCase()
  if (!q) {
    return { categories: procurementCategories, published: publishedBrands, drafts: [] }
  }

  const checkRawOrLoc = (val) => {
    if (!val) return false
    if (typeof val === 'string') return val.toLowerCase().includes(q)
    if (Array.isArray(val)) return val.some(checkRawOrLoc)
    if (typeof val === 'object') return Object.values(val).some(checkRawOrLoc)
    return false
  }

  const matchesTextList = (val) => {
    if (!val) return false
    const localized = localize(val, lang)
    if (checkRawOrLoc(localized)) return true
    if (lang !== 'en') {
      const enVal = localize(val, 'en')
      if (checkRawOrLoc(enVal)) return true
    }
    return checkRawOrLoc(val)
  }

  const matchedPublished = publishedBrands.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      matchesTextList(b.aliases) ||
      matchesTextList(b.country) ||
      matchesTextList(b.categoryLabel) ||
      matchesTextList(b.cardMeta) ||
      matchesTextList(b.summary) ||
      matchesTextList(b.tagline) ||
      matchesTextList(b.productTypes) ||
      matchesTextList(b.subcategories),
  )

  const matchedDrafts = draftManufacturers.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      matchesTextList(d.aliases) ||
      matchesTextList(d.country) ||
      matchesTextList(d.cardMeta) ||
      matchesTextList(d.productTypes),
  )

  const matchedBrandCats = new Set([
    ...matchedPublished.flatMap((b) => b.categories),
    ...matchedDrafts.flatMap((d) => d.categories),
  ])

  const matchedCategories = procurementCategories.filter(
    (c) =>
      matchedBrandCats.has(c.slug) ||
      matchesTextList(c.title) ||
      matchesTextList(c.subcategories) ||
      matchesTextList(c.keywords) ||
      c.code.includes(q),
  )

  return {
    categories: matchedCategories,
    published: matchedPublished,
    drafts: matchedDrafts,
  }
}

export function getCatalogInventoryStats() {
  return {
    categoriesTotal: procurementCategories.length,
    categoriesPrimary: procurementCategories.filter((c) => c.isPrimary).length,
    categoriesExpanded: procurementCategories.filter((c) => !c.isPrimary).length,
    publishedBrands: publishedBrands.length,
    draftManufacturers: draftManufacturers.length,
    totalManufacturers: allManufacturers.length,
  }
}
