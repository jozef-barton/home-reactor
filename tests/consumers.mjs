import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const temp = mkdtempSync(join(tmpdir(), 'reactor-consumers-'))
const run = (cwd, ...args) => execFileSync(process.execPath, args, { cwd, encoding: 'utf8' })
const npm = (cwd, ...args) => run(cwd, process.env.npm_execpath, '--silent', ...args)
const installed = dir => Object.keys(JSON.parse(readFileSync(join(dir, 'node_modules/.package-lock.json'))).packages)
const browser = await chromium.launch()
try {
  npm('.', 'pack', '--ignore-scripts', '--pack-destination', temp)
  run('.', 'scripts/pack-lite.mjs', temp)
  const counts = {}
  for (const tier of ['base', 'lite', 'full']) {
    const dir = join(temp, tier)
    mkdirSync(dir)
    const dependencies = {
      vite: pkg.devDependencies.vite, react: pkg.dependencies.react, 'react-dom': pkg.dependencies['react-dom']
    }
    if (tier !== 'base') {
      dependencies['home-reactor'] = `file:../home-reactor-${pkg.version}${tier === 'lite' ? '-lite.0' : ''}.tgz`
    }
    writeFileSync(join(dir, 'package.json'), JSON.stringify({ private: true, type: 'module', dependencies }))
    npm(dir, 'install', '--no-audit', '--no-fund', '--prefer-offline')
    const modules = installed(dir)
    counts[tier] = modules.length
    for (const prefix of ['@chakra-ui/', '@emotion/', 'lucide-react', '@fontsource/']) {
      assert.equal(modules.some(m => m.includes('node_modules/' + prefix)), tier === 'full', prefix)
    }
    if (tier === 'base') continue
    const installedRoot = join(dir, 'node_modules/home-reactor')
    const skill = join(installedRoot, 'skills/home-reactor')
    for (const file of ['SKILL.md', 'assets/lite.jsx', 'assets/full.jsx', 'assets/vanilla.html']) {
      assert.deepEqual(readFileSync(join(skill, file)), readFileSync(join('skills/home-reactor', file)))
    }
    if (tier === 'full') {
      const small = join(temp, 'vanilla')
      mkdirSync(small)
      copyFileSync(join(skill, 'assets/vanilla.html'), join(small, 'index.html'))
      for (const file of ['starter.css', 'tokens.css']) {
        copyFileSync(join(installedRoot, 'design-system', file), join(small, file))
      }
      copyFileSync(join(installedRoot, 'src/vanilla.js'), join(small, 'vanilla.js'))
      copyFileSync(join(installedRoot, 'src/vanilla-cards.js'), join(small, 'vanilla-cards.js'))
      const offline = await browser.newPage({ offline: true, viewport: {width: 390, height: 844} })
      offline.setDefaultTimeout(6000)
      await offline.goto(pathToFileURL(join(small, 'index.html')).href)
      await offline.getByLabel('Theme').selectOption('dark')
      assert.equal(await offline.locator('.hr-grid').evaluate(el => getComputedStyle(el).display), 'grid')
      const state = offline.locator('hr-state').last()
      assert.equal(await state.textContent(), 'Unavailable')
      await offline.addScriptTag({url:pathToFileURL(join(small,'vanilla-cards.js')).href})
      assert(await offline.evaluate(()=>{
        const root=document.createElement('div')
        document.body.append(root)
        return window.HomeReactorCards.renderCard(root,{type:'gauge',entity:'sensor.test'},
          {states:{'sensor.test':{state:'31'}}}) && root.querySelector('meter').value===31
      }))
      await state.evaluate(el => { el.hass = { states: { 'sensor.workshop': {state:'21'} } } })
      assert.equal(await state.textContent(), '21')
      await state.evaluate(el => { el.hass = { connected: false } })
      assert.equal(await state.textContent(), 'Unavailable')
      await offline.close()
      console.log('Vanilla skill template passed offline with host updates and disconnect')
    }
    writeFileSync(join(dir, 'index.html'), '<div id="app"></div><script type="module" src="/main.jsx"></script>')
    copyFileSync(join(skill, `assets/${tier}.jsx`), join(dir, 'App.jsx'))
    writeFileSync(join(dir, 'main.jsx'), `
      import React from 'react'
      import { createRoot } from 'react-dom/client'
      import App from './App.jsx'
      createRoot(document.querySelector('#app')).render(<App />)`)
    run(dir, 'node_modules/vite/bin/vite.js', 'build', '--logLevel', 'error')
    const page = await browser.newPage()
    page.setDefaultTimeout(6000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    await page.route('http://localhost/**', route => {
      const path = new URL(route.request().url()).pathname
      if (!/^\/assets\/[\w.-]+\.(js|css)$/.test(path) && path !== '/') return route.abort()
      return route.fulfill({ path: join(dir, 'dist', path === '/' ? 'index.html' : path) })
    })
    await page.goto('http://localhost/')
    await page.getByRole('heading', { name: 'Lights' }).waitFor()
    if (tier === 'lite') {
      assert.equal(await page.locator('.hr-grid').evaluate(el => getComputedStyle(el).display), 'grid')
      await page.getByRole('checkbox', { name: 'Desk lamp' }).press('Space')
      await page.getByText('1 light', { exact: true }).waitFor()
    } else {
      await page.getByRole('button',{name:'Desk lamp · off'}).click()
      await page.getByRole('button',{name:'Desk lamp · on'}).waitFor()
      await page.getByText('1 light',{exact:true}).waitFor()
    }
    assert.deepEqual(errors, [])
    await page.close()
    console.log(`${tier} skill template built and rendered from installed package`)
  }
  console.log('Installed packages including Vite/React:', counts)
  assert.equal(counts.lite, counts.base + 1)
  assert(counts.full > counts.lite)
} finally {
  await browser.close()
  rmSync(temp, { recursive: true, force: true, maxRetries: 3 })
}
