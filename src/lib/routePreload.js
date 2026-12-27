import { createElement, lazy } from 'react'

// Lazy wrapper that synchronously renders once `.preload()` finishes,
// eliminating React.lazy's initial throw and Suspense fallback CLS on hydration/mount.
export function lazyWithPreload(loader) {
  let Loaded = null
  let pending = null

  const load = () => {
    if (Loaded) return Promise.resolve({ default: Loaded })
    if (!pending) {
      pending = loader().then((mod) => {
        Loaded = mod.default
        return mod
      })
    }
    return pending
  }

  const LazyComp = lazy(load)
  function Preloadable(props) {
    return Loaded ? createElement(Loaded, props) : createElement(LazyComp, props)
  }
  Preloadable.preload = load
  return Preloadable
}

export const PageHome = lazyWithPreload(() => import('../pages/Home'))
export const PageAbout = lazyWithPreload(() => import('../pages/About'))
export const PageServices = lazyWithPreload(() => import('../pages/Services'))
export const PageServiceDetail = lazyWithPreload(() => import('../pages/ServiceDetail'))
export const PageProjects = lazyWithPreload(() => import('../pages/Projects'))
export const PageProjectDetail = lazyWithPreload(() => import('../pages/ProjectDetail'))
export const PageTeam = lazyWithPreload(() => import('../pages/Team'))
export const PageJournal = lazyWithPreload(() => import('../pages/Journal'))
export const PageJournalPost = lazyWithPreload(() => import('../pages/JournalPost'))
export const PageProcurement = lazyWithPreload(() => import('../pages/Procurement'))
export const PageBrands = lazyWithPreload(() => import('../pages/Brands'))
export const PageBrandDetail = lazyWithPreload(() => import('../pages/BrandDetail'))
export const PageEstimate = lazyWithPreload(() => import('../pages/Estimate'))
export const PageGuarantees = lazyWithPreload(() => import('../pages/Guarantees'))
export const PageContacts = lazyWithPreload(() => import('../pages/Contacts'))
export const PageLegal = lazyWithPreload(() => import('../pages/Legal'))
export const PageNotFound = lazyWithPreload(() => import('../pages/NotFound'))

export function matchRouteLoader(pathname = '/') {
  const clean = String(pathname || '/')
    .replace(/^\/(?:ua|ru|en|ar)(?=\/|$)/i, '')
    .replace(/\/+$/, '') || '/'

  if (clean === '/') return PageHome
  if (clean === '/about') return PageAbout
  if (clean === '/services') return PageServices
  if (clean.startsWith('/services/')) return PageServiceDetail
  if (clean === '/projects') return PageProjects
  if (clean.startsWith('/projects/')) return PageProjectDetail
  if (clean === '/team') return PageTeam
  if (clean === '/journal') return PageJournal
  if (clean.startsWith('/journal/')) return PageJournalPost
  if (clean === '/procurement' || clean.startsWith('/procurement/')) return PageProcurement
  if (clean === '/brands') return PageBrands
  if (clean.startsWith('/brands/')) return PageBrandDetail
  if (clean === '/estimate') return PageEstimate
  if (clean === '/guarantees') return PageGuarantees
  if (clean === '/contacts') return PageContacts
  if (clean === '/privacy' || clean === '/cookies') return PageLegal
  return PageNotFound
}

export async function preloadRouteChunk(pathname) {
  try {
    const Comp = matchRouteLoader(pathname)
    if (Comp?.preload) await Comp.preload()
  } catch {
    // Let React.lazy / ErrorBoundary surface load errors cleanly if retry is needed.
  }
}
