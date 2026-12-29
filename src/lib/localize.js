import { lookupLocaleValue } from './localeStore'

const LOCALE_KEYS = ['uk', 'en', 'ru', 'ar', 'de', 'fr', 'nl', 'zh', 'tr']

/**
 * Recursively resolves a localized node for language `lang`:
 * - Reference nodes `{ _k, en }` resolve via dynamic per-language dictionaries loaded in `localeStore`.
 * - Inline locale objects `{ uk, en, ru, ar, ... }` resolve directly with English fallback.
 */
export function localize(node, lang) {
  if (node == null) return node
  if (Array.isArray(node)) return node.map((n) => localize(n, lang))
  if (typeof node === 'object') {
    if (typeof node._k === 'string') {
      if (lang === 'en') return node.en ?? ''
      const resolved = lookupLocaleValue(lang, node._k)
      if (resolved !== undefined && resolved !== '') return resolved
      return node[lang] ?? node.en ?? ''
    }
    const keys = Object.keys(node)
    if (
      keys.length > 0 &&
      keys.length <= LOCALE_KEYS.length &&
      ('en' in node || 'uk' in node) &&
      keys.every((k) => LOCALE_KEYS.includes(k))
    ) {
      return node[lang] ?? node.en ?? node.uk
    }
    const out = {}
    for (const k of keys) out[k] = localize(node[k], lang)
    return out
  }
  return node
}
