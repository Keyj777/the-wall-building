import { normalizeI18nLang } from '../lib/locale.js'
import { localize } from '../lib/localize.js'

// Translatable strings use { _k, en } refs resolved via dynamic per-language modules in src/locales/.
// Plain values (slugs, phone, images, numbers) stay as-is.

export const brand = {
  name: 'The Wall Building',
  since: 2012,
}

export const nav = [
  { to: '/about', key: 'about' },
  { to: '/services', key: 'services' },
  { to: '/procurement', key: 'procurement' },
  { to: '/projects', key: 'projects' },
  { to: '/team', key: 'team' },
  { to: '/journal', key: 'journal' },
  { to: '/estimate', key: 'estimate' },
  { to: '/contacts', key: 'contacts' },
]

export const contact = {
  phone: '+971 58 534 6063',
  whatsappNumber: '971585320771',
  email: 'info@thewallbuilding.com',
  addressUrl: 'https://www.google.com/maps/search/?api=1&query=I-Rise+Tower,+Barsha+Heights,+Dubai,+UAE',
  address: { _k: "core.site.contact.address", en: "Office 3303, I-Rise Tower,\nBarsha Heights, Dubai, UAE" },
  hours: { _k: "core.site.contact.hours", en: "Mon–Fri, 10:00–20:00 · Sat, 10:00–18:00 · Sun — closed" },
  socials: [
    { label: 'Telegram', short: 'TG', href: 'https://t.me/The_Wall_Building' },
    { label: 'WhatsApp', short: 'WA', href: 'https://wa.me/971585320771' },
  ],
}

const WHATSAPP_DEFAULT_REF = {
  _k: 'extra.whatsapp.default',
  en: 'Hello! I would like to discuss a construction or interior fit-out project in Dubai with The Wall Building.',
}

export function getWhatsappUrl(lang = 'en', customText = '') {
  const code = normalizeI18nLang(lang)
  const text = customText || localize(WHATSAPP_DEFAULT_REF, code) || WHATSAPP_DEFAULT_REF.en
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const stats = [
  { value: 13, suffix: '', label: { _k: "core.site.stats[0].label", en: "years in business" } },
  { value: 700, suffix: '+', label: { _k: "core.site.stats[1].label", en: "projects delivered" } },
  { value: 480, suffix: 'k', label: { _k: "core.site.stats[2].label", en: "m² built" } },
  { value: 64, suffix: '', label: { _k: "core.site.stats[3].label", en: "people on the team" } },
]

export const clients = [
  'NOVATEK', 'ARRICANO', 'KOVALSKA', 'DIM GROUP', 'INTERGAL', 'SAGA', 'GREENOL', 'RIVERSIDE',
]

export const home = {
  hero: {
    kicker: { _k: "core.site.home.hero.kicker", en: "Full-cycle construction studio · Dubai" },
    title: { _k: "core.site.home.hero.title", en: ["Planning, management","and supervision of construction"] },
    text: { _k: "core.site.home.hero.text", en: "We build homes and commercial spaces turnkey — and check the quality ourselves, so you don’t have to." },
    image: '/img/hero-palm-villa-1920-v1.webp',
    alt: { _k: "core.site.home.hero.alt", en: "Palm Jumeirah luxury villa at twilight with infinity pool and Dubai Marina skyline" },
  },
  aboutTeaser: {
    kicker: { _k: "core.site.home.aboutTeaser.kicker", en: "About the studio" },
    title: { _k: "core.site.home.aboutTeaser.title", en: "We build so it still holds up ten years later" },
    text: { _k: "core.site.home.aboutTeaser.text", en: "The Wall Building brings together architects, MEP engineers and builders in Dubai and Europe to deliver turnkey villa construction, renovation and bespoke interiors under one contract." },
    image: '/img/int-1.jpg',
  },
}

export const cta = {
  kicker: { _k: "core.site.cta.kicker", en: "Got a project in mind?" },
  title: { _k: "core.site.cta.title", en: "Tell us what you’re planning" },
  text: { _k: "core.site.cta.text", en: "Leave a request — we’ll call back within a business day. No long forms, no pushy sales." },
}
