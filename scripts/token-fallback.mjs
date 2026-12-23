// Build-time fallback for the design system's tokens (DESIGN_SYSTEM.md 16.3): tokens.css pairs light and dark values
// with light-dark() and derives the accent family with color-mix(), which need a 2024+ browser. This resolves every
// token that uses them to a plain value per theme -- the same resolution tools/check_brand.py does -- and emits it
// inside @supports not (color: light-dark(...)), so only an older browser (an old Android WebView) uses it.
//
//   resolveTokens() -> { light: {name: value}, dark: {name: value} }   for every token whose value changes
//   fallbackCss()   -> the CSS block
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const DS = fileURLToPath(new URL('../design-system/', import.meta.url))
const NAMED = { white: [255, 255, 255, 1], black: [0, 0, 0, 1], transparent: [0, 0, 0, 0] }

const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '')
// Declarations from tokens.css, then the brand pack active.css imports (later wins, as in the browser). Only :root
// blocks hold tokens in these files.
export function loadDecls() {
  const decls = {}
  const read = (file) => {
    const css = strip(readFileSync(file, 'utf8'))
    for (const m of css.matchAll(/@import\s+["']([^"']+)["']/g)) read(resolve(dirname(file), m[1]))
    for (const block of css.matchAll(/:root\s*\{([^}]*)\}/g)) {
      for (const d of block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) decls[d[1]] = d[2].trim()
    }
  }
  read(join(DS, 'tokens.css'))
  read(join(DS, 'brand', 'active.css'))
  return decls
}

const splitArgs = (s) => {
  const out = []
  let depth = 0
  let cur = ''
  for (const ch of s) {
    if (ch === '(') depth++
    else if (ch === ')') depth--
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = '' } else cur += ch
  }
  out.push(cur.trim())
  return out
}
// The argument text of the call starting at s[i] (s[i] is the opening parenthesis); returns [args, end index].
const callArgs = (s, i) => {
  let depth = 0
  for (let j = i; j < s.length; j++) {
    if (s[j] === '(') depth++
    else if (s[j] === ')' && --depth === 0) return [s.slice(i + 1, j), j + 1]
  }
  throw new Error('unbalanced: ' + s)
}

const parseColor = (s) => {
  s = s.trim()
  if (NAMED[s]) return NAMED[s]
  if (s.startsWith('#')) {
    let h = s.slice(1)
    if (h.length === 3) h = [...h].map((c) => c + c).join('')
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1]
  }
  if (s.startsWith('rgb')) {
    const n = s.match(/[\d.]+/g).map(Number)
    return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1]
  }
  return null
}
const fmt = (c) => {
  const r = (v) => Math.round(v)
  const a = Math.round(c[3] * 1000) / 1000
  if (a === 1) return '#' + c.slice(0, 3).map((v) => r(v).toString(16).padStart(2, '0')).join('').toUpperCase()
  return `rgba(${r(c[0])}, ${r(c[1])}, ${r(c[2])}, ${a})`
}
// color-mix(in srgb, A p%, B q%) with premultiplied alpha, as the CSS spec and check_brand.py do.
const mix = (args, mode, decls, depth) => {
  const parts = args.slice(1).map((a) => {
    const m = a.match(/^([\s\S]*?)(?:\s+([\d.]+)%)?$/)
    return [parseColor(resolveValue(m[1], mode, decls, depth + 1)), m[2] ? Number(m[2]) / 100 : null]
  })
  let [[c1, p1], [c2, p2]] = parts
  if (!c1 || !c2) return null
  if (p1 === null && p2 === null) p1 = p2 = 0.5
  else if (p1 === null) p1 = 1 - p2
  else if (p2 === null) p2 = 1 - p1
  const alpha = c1[3] * p1 + c2[3] * p2
  if (alpha === 0) return [0, 0, 0, 0]
  return [0, 1, 2].map((i) => (c1[i] * c1[3] * p1 + c2[i] * c2[3] * p2) / alpha).concat(alpha)
}

// Resolves var(), light-dark() and color-mix() anywhere in a value; anything else is kept as written.
export function resolveValue(value, mode, decls, depth = 0) {
  if (depth > 40) throw new Error('var() loop near ' + value)
  let out = ''
  let i = 0
  while (i < value.length) {
    const m = /(var|light-dark|color-mix)\(/.exec(value.slice(i))
    if (!m) { out += value.slice(i); break }
    out += value.slice(i, i + m.index)
    const open = i + m.index + m[1].length
    const [inner, end] = callArgs(value, open)
    const args = splitArgs(inner)
    if (m[1] === 'var') {
      if (args[0] in decls) out += resolveValue(decls[args[0]], mode, decls, depth + 1)
      else if (args.length > 1) out += resolveValue(args.slice(1).join(','), mode, decls, depth + 1)
      else out += value.slice(i + m.index, end) // not defined: left for the browser
    } else if (m[1] === 'light-dark') {
      out += resolveValue(mode === 'light' ? args[0] : args[1], mode, decls, depth + 1)
    } else {
      const c = mix(args, mode, decls, depth)
      out += c ? fmt(c) : value.slice(i + m.index, end)
    }
    i = end
  }
  return out
}

const needs = /light-dark\(|color-mix\(/
export function resolveTokens() {
  const decls = loadDecls()
  // A token needs a fallback if its value, followed through var(), uses light-dark() or color-mix().
  const uses = (v, d = 0) => needs.test(v) || (d < 40 && [...v.matchAll(/var\((--[\w-]+)/g)].some((m) => m[1] in decls && uses(decls[m[1]], d + 1)))
  const out = { light: {}, dark: {} }
  for (const [name, v] of Object.entries(decls)) {
    if (!uses(v)) continue
    for (const mode of ['light', 'dark']) out[mode][name] = resolveValue(v, mode, decls)
  }
  return out
}

export function fallbackCss() {
  const t = resolveTokens()
  const block = (o) => Object.entries(o).map(([k, v]) => `  ${k}: ${v};`).join('\n')
  return `/* Generated by scripts/token-fallback.mjs from design-system/tokens.css and the active brand pack. */
@supports not (color: light-dark(#000, #fff)) {
:root, :root[data-theme="light"] {
${block(t.light)}
}
@media (prefers-color-scheme: dark) {
:root:not([data-theme="light"]) {
${block(t.dark)}
}
}
:root[data-theme="dark"] {
${block(t.dark)}
}
}
`
}

// Vite plugin: `import 'virtual:token-fallback.css'` (after tokens.css and brand/active.css).
export function tokenFallback() {
  const id = 'virtual:token-fallback.css'
  const resolved = '\0token-fallback.css'
  return {
    name: 'token-fallback',
    resolveId: (s) => (s === id ? resolved : null),
    load: (s) => (s === resolved ? fallbackCss() : null),
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) process.stdout.write(fallbackCss())
