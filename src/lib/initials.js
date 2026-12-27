/**
 * Extract crisp two-letter initials from a personal or client name.
 * Inserts a thin space between Arabic characters so detached initials do not
 * ligate awkwardly into pseudo-words.
 */
export function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) {
    return Array.from(parts[0]).slice(0, 2).join('').toUpperCase()
  }
  const first = Array.from(parts[0])[0] || ''
  const second = Array.from(parts[1])[0] || ''
  if (/[\u0600-\u06FF]/.test(first) || /[\u0600-\u06FF]/.test(second)) {
    return `${first}\u2009${second}`
  }
  return `${first}${second}`.toUpperCase()
}
