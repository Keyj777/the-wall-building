// Consent-aware, non-blocking analytics & conversion telemetry with event_id deduplication.
// Never sends raw PII (names, phones, emails) into third-party analytics payloads.
let loaded = false
let seq = 0
let lastTrackedPageView = ''
let hasDispatchedPageView = false
let pendingViewTimer = null
let pendingTitleObserver = null
const recentEventTimes = new Map()
const ATTR_STORAGE_KEY = 'twb_attribution_v1'

const CONTACT_EVENT_MAP = {
  whatsapp: 'whatsapp_click',
  phone: 'phone_click',
  email: 'email_click',
  telegram: 'telegram_click',
}

function getConfiguredGaId() {
  return (import.meta.env.VITE_GA_ID || '').trim()
}

function isDebugMode() {
  if (typeof window === 'undefined') return false
  try {
    const params = new URLSearchParams(window.location.search || '')
    const raw = params.get('ga_debug') ?? params.get('debug_mode')
    if (raw === '1' || raw === 'true') {
      window.sessionStorage?.setItem('twb_ga_debug', '1')
      return true
    }
    if (raw === '0' || raw === 'false') {
      window.sessionStorage?.removeItem('twb_ga_debug')
      return false
    }
    return window.sessionStorage?.getItem('twb_ga_debug') === '1'
  } catch {
    return false
  }
}

function isConsentAccepted() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage?.getItem('cookie-consent') === 'accepted'
  } catch {
    return false
  }
}

function nextEventId(prefix = 'twb') {
  seq += 1
  const rand = Math.random().toString(36).slice(2, 8)
  return `${prefix}_${Date.now()}_${seq}_${rand}`
}

function isDuplicateDispatch(key, windowMs = 250) {
  const now = Date.now()
  const prev = recentEventTimes.get(key)
  if (prev && now - prev < windowMs) return true
  recentEventTimes.set(key, now)
  if (recentEventTimes.size > 100) {
    for (const [k, ts] of recentEventTimes) {
      if (now - ts > 5000) recentEventTimes.delete(k)
    }
  }
  return false
}

/**
 * Stores non-PII traffic source & UTM parameters once per session for lead-source breakdown.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {}
  try {
    const existingRaw = window.sessionStorage?.getItem(ATTR_STORAGE_KEY)
    const existing = existingRaw ? JSON.parse(existingRaw) : {}
    const params = new URLSearchParams(window.location.search || '')
    const utmSource = params.get('utm_source') || existing.utm_source || ''
    const utmMedium = params.get('utm_medium') || existing.utm_medium || ''
    const utmCampaign = params.get('utm_campaign') || existing.utm_campaign || ''
    let referrerHost = existing.referrer_host || ''
    if (!referrerHost && document.referrer) {
      try {
        const refHost = new URL(document.referrer).hostname.replace(/^www\./i, '')
        if (refHost && refHost !== window.location.hostname.replace(/^www\./i, '')) {
          referrerHost = refHost
        }
      } catch {
        // Ignore invalid referrer URL
      }
    }
    const next = {
      landing_path: existing.landing_path || window.location.pathname || '/',
      ...(utmSource ? { utm_source: utmSource.slice(0, 64) } : {}),
      ...(utmMedium ? { utm_medium: utmMedium.slice(0, 64) } : {}),
      ...(utmCampaign ? { utm_campaign: utmCampaign.slice(0, 80) } : {}),
      ...(referrerHost ? { referrer_host: referrerHost.slice(0, 80) } : {}),
    }
    window.sessionStorage?.setItem(ATTR_STORAGE_KEY, JSON.stringify(next))
    return next
  } catch {
    return {}
  }
}

export function getAttributionContext() {
  if (typeof window === 'undefined') return {}
  const attr = captureAttribution()
  return {
    page_path: window.location.pathname || '/',
    page_lang: (document.documentElement.lang || 'en').toLowerCase(),
    ...attr,
  }
}

/**
 * Fires a custom tracking event across Plausible, GA4 (gtag), and Meta Pixel (queued safely).
 * Optional metaEventName maps internal business actions to standard Meta Pixel events
 * (e.g. 'Lead', 'Contact', 'SubmitApplication') with unique eventID for CAPI deduplication.
 * Pass `null` as metaEventName to suppress sending secondary custom Meta Pixel noise.
 */
