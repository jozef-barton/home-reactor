// The layer's boundary (ui-layer-standalone-plan.md, section 2): nothing under home-reactor/ may import from outside it
// except its declared packages, and nothing in it may know about any app built on it (the Bots panel is one). Run
// by `npm run check` here and by the Bots panel's build. Exit code 1 on any breach.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
// Packages the layer may import (the core: React only; the kit adds Chakra, Emotion and the icons), and Node's own
// modules in build scripts.
const ALLOWED = [/^react(\/|$)/, /^react-dom(\/|$)/, /^@chakra-ui\/react$/, /^@emotion\/react$/, /^lucide-react$/, /^node:/, /^vite$/]
// Only the kit may import the kit's packages.
const KIT_ONLY = [/^@chakra-ui\//, /^@emotion\//, /^lucide-react$/]
// Words of the app built on it. (A "phone" as a screen size is fine.)
const APP_WORDS = /bridge|chatbot|bots[- ]panel|\bpip\b|phone_chatbots|seal(ed)?Call|notes_/i

const files = []
const walk = (d) => {
  for (const n of readdirSync(d)) {
    if (n === 'node_modules') continue
    const p = join(d, n)
    statSync(p).isDirectory() ? walk(p) : files.push(p)
  }
}
walk(join(ROOT, 'src'))
walk(join(ROOT, 'scripts'))
let bad = 0
const fail = (f, m) => { console.error(`check-boundary: ${relative(ROOT, f).split(sep).join('/')}: ${m}`); bad++ }
for (const f of files) {
  if (!/\.(ts|tsx|mjs|js|css)$/.test(f)) continue
  const src = readFileSync(f, 'utf8')
  const self = f === fileURLToPath(import.meta.url)
  if (!self) {
    const m = APP_WORDS.exec(src)
    if (m) fail(f, `names an app built on the layer ("${m[0]}")`)
  }
  for (const [, spec] of src.matchAll(/(?:^|[\s;])(?:import|export)\s[^'"]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|^\s*import\s+['"]([^'"]+)['"]/gm)) {
    if (!spec) continue
    if (spec.startsWith('.')) {
      const to = resolve(dirname(f), spec)
      if (!to.startsWith(ROOT + sep)) fail(f, `imports from outside the layer: ${spec}`)
    } else if (!ALLOWED.some((r) => r.test(spec))) {
      fail(f, `imports an undeclared package: ${spec}`)
    } else if (KIT_ONLY.some((r) => r.test(spec)) && !f.includes(`${sep}kit${sep}`)) {
      fail(f, `the core imports a kit-only package: ${spec}`)
    }
  }
}
if (bad) { console.error(`check-boundary: ${bad} problem(s)`); process.exit(1) }
console.log(`check-boundary: ${files.length} files, ok`)
