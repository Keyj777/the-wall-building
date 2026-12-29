import { normalizeI18nLang } from './locale.js'

const UI_LOADERS = import.meta.glob(['../locales/ui/*.js', '!../locales/ui/en.js'])
const CORE_LOADERS = import.meta.glob('../locales/core/*.js')
const CATALOG_LOADERS = import.meta.glob('../locales/catalog/*.js')
const BRAND_CAT_LOADERS = import.meta.glob('../locales/brandDetails/*/*.js')

const uiLoaded = new Set(['en'])
const uiMaps = new Map()
const coreMaps = new Map()
const catalogMaps = new Map()
const brandCatMaps = new Map()
const pendingPromises = new Map()

let uiBundleRegistrar = null

export function setUiBundleRegistrar(fn) {
  uiBundleRegistrar = fn
}

export function isUiLocaleLoaded(lang) {
  return uiLoaded.has(normalizeI18nLang(lang))
}

function getByPath(root, dotPath) {
  let cur = root
  for (const seg of dotPath.split('.')) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = cur[seg]
  }
  return cur
}

export async function ensureUiLocale(lang) {
  const norm = normalizeI18nLang(lang)
  if (uiLoaded.has(norm)) return
  const key = `ui:${norm}`
  if (pendingPromises.has(key)) return pendingPromises.get(key)

  const matchPath = Object.keys(UI_LOADERS).find((p) => p.endsWith(`/${norm}.js`))
  if (!matchPath) return

  const promise = UI_LOADERS[matchPath]()
    .then((mod) => {
      const bundle = mod?.default || mod
      if (bundle) {
        uiMaps.set(norm, bundle)
        if (typeof uiBundleRegistrar === 'function') {
          uiBundleRegistrar(norm, bundle)
        }
      }
      uiLoaded.add(norm)
    })
    .finally(() => pendingPromises.delete(key))

  pendingPromises.set(key, promise)
  return promise
}

export async function ensureCoreLocale(lang) {
  const norm = normalizeI18nLang(lang)
  if (norm === 'en' || coreMaps.has(norm)) return
  const key = `core:${norm}`
  if (pendingPromises.has(key)) return pendingPromises.get(key)

  const matchPath = Object.keys(CORE_LOADERS).find((p) => p.endsWith(`/${norm}.js`))
  if (!matchPath) return

  const promise = CORE_LOADERS[matchPath]()
    .then((mod) => {
      coreMaps.set(norm, mod?.default || {})
    })
    .finally(() => pendingPromises.delete(key))

  pendingPromises.set(key, promise)
  return promise
}

export async function ensureCatalogLocale(lang) {
  const norm = normalizeI18nLang(lang)
  if (norm === 'en' || catalogMaps.has(norm)) return
  const key = `catalog:${norm}`
  if (pendingPromises.has(key)) return pendingPromises.get(key)

  const matchPath = Object.keys(CATALOG_LOADERS).find((p) => p.endsWith(`/${norm}.js`))
  if (!matchPath) return

  const promise = CATALOG_LOADERS[matchPath]()
    .then((mod) => {
      catalogMaps.set(norm, mod?.default || {})
    })
    .finally(() => pendingPromises.delete(key))

  pendingPromises.set(key, promise)
  return promise
}

export async function ensureBrandCategoryLocale(lang, categorySlug) {
  const norm = normalizeI18nLang(lang)
  if (!categorySlug || norm === 'en') return
  const mapKey = `${categorySlug}/${norm}`
  if (brandCatMaps.has(mapKey)) return
  const pendKey = `brandCat:${mapKey}`
  if (pendingPromises.has(pendKey)) return pendingPromises.get(pendKey)

  const matchPath = Object.keys(BRAND_CAT_LOADERS).find((p) => p.endsWith(`/${categorySlug}/${norm}.js`))
  if (!matchPath) return

  const promise = BRAND_CAT_LOADERS[matchPath]()
    .then((mod) => {
      const existing = brandCatMaps.get(norm) || {}
      brandCatMaps.set(norm, { ...existing, ...(mod?.default || {}) })
      brandCatMaps.set(mapKey, true)
    })
    .finally(() => pendingPromises.delete(pendKey))

  pendingPromises.set(pendKey, promise)
  return promise
}

export async function ensureLocaleLoaded(lang, pathname = '/', opts = {}) {
  const norm = normalizeI18nLang(lang)
  const tasks = [ensureUiLocale(norm), ensureCoreLocale(norm)]

  const clean = String(pathname || '/').toLowerCase()
  const needsCatalog =
    opts.withCatalog ||
    clean.includes('/procurement') ||
    clean.includes('/brands') ||
    clean.includes('/services')

  if (needsCatalog) {
    tasks.push(ensureCatalogLocale(norm))
  }
  await Promise.all(tasks)
}

export function lookupLocaleValue(lang, tKey) {
  if (!tKey) return undefined
  const norm = normalizeI18nLang(lang)
  if (norm === 'en') return undefined

  const brandMerged = brandCatMaps.get(norm)
  if (brandMerged && tKey in brandMerged) return brandMerged[tKey]

  const catMap = catalogMaps.get(norm)
  if (catMap && tKey in catMap) return catMap[tKey]

  const coreMap = coreMaps.get(norm)
  if (coreMap && tKey in coreMap) return coreMap[tKey]

  if (tKey.startsWith('jsx.') || tKey.startsWith('extra.') || tKey.startsWith('specForm.')) {
    const uiMap = uiMaps.get(norm)
    if (uiMap) {
      const v = getByPath(uiMap, tKey)
      if (v !== undefined) return v
    }
  }

  return undefined
}
