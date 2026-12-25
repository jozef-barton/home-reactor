import assert from 'node:assert/strict'

// One common configuration per family. These are examples, not frequency data.
const lamp = 'light.kitchen', temperature = 'sensor.kitchen'
const photo = '/local/workshop.png'
export const common = [
  {type:'heading', heading:'Workshop'},
  {type:'tile', entity:lamp},
  {type:'entity', entity:temperature},
  {type:'entities', show_header_toggle:false, entities:[lamp,temperature]},
  {type:'button', entity:lamp, name:'Bench button', tap_action:{action:'toggle'},
    hold_action:{action:'more-info'}, double_tap_action:{action:'perform-action',
      perform_action:'light.turn_on', data:{brightness_pct:45}, target:{entity_id:lamp}}},
  {type:'glance', entities:[{entity:lamp,tap_action:{action:'toggle'}},temperature]},
  {type:'gauge', entity:temperature, min:0, max:100, severity:{green:0,yellow:65,red:85}},
  {type:'sensor', entity:temperature, graph:'line', hours_to_show:12},
  {type:'light', entity:lamp},
  {type:'media-control', entity:'media_player.studio'},
  {type:'weather-forecast', entity:'weather.home', forecast_type:'daily'},
  {type:'thermostat', entity:'climate.main'},
  {type:'picture', image:photo, tap_action:{action:'more-info',entity:lamp}},
  {type:'picture-entity', image:photo, entity:lamp},
  {type:'picture-glance', image:photo, title:'Bench', entities:[lamp,temperature]},
  {type:'markdown', content:'## Tools\n**Bench** is ready.'},
  {type:'todo-list', entity:'todo.shopping'},
  {type:'shopping-list'}
]
export const complex = [
  {type:'tile', entity:lamp, features:[{type:'light-brightness'}]},
  {type:'entities', entities:[{type:'custom:example-row',entity:lamp}]},
  {type:'button', entity:lamp, tap_action:{action:'fire-dom-event'}},
  {type:'picture-entity', entity:'camera.bench', camera_view:'live'},
  {type:'markdown', content:'{{ states("light.kitchen") }}'},
  {type:'entity', entity:lamp, card_mod:{style:'ha-card {color:red}'}},
  {type:'custom:mushroom-light-card', entity:lamp}
]

export function installFixtures(cards) {
  const host = document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
  const {hass} = host
  const states = {...hass.states}
  states['camera.bench']={entity_id:'camera.bench',state:'idle',attributes:{friendly_name:'Bench camera'}}
  for (const [id, attributes] of Object.entries({
    'light.kitchen':{brightness:128,supported_color_modes:['brightness']},
    'climate.main':{current_temperature:19,temperature:21,target_temp_step:0.5,min_temp:15,max_temp:28,hvac_modes:['heat','off']},
    'weather.home':{temperature_unit:'°F',supported_features:1},
    'media_player.studio':{media_title:'Field recording',supported_features:16821,volume_level:0.4}
  })) states[id] = {...states[id], attributes:{...states[id].attributes, ...attributes}}
  states['media_player.studio'].state = 'playing'
  states['todo.shopping_list'] = {...states['todo.shopping'],entity_id:'todo.shopping_list'}
  hass.entities['todo.shopping_list']={platform:'shopping_list'}
  const send = hass.connection.sendMessagePromise
  const subscribe = hass.connection.subscribeMessage
  hass.connection.subscribeMessage=async (cb,msg)=>{
    if(msg.type!=='weather/subscribe_forecast')return subscribe(cb,msg)
    cb({forecast:[{datetime:'2026-12-24T12:00:00Z',condition:'sunny',temperature:64}]})
    return ()=>{window.forecastClosed=true}
  }
  hass.connection.sendMessagePromise = msg => msg.type === 'lovelace/config' ?
    {views:[{title:'Common', cards}]} : send(msg)
  host.hass = {...hass, states}
}

