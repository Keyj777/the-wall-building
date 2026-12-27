// Recursively resolves localized nodes across uk / en / ru / ar for the active language.
// A "locale leaf" is an object keyed by supported locale codes; everything else
// (plain strings, numbers, slugs, image paths) passes through untouched.
const LOCALE_KEYS = ['uk', 'en', 'ru', 'ar']

export function localize(node, lang) {
  if (node == null) return node
  if (Array.isArray(node)) return node.map((n) => localize(n, lang))
  if (typeof node === 'object') {
    const keys = Object.keys(node)
    if (keys.length > 0 && keys.length <= 4 && 'uk' in node && keys.every((k) => LOCALE_KEYS.includes(k))) {
      return node[lang] ?? node.en ?? node.uk
    }
    const out = {}
    for (const k of keys) out[k] = localize(node[k], lang)
    return out
  }
  return node
}