export function trackEvent(name, props = {}, metaEventName = '') {
  if (typeof window === 'undefined') return
  const calcSig = name === 'calculator_complete'
    ? `:${props.property_type || ''}:${props.finish_level || ''}:${props.scope || ''}:${props.area_m2 || ''}`
    : ''
  const dedupKey = `${name}:${metaEventName}:${props.surface || props.lead_source || props.form_id || props.channel || props.step || ''}${calcSig}`
  if (isDuplicateDispatch(dedupKey)) return

  const eventId = nextEventId(name)
  const attr = getAttributionContext()
  const debug = isDebugMode()
  const payload = { ...attr, ...props, event_id: eventId, ...(debug ? { debug_mode: true } : {}) }

  if (typeof window.plausible === 'function') {
    window.plausible(name, { props: payload })
  }
  if (typeof window.gtag === 'function' && isConsentAccepted()) {
    window.gtag('event', name, payload)
  }
  if (typeof window.fbq === 'function') {
    if (metaEventName) {
      window.fbq('track', metaEventName, { content_name: name, ...props }, { eventID: eventId })
    } else if (metaEventName !== null) {
      window.fbq('trackCustom', name, props, { eventID: eventId })
    }
  }
}

/**
 * Sends a single deduplicated SPA page_view event to GA4 after cookie consent.
 */
export function trackPageView(pagePath, lang = 'en') {
  if (typeof window === 'undefined') return
  const attr = captureAttribution()
  if (!isConsentAccepted() || typeof window.gtag !== 'function') return
  const cleanPath = pagePath || window.location.pathname + window.location.search
  const normLang = String(lang || document.documentElement.lang || 'en').toLowerCase().replace(/^ua$/, 'uk')
  const viewKey = `${cleanPath}::${normLang}`
  if (lastTrackedPageView === viewKey) return
  lastTrackedPageView = viewKey

  if (pendingViewTimer) {
    clearTimeout(pendingViewTimer)
    pendingViewTimer = null
  }
  if (pendingTitleObserver) {
    pendingTitleObserver.disconnect()
    pendingTitleObserver = null
  }

  const dispatch = () => {
    hasDispatchedPageView = true
    window.gtag('event', 'page_view', {
      page_path: cleanPath,
      page_location: window.location.href,
      page_title: document.title,
      language: normLang,
      ...attr,
      ...(isDebugMode() ? { debug_mode: true } : {}),
    })
  }

  // Initial load / F5 already has exact SSR <title>; SPA route transitions wait for
  // <AnimatePresence> exit + react-helmet-async <title> update (up to 450ms fallback).
  if (!hasDispatchedPageView) {
    dispatch()
    return
  }

  const prevTitle = document.title
  const finish = () => {
    if (pendingViewTimer) {
      clearTimeout(pendingViewTimer)
      pendingViewTimer = null
    }
    if (pendingTitleObserver) {
      pendingTitleObserver.disconnect()
      pendingTitleObserver = null
    }
    dispatch()
  }

  // react-helmet-async replaces/updates <title> inside <head> after <AnimatePresence mode="wait"> finishes
  if (document.head && typeof MutationObserver !== 'undefined') {
    pendingTitleObserver = new MutationObserver(() => {
      if (document.title && document.title !== prevTitle) {
        finish()
      }
    })
    pendingTitleObserver.observe(document.head, { childList: true, characterData: true, subtree: true })
  }
  pendingViewTimer = setTimeout(finish, 950)
}

/** Helper to track outbound contact channel clicks (WhatsApp, Phone, Email, Telegram). */
export function trackContactClick(channel, surface = 'site') {
  const normChannel = String(channel || '').toLowerCase()
  const eventName = CONTACT_EVENT_MAP[normChannel] || `contact_${normChannel}`
  trackEvent(eventName, { channel: normChannel, surface, lead_source: surface }, 'Contact')
}

