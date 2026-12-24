// npm installs dependencies per package, not per export. Stage a second, private
// archive from the same sources without changing the full package's manifest.
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const dir = mkdtempSync(join(tmpdir(), 'home-reactor-lite-'))
try {
  const manifest = {
    name: pkg.name, version: `${pkg.version}-lite.0`, private: true, type: 'module',
    exports: {
      '.': pkg.exports['.'],
      './lite': pkg.exports['./lite'],
      './cards': pkg.exports['./cards'],
      './design-system/starter.css': './design-system/starter.css',
      './design-system/tokens.css': './design-system/tokens.css'
    },
    peerDependencies: { react: '^19.0.0' }
  }
  writeFileSync(join(dir, 'package.json'), JSON.stringify(manifest, null, 2) + '\n')
  for (const file of ['LICENSE', 'src/index.ts', 'src/core', 'src/lite.ts', 'src/cards', 'skills/home-reactor',
    'design-system/starter.css', 'design-system/tokens.css']) {
    cpSync(file, join(dir, file), { recursive: true })
  }
  execFileSync(process.execPath, [process.env.npm_execpath, 'pack', '--ignore-scripts',
    '--pack-destination', process.argv[2] || process.cwd()], { cwd: dir, stdio: 'inherit' })
} finally {
  rmSync(dir, { recursive: true, force: true })
}
