import { createContext, useContext, useEffect, useState } from 'react'
import { getProcurementBrand } from './procurementBrandsIndex'
import { ensureBrandCategoryLocale } from '../lib/localeStore'
import { normalizeI18nLang } from '../lib/locale'

const BrandDetailContext = createContext(null)

// Dynamic loaders sorted into lightweight pilot modules & 25 category detail bundles
const PILOT_LOADERS = {
  minotti: () => import('./brands/minotti.js'),
  'fendi-casa': () => import('./brands/fendiCasa.js'),
  gessi: () => import('./brands/gessi.js'),
  flos: () => import('./brands/flos.js'),
  blum: () => import('./brands/blum.js'),
  hettich: () => import('./brands/hettich.js'),
  hafele: () => import('./brands/hafele.js'),
}

const CAT_LOADERS = import.meta.glob('./brandDetails/*.js')
const CACHE = new Map()

function readHydratedScriptBrand(slug) {
  if (typeof document === 'undefined') return null
  const el = document.getElementById('__TWB_BRAND__')
  if (!el || !el.textContent) return null
  try {
    const data = JSON.parse(el.textContent)
    if (data && data.slug === slug) {
      CACHE.set(slug, data)
      return data
    }
  } catch {}
  return null
}

export async function loadBrandDetailAsync(slug, lang = 'en') {
  if (!slug) return null
  const normLang = normalizeI18nLang(lang)
  const indexEntry = getProcurementBrand(slug)
  const hintedCat = indexEntry ? (indexEntry.detailModule || indexEntry.category) : null
  const localePromise = hintedCat && normLang !== 'en'
    ? ensureBrandCategoryLocale(normLang, hintedCat)
    : Promise.resolve()

  if (CACHE.has(slug)) {
    await localePromise
    return CACHE.get(slug)
  }

  let loaded = null
  if (PILOT_LOADERS[slug]) {
    const [mod] = await Promise.all([PILOT_LOADERS[slug](), localePromise])
    const item = mod.default || mod
    if (item?.slug) {
      CACHE.set(slug, item)
      loaded = item
    }
  } else if (hintedCat) {
    const matchPath = Object.keys(CAT_LOADERS).find((p) => p.endsWith(`/${hintedCat}.js`))
    if (matchPath) {
      const [mod] = await Promise.all([CAT_LOADERS[matchPath](), localePromise])
      const map = mod.default || mod.brandsMap || {}
      for (const [k, obj] of Object.entries(map)) {
        if (obj?.slug) CACHE.set(obj.slug, obj)
        else CACHE.set(k, obj)
      }
      loaded = CACHE.get(slug) || indexEntry
    } else {
      await localePromise
      loaded = indexEntry
    }
  } else {
    await localePromise
  }

  const finalCat = loaded?.detailModule || loaded?.category
  if (finalCat && finalCat !== hintedCat && normLang !== 'en') {
    await ensureBrandCategoryLocale(normLang, finalCat)
  }
  return loaded || indexEntry
}

export function BrandDetailProvider({ value, children }) {
  return (
    <BrandDetailContext.Provider value={value}>
      {children}
    </BrandDetailContext.Provider>
  )
}

export function useBrandDetail(slug, lang = 'en') {
  const ssrBrand = useContext(BrandDetailContext)
  const indexFallback = getProcurementBrand(slug)
  const normLang = normalizeI18nLang(lang)
  const [, setLocaleVersion] = useState(0)

  const [detail, setDetail] = useState(() => {
    if (ssrBrand && ssrBrand.slug === slug) return ssrBrand
    const hydrated = readHydratedScriptBrand(slug)
    if (hydrated) return hydrated
    if (CACHE.has(slug)) return CACHE.get(slug)
    return null
  })

  useEffect(() => {
    let active = true
    const ssrMatch = ssrBrand && ssrBrand.slug === slug ? ssrBrand : null
    const hydrated = !ssrMatch ? readHydratedScriptBrand(slug) : null
    const cached = !ssrMatch && !hydrated && CACHE.has(slug) ? CACHE.get(slug) : null
    const known = ssrMatch || hydrated || cached

    if (known) {
      setDetail(known)
      const catKey = known.detailModule || known.category || indexFallback?.category
      if (catKey && normLang !== 'en') {
        ensureBrandCategoryLocale(normLang, catKey).then(() => {
          if (active) setLocaleVersion((v) => v + 1)
        })
      }
      return () => {
        active = false
      }
    }

    setDetail(null)
    loadBrandDetailAsync(slug, normLang).then((loaded) => {
      if (active && loaded) {
        setDetail(loaded)
        setLocaleVersion((v) => v + 1)
      }
    })

    return () => {
      active = false
    }
  }, [slug, ssrBrand, normLang, indexFallback?.category])

  return {
    detail: detail || indexFallback,
    isDetailReady: Boolean(detail && detail.history && detail.collections),
  }
}
