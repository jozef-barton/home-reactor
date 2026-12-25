import assert from 'node:assert/strict'

// Test the production renderer with fictional configs. The host records factory
// calls; no community card code is installed or simulated beyond that boundary.
export async function corpus(page, go) {
  const open = async (dashboard, helpersAvailable = true) => {
    await go('/home')
    await page.locator('home-reactor-root main h1').waitFor()
    await page.evaluate(({config, helpersAvailable}) => {
      const host = document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
      const send = host.hass.connection.sendMessagePromise
      host.hass.connection.sendMessagePromise = msg => msg.type === 'lovelace/config' ? config : send(msg)
      window.created = []
      window.loadCardHelpers = !helpersAvailable ? async () => { throw Error('Unavailable') } : async () => ({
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
    }, {config:dashboard, helpersAvailable})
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
    {type:'thermostat',entity:'climate.main',features:[{type:'climate-hvac-modes'}]},
    {type:'custom:mushroom-light-card',entity:'light.kitchen',show_brightness_control:true},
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

  // An optional stylesheet resource can be absent; keep the card usable.
  const styled = {type:'entities',show_header_toggle:false,entities:['light.kitchen'],
    card_mod:{style:'ha-card { border-width: 3px; }'}}
  await open(fixture([styled]))
  await native.waitFor({timeout:6500})
  assert.deepEqual(await page.evaluate(()=>window.created), [styled])

  // Only the affected card waits. A row can request styling even when its
  // parent does not, and the factory must still receive the original config.
  const nested = {type:'entities',entities:[{entity:'light.kitchen',card_mod:styled.card_mod}]}
  await open(fixture([nested, cards[0]]))
  await native.first().waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created), [cards[0]])
  await page.evaluate(()=>customElements.define('card-mod',class extends HTMLElement {}))
  await native.nth(1).waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created), [cards[0],nested])

  await open(fixture([cards[0]]), false)
  await original.waitFor()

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
