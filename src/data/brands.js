import minotti from './brands/minotti.js'
import fendiCasa from './brands/fendiCasa.js'
import gessi from './brands/gessi.js'
import flos from './brands/flos.js'
import blum from './brands/blum.js'
import hettich from './brands/hettich.js'
import hafele from './brands/hafele.js'
import { draftBrands } from './brandDrafts.js'
import { procurementCategories } from './procurementCategories.js'
export { brandsCatalog } from './brandsMeta.js'

/**
 * Published pilot manufacturers (7 houses across 4 languages = 28 indexed brand pages).
 * Only brands with `publicationStatus === 'published'` receive standalone routes and sitemap URLs.
 */
export const publishedBrands = [
  minotti,
  fendiCasa,
  gessi,
  flos,
  blum,
  hettich,
  hafele,
].filter((b) => b.publicationStatus === 'published')

export const draftManufacturers = draftBrands
export const allManufacturers = [...publishedBrands, ...draftManufacturers]

// Kept as `brands` for seamless compatibility across existing components and prerender.
export const brands = publishedBrands
export const brandSlugs = publishedBrands.map((b) => b.slug)

export const getBrand = (slug) => publishedBrands.find((b) => b.slug === slug)

export const brandCategories = [
  {
    id: 'all',
    label: { uk: 'Усі напрями', en: 'All categories', ru: 'Все направления', ar: 'جميع الفئات' },
  },
  ...procurementCategories.map((c) => ({
    id: c.slug,
    code: c.code,
    label: c.title,
  })),
]

/**
 * Returns both published pilot brands and registered draft houses for a category slug.
 */
export function getManufacturersByCategory(categorySlug) {
  if (!categorySlug) {
    return { published: publishedBrands, drafts: draftManufacturers }
  }
  return {
    published: publishedBrands.filter((b) => b.categories.includes(categorySlug)),
    drafts: draftManufacturers.filter((b) => b.categories.includes(categorySlug)),
  }
}

/**
 * Searches across categories, subcategories, localized keywords, published houses & draft houses.
 */
export function searchProcurementCatalog(rawQuery = '') {
  const q = String(rawQuery || '').trim().toLowerCase()
  if (!q) {
    return { categories: procurementCategories, published: publishedBrands, drafts: [] }
  }

  const matchesTextList = (val) => {
    if (!val) return false
    if (typeof val === 'string') return val.toLowerCase().includes(q)
    if (Array.isArray(val)) return val.some(matchesTextList)
    if (typeof val === 'object') return Object.values(val).some(matchesTextList)
    return false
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
