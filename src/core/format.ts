// Formatters (DESIGN_SYSTEM.md 7.14). Numbers mean seconds since 1970; strings are anything Date parses.

export const DOT = ' · '
export const join = (...parts:(string|undefined)[]) => parts.filter(Boolean).join(DOT)
export const matches = (query:string,...values:string[]) => values.join(' ').toLowerCase().includes(query.trim().toLowerCase())
export const DASH = '—' // an empty value
export const plural = (n: number, w: string, many?: string) =>
  n.toLocaleString('en-US') + ' ' + (n === 1 ? w : many || (/[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : /(s|x|ch|sh)$/.test(w) ? w + 'es' : w + 's'))
export const words = (s: unknown) => String(s || '').replace(/_/g, ' ')
export const labelWords = (s:string) => words(s).replace(/[- ]+/g,' ').replace(/^./,letter=>letter.toUpperCase())
export const toDate = (t: unknown) => {
  if (t == null || t === '') return null
  const d = typeof t === 'number' ? new Date(t * 1000) : new Date(String(t))
  return isNaN(d.getTime()) ? null : d
}
// "Oct 17, 2026" and "Oct 17, 2026, 3:42 PM".
export const date = (t: unknown) => { const d = toDate(t); return d ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '' }
export const dateTime = (t: unknown) => {
  const d = toDate(t)
  return d ? d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''
}
// "5m ago", "3h ago", "yesterday", "3d ago"; older: the date. Future times: "in 5m", "in 3h", then the date.
export const ago = (t: unknown, now = Date.now()) => {
  const d = toDate(t)
  if (!d) return ''
  const s = Math.round((now - d.getTime()) / 1000)
  const a = Math.abs(s)
  const say = (x: string) => (s < 0 ? 'in ' + x : x + ' ago')
  if (a < 60) return s < 0 ? 'in a moment' : 'just now'
  if (a < 3600) return say(Math.floor(a / 60) + 'm')
  if (a < 86400) return say(Math.floor(a / 3600) + 'h')
  if (s > 0 && a < 172800) return 'yesterday'
  if (s > 0 && a < 7 * 86400) return Math.floor(a / 86400) + 'd ago'
  return date(d.getTime() / 1000)
}
export const sameJSON = (a: unknown, b: unknown) => JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b)
