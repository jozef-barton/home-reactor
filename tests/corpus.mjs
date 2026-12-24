import assert from 'node:assert/strict'

// Test the production renderer with fictional configs. The host records factory
// calls; no community card code is installed or simulated beyond that boundary.
export async function corpus(page, go) {
  const open = async dashboard => {
    await go('/home')
    await page.locator('home-reactor-root main h1').waitFor()
    await page.evaluate(config => {
      const host = document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
      const send = host.hass.connection.sendMessagePromise
      host.hass.connection.sendMessagePromise = msg => msg.type === 'lovelace/config' ? config : send(msg)
      window.created = []
      window.loadCardHelpers = async () => ({
        createCardElement(card) {
          window.created.push(card)
          if (card.type === 'custom:missing-card') return document.createElement('hui-error-card')
          const el = document.createElement('test-native-card')
          el.textContent = card.type
          return el
        }
      })
      history.pushState(null, '', '/downstairs')
      window.dispatchEvent(new Event('location-changed'))
    }, dashboard)
  }
  const original = page.getByText('Original page', {exact:true})
  const fixture = cards => ({views:[{type:'masonry', cards}]})
  await open({strategy:{type:'original-states'}})
  await original.waitFor()
  await open({views:[{type:'custom:layout-card', cards:[]}]})
  await original.waitFor()
  await open({views:[{type:'sections', sections:[{type:'grid',cards:[
    {type:'heading',heading:'Bench'}, {type:'tile', entity:'light.kitchen'}
  ]}]}, {path:'next', title:'Next',cards:[{type:'entity', entity:'sensor.kitchen'}]}]})
  await page.getByRole('heading',{name:'Bench'}).waitFor()
  await page.getByRole('button',{name:'Next',exact:true}).click()
  await page.getByText(/Kitchen temperature/).first().waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created), [])

  const cards = [
    {type:'history-graph',entities:['sensor.kitchen']}, {type:'energy-distribution'},
    {type:'map',entities:['device_tracker.example']}, {type:'calendar',entities:['calendar.home']},
    {type:'thermostat',entity:'climate.main'},
    {type:'custom:mushroom-light-card',entity:'light.kitchen'},
    {type:'custom:button-card',entity:'light.kitchen',tap_action:{action:'more-info'}},
    {type:'custom:mini-graph-card',entities:['sensor.kitchen']}
  ]
  await open(fixture(cards))
  const native = page.locator('test-native-card')
  await native.nth(cards.length-1).waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created), cards)
  await native.first().evaluate(el=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    if(el.hass!==host.hass)throw Error('Expected host hass identity')
    window.firstCard=el
    host.hass={...host.hass}
  })
  await page.waitForFunction(()=>window.firstCard.hass===document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main').hass)
  assert(await native.first().evaluate(el=>el===window.firstCard&&window.created.length===8))

  await open(fixture([{type:'conditional',conditions:[{condition:'state',entity:'switch.television',state:'on'}],
    card:{type:'custom:button-card'}}]))
  await page.locator('.importPage').waitFor()
  assert.equal(await native.count(),0)
  const update=state=>page.evaluate(state=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    const id='switch.television'
    host.hass={...host.hass,states:{...host.hass.states,[id]:{...host.hass.states[id],state}}}
  },state)
  await update('on')
  await native.waitFor()
  await update('off')
  await native.waitFor({state:'detached'})
  assert.equal(await page.evaluate(()=>window.created.length),1)

  await open(fixture([{type:'heading',heading:'Still visible'},{type:'custom:missing-card'}]))
  await page.getByRole('heading',{name:'Still visible'}).waitFor()
  const warning=page.getByRole('status').filter({hasText:'Card unavailable: custom:missing-card'})
  await warning.getByRole('button',{name:'Open original'}).click()
  await original.waitFor()
  assert.equal(new URL(page.url()).searchParams.get('home_reactor'),'off')
  console.log('Passed dashboard corpus: strategies, layouts, native handoff, identity, conditions and recovery')
}
