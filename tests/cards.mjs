// Opt-in integration test, separate from the synthetic corpus. The child owns
// the instance, test user, recorder and verified upstream files until stdin EOF.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createInterface } from 'node:readline'
import { chromium } from 'playwright'

const python = process.env.HA_PYTHON || 'python3'
const args = [python, 'tests/ha_cards.py', '--pipe']
if (process.platform === 'win32') args.unshift('wsl.exe', '--exec')
const child = spawn(args[0], args.slice(1))
const stopped = new Promise((resolve, reject) => child.on('error', reject).on('close', resolve))
const lines = createInterface({input:child.stdout})[Symbol.asyncIterator]()
let diagnostics = ''
child.stderr.on('data', chunk => { diagnostics = (diagnostics + chunk).slice(-4000) })
const next = async () => {
  const line = await lines.next()
  if (line.done) throw Error('Core stopped: ' + diagnostics.trim().split('\n').at(-1))
  return JSON.parse(line.value)
}

const tags = ['mushroom-light-card', 'bubble-card', 'button-card', 'mini-graph-card',
  'apexcharts-card', 'auto-entities', 'layout-card', 'hui-entities-card']
let browser
try {
  const {base, auth, core, frontend, files} = await next()
  assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/)
  browser = await chromium.launch()
  console.log(`Core ${core}, frontend ${frontend}, Chromium ${browser.version()}`)
  const context = await browser.newContext({
    viewport:{width:1440, height:960}, serviceWorkers:'block',
    storageState:{cookies:[], origins:[{origin:base, localStorage:[
      {name:'hassTokens', value:JSON.stringify(auth)}
    ]}]}
  })
  await context.route('**/*', r => r.request().url().startsWith(base + '/') ? r.continue() : r.abort())
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  const loaded = new Set(), errors = []
  page.on('response', r => {
    if (r.ok()) loaded.add(new URL(r.url()).pathname)
  })
  page.on('pageerror', e => errors.push(e.name))
  const root = page.locator('home-reactor-root')
  const native = root.locator('.importNative > *')
  const card = tag => root.locator('.importNative > ' + tag)
  const original = page.locator('ha-drawer partial-panel-resolver')
  const dashboard = base + '/sample-cards/'
  // Reproduce a cold load: other cards are already mounted before card-mod arrives.
  const delayed = Promise.withResolvers()
  await page.route('**/local/card-mod.js', async route => {
    await delayed.promise
    await route.continue()
  }, {times:1})
  await page.goto(dashboard + 'showcase')
  await root.getByRole('heading', {name:'React control'}).waitFor()
  try {
    await card('button-card').waitFor()
    assert.equal(await card('hui-entities-card').count(), 0)
  } finally {
    delayed.resolve()
  }
  // Core may prompt on the temporary loopback port.
  const prompt = page.getByRole('dialog', {name:'Confirm new HTTP server configuration'})
  if (await prompt.isVisible()) await page.getByRole('button', {name:'Confirm', exact:true}).click()
  for (const tag of tags) await card(tag).waitFor()
  assert.deepEqual(await native.evaluateAll(nodes => nodes.map(el => el.localName)), tags)
  assert.deepEqual(files.filter(path => !loaded.has(path)), [])
  await card('button-card').getByText('Custom button', {exact:true}).waitFor()
  console.log('All eight verified resources loaded; dashboard template resolved')

  const graphs = [card('mini-graph-card').locator('path.line'), card('apexcharts-card').locator('path.apexcharts-line')]
  const readingsByCard = ['.bubble-state', '#state', '.state__value', '#state',
    'hui-generic-entity-row', '.value', 'hui-generic-entity-row']
  const styled = card('hui-entities-card').locator('ha-card')
  async function readings(n) {
    await root.getByRole('button', {name:`React temperature ${n} °C`}).waitFor()
    await card('mushroom-light-card').getByText(n > 20 ? '63%' : 'Off', {exact:true}).waitFor()
    for (const [i, selector] of readingsByCard.entries()) {
      await card(tags[i+1]).locator(selector).filter({hasText:new RegExp(`\\b${n}\\b`)}).first().waitFor()
    }
    await card('auto-entities').getByText('Extra reading', {exact:true}).waitFor({state:n > 20 ? 'visible' : 'detached'})
    await card('layout-card').getByText(n > 20 ? 'On' : 'Off', {exact:true}).waitFor()
    await page.waitForFunction(el => getComputedStyle(el).borderTop === '7px solid rgb(12, 34, 56)', await styled.elementHandle())
    for (const graph of graphs) {
      await page.waitForFunction(el => el.getBBox().height > 1 && el.getBBox().width > 1, await graph.elementHandle())
    }
    assert.equal(await root.locator('hui-error-card').count(), 0)
    console.log(`React + native readings ${n}, filter membership, history traces and card-mod passed`)
  }
  await readings(20)

  // Observe only the eight mounted instances. Forward calls unchanged, including
  // write-only hass setters. No replacements for HA's helpers or the cards.
  await native.evaluateAll(nodes => {
    window.observations = nodes.map(el => {
      const record = {el, configs:0, updates:0}
      const configure = el.setConfig
      el.setConfig = function(...args) {
        record.configs++
        return configure.apply(this, args)
      }
      let proto = el
      while (proto && !Object.hasOwn(proto, 'hass')) proto = Object.getPrototypeOf(proto)
      const descriptor = Object.getOwnPropertyDescriptor(proto, 'hass')
      Object.defineProperty(el, 'hass', {...descriptor, set(value) {
        record.updates++
        record.hass = value
        return descriptor.set.call(this, value)
      }})
      return record
    })
  })
  async function resize(width) {
    await page.setViewportSize({width, height:960})
    await page.waitForFunction(() => window.observations.every(({el}) => {
      const host = el.parentElement
      if (!host || host.clientHeight < 24 || host.clientWidth < 100 || host.scrollWidth > host.clientWidth + 2) return false
      const bounds = el.getBoundingClientRect()
      return bounds.width > 0 && bounds.height > 0 && bounds.left >= 0 && bounds.right <= innerWidth + 1
    }))
    for (const graph of graphs) {
      await page.waitForFunction(el => {
        const svg = el.ownerSVGElement.getBoundingClientRect()
        const host = el.getRootNode().host.getBoundingClientRect()
        return svg.width > 100 && svg.width <= host.width + 2
      }, await graph.elementHandle())
    }
    const columns = await card('layout-card').locator('hui-entity-card').evaluateAll(nodes =>
      nodes.map(el => el.getBoundingClientRect()).map(({left,right,top}) => ({left,right,top})))
    assert.equal(columns.length, 2)
    assert(columns[0].right <= columns[1].left && columns[0].top === columns[1].top)
    console.log(`Native sizing and two-column grid passed at ${width}px`)
  }
  await resize(1440)
  for (const [width, n] of [[390,27], [820,18]]) {
    await resize(width)
    child.stdin.write(`${n}\n`)
    assert.equal((await next()).value, n)
    await readings(n)
    await page.waitForFunction(n => {
      const host = document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
      return window.observations.every(record => record.hass === host.hass &&
        record.hass.states['sensor.bench_temperature'].state === String(n))
    }, n)
    assert(await native.evaluateAll(nodes => nodes.length === 8 && nodes.every((el,i) => {
      const record = window.observations[i]
      return record.el === el && !record.configs && record.updates > 0
    })))
  }
  assert.deepEqual(errors, [])
  console.log('Same elements and host hass; no repeat setConfig')
  await card('button-card').getByText('Custom button', {exact:true}).click()
  await page.getByRole('dialog', {name:'Bench temperature'}).waitFor()
  await page.keyboard.press('Escape')
  await root.locator('.importTabs').getByText('Missing').click()
  await root.getByRole('status').filter({hasText:'Card unavailable: custom:unregistered-test-card'})
    .getByRole('button', {name:'Open original'}).click()
  assert.equal(new URL(page.url()).searchParams.get('home_reactor'), 'off')
  await original.getByRole('tab', {name:'Missing', selected:true}).waitFor()
  await original.getByRole('heading', {name:'React control'}).waitFor()
  await page.goto(dashboard + 'grid')
  await original.getByRole('heading', {name:'Original grid'}).waitFor()
  await root.locator('.integrated').waitFor({state:'attached'})
  await page.goto(dashboard + 'bindings')
  await root.locator('[data-react-card="sensor"] polyline').waitFor()
  assert.equal(await root.locator('[data-react-card]').count(),5)
  assert.equal(await native.count(),0)
  assert.equal(await root.locator('meter').getAttribute('value'),'18')
  await root.getByRole('button',{name:'Bench info'}).click()
  await page.getByRole('dialog',{name:'Bench temperature'}).waitFor()
  console.log('Five React bindings and more-info passed in Core')
  await page.keyboard.press('Escape')
  await page.evaluate(()=>{
    customElements.define('example-row',class extends HTMLElement{
      setConfig(c){this.config=c}
      set hass(h){this.textContent=h.states[this.config.entity].state}
    })
    window.addEventListener('ll-custom',e=>window.lastAction=e.detail)
  })
  const tab=name=>root.locator('.importTabs').getByText(name,{exact:true})
  await tab('Advanced').click()
  await root.locator('example-row').getByText('off',{exact:true}).waitFor()
  await root.locator('hui-image').waitFor({state:'attached'})
  assert.equal(await root.locator('[data-react-card]').count(),7)
  assert.equal(await native.count(),0)
  assert.deepEqual(await root.locator('hui-image').evaluate(el=>[el.cameraImage,el.cameraView]),['camera.bench','live'])
  await root.locator('[data-react-card=button] button').click()
  assert.deepEqual(await page.evaluate(()=>window.lastAction),{action:'fire-dom-event'})
  child.stdin.write('27\n')
  assert.equal((await next()).value,27)
  await root.locator('example-row').getByText('on',{exact:true}).waitFor()
  await root.locator('[data-react-card=markdown]').getByText('on',{exact:true}).waitFor()
  await root.getByText('63%',{exact:true}).waitFor()
  assert.equal(await root.getByRole('slider').inputValue(),'63')
  assert.equal(await root.locator('[data-react-card=entity]').evaluate(el=>getComputedStyle(el).color),'rgb(255, 0, 0)')
  console.log('Seven advanced card shells: five independent, HA row helper and offline camera player passed')
  await tab('Cost').click()
  await card('hui-history-graph-card').waitFor()
  await root.getByRole('button',{name:'Page settings'}).click()
  await root.getByRole('button',{name:'Check current view'}).click()
  await root.getByRole('button',{name:/React cards: 0 · Native cards: 1 · Hosted parts: 0 · Original view: detached · History handles: 1\/1/}).waitFor()
  await root.getByRole('button',{name:'Close',exact:true}).click()
  await tab('Full layout').click()
  await original.getByRole('heading', {name:'Original grid'}).waitFor()
  await original.getByRole('tab',{name:'Cost'}).click()
  await card('hui-history-graph-card').waitFor()
  await original.locator('hui-view').waitFor({state:'detached'})
  await root.getByRole('button',{name:'Open original',exact:true}).first().click()
  await original.locator('hui-history-graph-card').waitFor()
  assert.equal(await page.locator('hui-history-graph-card').count(),1)
  console.log('Same-session fallback, re-entry and original restoration passed')
  // Fresh documents isolate the original, hosted and reinterpreted paths.
  for (const view of ['cost','bindings']) for (const bypass of [true,false]) {
    const probe=await context.newPage()
    probe.setDefaultTimeout(12000)
    const counts=new Map()
    probe.on('websocket',socket=>socket.on('framesent',({payload})=>{
      const {type}=JSON.parse(payload)
      if(type?.startsWith('history/'))counts.set(type,(counts.get(type)||0)+1)
    }))
    await probe.goto(dashboard+view+(bypass?'?home_reactor=off':''))
    const graphs=probe.locator(view==='cost'?'hui-history-graph-card':'hui-sensor-card')
    if(bypass||view==='cost')await graphs.first().waitFor({state:'attached'})
    if(!bypass&&view==='bindings')await probe.locator('[data-react-card="sensor"] polyline').waitFor()
    // Observe startup traffic, including requests from the hidden original.
    await probe.waitForTimeout(2500)
    console.log(view,bypass?'Bypass':'Hybrid','HA graph elements',await graphs.count(),'history messages',Object.fromEntries(counts))
    const expected=bypass||view==='cost'?1:0
    assert.equal(await graphs.count(),expected)
    assert.equal(await probe.locator('partial-panel-resolver hui-view').count(),Number(bypass))
    assert.equal(counts.get('history/stream')||0,expected)
    assert.equal(counts.get('history/history_during_period')||0,1-expected)
    await probe.close()
  }
  await page.goto(dashboard + 'showcase?home_reactor=off')
  await original.locator('mushroom-light-card').first().waitFor()
  assert.equal(await root.count(), 0)
  assert.deepEqual(errors, [])
  console.log('More-info, missing resource recovery, native custom view and startup bypass passed')
} finally {
  child.stdin.end()
  await browser?.close()
  await stopped
}