/** Tracks quote / consultation intent across Estimate, Procurement and Brand funnels. */
export function trackQuoteRequest(surface = 'site', extra = {}) {
  trackEvent('request_quotation', { surface, lead_source: surface, ...extra }, '')
}

/** Tracks Calculator first interaction (`calculator_start`). */
export function trackCalculatorStart(props = {}) {
  trackEvent('calculator_start', { surface: 'estimate_calculator', lead_source: 'estimate_calculator', ...props }, '')
}

/** Tracks Calculator completed configuration / quote (`calculator_complete`). */
export function trackCalculatorComplete(props = {}) {
  trackEvent('calculator_complete', { surface: 'estimate_calculator', lead_source: 'estimate_calculator', ...props }, null)
}

/** Tracks non-PII file attachments added to SpecificationForm (`specification_upload`). */
export function trackSpecificationUpload(props = {}) {
  trackEvent('specification_upload', { surface: props.lead_source || 'specification_form', ...props }, '')
}

/**
 * Tracks verified lead form submissions strictly AFTER HTTP 200 confirmation.
 * Uses `generate_lead` as single canonical conversion + secondary segment events for reporting.
 */
export function trackLeadSubmission({
  formId = 'contact_form',
  leadType = 'general',
  category = '',
  manufacturer = '',
  filesCount = 0,
  leadSource = 'site',
  isB2B = false,
  isProcurement = false,
  confirmed = false,
  lang = 'en',
} = {}) {
  if (!confirmed) return
  const baseProps = {
    form_id: formId,
    lead_type: leadType,
    lead_source: leadSource,
    lang,
    ...(category ? { category } : {}),
    ...(manufacturer ? { manufacturer } : {}),
    ...(filesCount ? { files_count: filesCount } : {}),
  }
  trackEvent('form_submit', baseProps, null)
  trackEvent('generate_lead', baseProps, 'Lead')
  if (isProcurement) trackEvent('procurement_lead', baseProps, null)
  if (isB2B) trackEvent('b2b_lead', baseProps, null)
}

export function initAnalytics() {
  captureAttribution()
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('consent', 'grant')
    if (!window.__twbPxInited) {
      window.__twbPxInited = 1
      window.fbq('init', '1789198265410934')
      window.fbq('track', 'PageView')
    }
    if (typeof window.__twbLoadPixel === 'function') window.__twbLoadPixel()
  }
  const plausible = (import.meta.env.VITE_PLAUSIBLE_DOMAIN || '').trim()
  const ga = getConfiguredGaId()
  if (ga && typeof window !== 'undefined') {
    window[`ga-disable-${ga}`] = false
  }
  if (loaded) {
    if (ga) {
      trackPageView(window.location.pathname + window.location.search, document.documentElement.lang || 'en')
    }
    return
  }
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
    const debug = isDebugMode()
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    window.gtag = window.gtag || gtag
    if (window.__twbGaConfigured !== ga) {
      window.__twbGaConfigured = ga
      // Suppress gtag automatic container page_view (za208) before js/config so only explicit trackPageView fires.
      window.gtag('set', { send_page_view: false })
      window.gtag('js', new Date())
      window.gtag('config', ga, {
        send_page_view: false,
        anonymize_ip: true,
        ...(debug ? { debug_mode: true } : {}),
      })
    }

    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const s = document.createElement('script')
      s.async = true
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`
      document.head.appendChild(s)
    }

    trackPageView(window.location.pathname + window.location.search, document.documentElement.lang || 'en')
  }
}

export function revokeAnalytics() {
  lastTrackedPageView = ''
  hasDispatchedPageView = false
  if (pendingViewTimer) {
    clearTimeout(pendingViewTimer)
    pendingViewTimer = null
  }
  if (pendingTitleObserver) {
    pendingTitleObserver.disconnect()
    pendingTitleObserver = null
  }
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('consent', 'revoke')
  }
  const ga = getConfiguredGaId()
  if (ga && typeof window !== 'undefined') {
    window[`ga-disable-${ga}`] = true
  }
}