export async function measure(page, go) {
  await go('/profile?opt-in')
  await page.evaluate(installFixtures, [...common,...complex])
  await page.getByRole('button',{name:'Renderer',exact:true}).click()
  await page.getByRole('button',{name:'Check Downstairs'}).click()
  const counts = await Promise.all(['React','Native'].map(async label =>
    Number((await page.getByText(new RegExp(`^${label}: `)).innerText()).match(/\d+/)[0])))
  console.log('Common + advanced fixture inventory:', counts, 'React / HA')
  assert.equal(counts[0]+counts[1], common.length+complex.length)
  return counts
}

export async function commonCards(page, go, engine) {
  await page.evaluate(()=>localStorage.clear())
  assert.deepEqual(await measure(page,go),[25,0])
  await go('/home')
  await page.evaluate(installFixtures,[...common,...complex])
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    window.services=[]
    host.hass.callService=async(...args)=>{window.services.push(args)}
    window.originalCards=[]
    window.events=[]
    window.addEventListener('ll-custom',e=>window.events.push(e.detail))
    customElements.define('hui-image',class extends HTMLElement {})
    customElements.define('example-row',class extends HTMLElement {
      set hass(host){this.textContent=host.states[this.config.entity].state}
    })
    window.loadCardHelpers=async()=>({createRowElement(config){
      return Object.assign(document.createElement(config.type.slice(7)),{config})
    },createCardElement(config){
      window.originalCards.push(config)
      const el=document.createElement('test-native-card')
      el.textContent=config.type
      return el
    }})
    customElements.define('card-mod',class extends HTMLElement {})
    history.pushState(null,'','/downstairs')
    dispatchEvent(new Event('location-changed'))
  })
  const root=page.locator('home-reactor-root')
  const card=type=>root.locator(`[data-react-card="${type}"]`)
  await card('todo-list').getByRole('checkbox',{name:'Rolled oats'}).waitFor()
  await card('shopping-list').getByRole('checkbox',{name:'Rolled oats'}).waitFor()
  await card('weather-forecast').getByText('sunny').waitFor()
  await card('sensor').locator('polyline').waitFor()
  await root.locator('example-row').waitFor()
  assert.deepEqual(await root.locator('[data-react-card]').evaluateAll(nodes=>nodes.map(n=>n.dataset.reactCard)),[...common,...complex].map(c=>c.type))
  assert.deepEqual(await page.evaluate(()=>window.originalCards),[])
  assert.equal(await root.locator('example-row').textContent(),'on')
  assert.equal(await card('markdown').last().innerText(),'on')
  assert.equal(await card('entity').last().evaluate(el=>getComputedStyle(el).color),'rgb(255, 0, 0)')
  assert.deepEqual(await root.locator('hui-image').evaluate(el=>[el.cameraImage,el.cameraView,el.hass.states[el.entity].state]),['camera.bench','live','idle'])
  await card('custom:mushroom-light-card').getByText('50%').waitFor()
  assert.equal(await card('gauge').locator('meter').getAttribute('data-tone'),'yellow')
  assert.equal(await card('markdown').locator('strong').innerText(),'Bench')
  assert.equal(await root.locator('img').evaluateAll(xs=>xs.filter(x=>x.naturalWidth>0).length),3)
  assert.deepEqual(await page.evaluate(()=>window.services),[])
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:960})
    assert.deepEqual(await root.locator('.interpreted').evaluateAll(nodes=>nodes
      .filter(n=>n.scrollWidth>n.clientWidth+2).map(n=>n.dataset.reactCard)),[])
  }
  const button=card('button').getByRole('button',{name:'Bench button'})
  await button.click()
  await page.waitForFunction(()=>window.services.length===1)
  await button.dblclick()
  await page.waitForFunction(()=>window.services.length===2)
  await button.hover()
  await page.mouse.down()
  await page.waitForFunction(()=>window.calls.includes('light.kitchen'))
  await page.mouse.up()
  await card('light').getByText('50%',{exact:true}).last().click()
  await card('media-control').getByText('Pause').click()
  await card('thermostat').getByText('+0.5°').click()
  await card('glance').getByText('Kitchen lights').click()
  await card('picture').getByRole('button').click()
  await card('todo-list').getByRole('checkbox').click()
  const commands=await page.evaluate(()=>window.services)
  assert.deepEqual(commands.map(([domain,service])=>domain+'.'+service),[
    'light.toggle','light.turn_on','light.turn_on','media_player.media_pause','climate.set_temperature','light.toggle','todo.update_item'])
  assert.deepEqual(commands[1].slice(2),[{brightness_pct:45},{entity_id:lamp}])
  assert.deepEqual(commands[4][2],{temperature:21.5})
  assert.equal(await page.evaluate(()=>window.calls.filter(x=>x==='light.kitchen').length),2)
  await card('button').last().getByRole('button').click()
  assert.deepEqual(await page.evaluate(()=>window.events),[complex[2].tap_action])
  await card('custom:mushroom-light-card').getByRole('button').click()
  await card('tile').getByRole('slider').press('ArrowRight')
  await card('tile').getByRole('slider').press('Home')
  assert.deepEqual(await page.evaluate(()=>window.services.slice(-3).map(x=>[x[1],x[2]?.brightness_pct??null,x[3].entity_id])),
    [['toggle',null,lamp],['turn_on',51,lamp],['turn_off',null,lamp]])
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    host.hass={...host.hass,states:{...host.hass.states,'sensor.kitchen':{...host.hass.states['sensor.kitchen'],state:'92'},
      'light.kitchen':{...host.hass.states['light.kitchen'],state:'off'}}}
  })
  await card('gauge').locator('meter[data-tone=red]').waitFor()
  assert.equal(await card('markdown').last().innerText(),'off')
  assert.equal(await root.locator('example-row').textContent(),'off')
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    host.hass={...host.hass,connected:false}
  })
  await root.getByText(/Disconnected\./).waitFor()
  assert(await card('light').getByRole('switch').isDisabled())
  await button.press('Shift+Enter')
  await card('button').getByRole('alert').waitFor()
  assert.equal(await page.evaluate(()=>window.services.length),commands.length+3)
  await page.waitForFunction(()=>window.forecastClosed)
  await root.getByRole('button',{name:'Open original',exact:true}).click()

  await go('/examples/vanilla.html')
  await page.addScriptTag({url:'/src/vanilla-cards.js'})
  const actual=await page.evaluate(({common,complex})=>{
    const states={}
    for(const id of ['light.kitchen','sensor.kitchen','todo.shopping','todo.shopping_list','weather.home','climate.main','media_player.studio']){
      states[id]={state:'20',attributes:{friendly_name:'<i>Test</i>',supported_features:5}}
    }
    states['camera.bench']={state:'idle'}
    states['light.kitchen'].attributes.supported_color_modes=['brightness']
    window.commands=[]
    const input={states,shoppingList:'todo.shopping_list',tasks:[{uid:'id',summary:'Apples',status:'needs_action'}],
      forecast:[{condition:'windy',datetime:'Friday',temperature:60}],history:[1,5,3],dispatch:c=>window.commands.push(c)}
    return [...common,...complex].map(config=>{
      const root=document.createElement('div')
      document.body.append(root)
      return window.HomeReactorCards.renderCard(root,config,input)
    })
  },{common,complex})
  assert.deepEqual(actual,[...common.map(()=>true),true,false,true,false,true,true,true])
  assert.equal(await page.locator('[data-card] i').count(),0)
  await page.locator('[data-card=button] button').first().press('Shift+Enter')
  assert.deepEqual(await page.evaluate(()=>window.commands[0].data),{brightness_pct:45})
  await page.locator('[data-card=todo-list] [role=checkbox]').click()
  assert.equal(await page.evaluate(()=>window.commands[1].service),'update_item')
  const slots=await page.evaluate(([entities,camera])=>{
    const states={'camera.bench':{state:'idle'},'light.kitchen':{state:'on'}}
    const root=document.createElement('div')
    const bindings={states,customRow:spec=>Object.assign(document.createElement('span'),{textContent:spec.entity}),
      camera:id=>Object.assign(document.createElement('span'),{textContent:id})}
    return [entities,camera].map(config=>window.HomeReactorCards.renderCard(root,config,bindings)&&root.querySelector('span').textContent)
  },[complex[1],complex[3]])
  assert.deepEqual(slots,[lamp,'camera.bench'])
  console.log(engine,'25 React cards (2 hosted parts), 23 standalone vanilla; gestures and state passed')
}
