// Consent-aware, non-blocking analytics & conversion telemetry with event_id deduplication.
// Never sends raw PII (names, phones, emails) into third-party analytics payloads.
let loaded = false
let seq = 0

function nextEventId(prefix = 'twb') {
  seq += 1
  const rand = Math.random().toString(36).slice(2, 8)
  return `${prefix}_${Date.now()}_${seq}_${rand}`
}

/**
 * Fires a custom tracking event across Plausible, GA4 (gtag), and Meta Pixel (queued safely).
 * Optional metaEventName maps internal business actions to standard Meta Pixel events
 * (e.g. 'Lead', 'Contact', 'SubmitApplication') with unique eventID for CAPI deduplication.
 */
export function trackEvent(name, props = {}, metaEventName = '') {
  if (typeof window === 'undefined') return
  const eventId = nextEventId(name)
  const payload = { ...props, event_id: eventId }

  if (typeof window.plausible === 'function') {
    window.plausible(name, { props: payload })
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload)
  }
  if (typeof window.fbq === 'function') {
    if (metaEventName) {
      window.fbq('track', metaEventName, { content_name: name, ...props }, { eventID: eventId })
    } else {
      window.fbq('trackCustom', name, props, { eventID: eventId })
    }
  }
}

/** Helper to track outbound contact channel clicks (WhatsApp, Telegram, Phone, Email). */
export function trackContactClick(channel, surface = 'site') {
  trackEvent(`contact_${channel}`, { channel, surface }, 'Contact')
}

export function initAnalytics() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('consent', 'grant')
    if (!window.__twbPxInited) {
      window.__twbPxInited = 1
      window.fbq('init', '1789198265410934')
      window.fbq('track', 'PageView')
    }
    if (typeof window.__twbLoadPixel === 'function') window.__twbLoadPixel()
  }
  if (loaded) return
  const plausible = import.meta.env.VITE_PLAUSIBLE_DOMAIN
  const ga = import.meta.env.VITE_GA_ID
  if (!plausible && !ga) return // nothing configured -> stay a no-op
  loaded = true

  if (plausible) {
    const s = document.createElement('script')
    s.defer = true
    s.dataset.domain = plausible
    s.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(s)
  }
  if (ga) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    window.gtag = gtag
    gtag('js', new Date())
    gtag('config', ga)
  }
}

export function revokeAnalytics() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('consent', 'revoke')
  }
}
