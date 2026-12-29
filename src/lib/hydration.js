// Tracks whether initial SSR hydration has finished so scroll reveals match SSR markup cleanly.
let hydrated = false

export function isInitialHydration() {
  return typeof window === 'undefined' || !hydrated
}

export function markHydrated() {
  hydrated = true
}
