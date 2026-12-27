import { createContext, useContext, useEffect, useState } from 'react'
import { getProcurementBrand } from './procurementBrandsIndex'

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

export async function loadBrandDetailAsync(slug) {
  if (!slug) return null
  if (CACHE.has(slug)) return CACHE.get(slug)

  if (PILOT_LOADERS[slug]) {
    const mod = await PILOT_LOADERS[slug]()
    const item = mod.default || mod
    if (item?.slug) {
      CACHE.set(slug, item)
      return item
    }
  }

  const indexEntry = getProcurementBrand(slug)
  if (!indexEntry) return null

  const catKey = indexEntry.detailModule || indexEntry.category
  const matchPath = Object.keys(CAT_LOADERS).find((p) => p.endsWith(`/${catKey}.js`))
  if (matchPath) {
    const mod = await CAT_LOADERS[matchPath]()
    const map = mod.default || mod.brandsMap || {}
    for (const [k, obj] of Object.entries(map)) {
      if (obj?.slug) CACHE.set(obj.slug, obj)
      else CACHE.set(k, obj)
    }
    if (CACHE.has(slug)) return CACHE.get(slug)
  }

  return indexEntry
}

export function BrandDetailProvider({ value, children }) {
  return (
    <BrandDetailContext.Provider value={value}>
      {children}
    </BrandDetailContext.Provider>
  )
}

export function useBrandDetail(slug) {
  const ssrBrand = useContext(BrandDetailContext)
  const indexFallback = getProcurementBrand(slug)

  const [detail, setDetail] = useState(() => {
    if (ssrBrand && ssrBrand.slug === slug) return ssrBrand
    const hydrated = readHydratedScriptBrand(slug)
    if (hydrated) return hydrated
    if (CACHE.has(slug)) return CACHE.get(slug)
    return null
  })

  useEffect(() => {
    let active = true
    if (ssrBrand && ssrBrand.slug === slug) {
      setDetail(ssrBrand)
      return undefined
    }
    const hydrated = readHydratedScriptBrand(slug)
    if (hydrated) {
      setDetail(hydrated)
      return undefined
    }
    if (CACHE.has(slug)) {
      setDetail(CACHE.get(slug))
      return undefined
    }

    setDetail(null)
    loadBrandDetailAsync(slug).then((loaded) => {
      if (active && loaded) setDetail(loaded)
    })

    return () => {
      active = false
    }
  }, [slug, ssrBrand])

  return {
    detail: detail || indexFallback,
    isDetailReady: Boolean(detail && detail.history && detail.collections),
  }
}
