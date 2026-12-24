import assert from 'node:assert/strict'

// Controlled host failures in the production renderer. Never use a live home.
export async function lifecycle(page,go) {
  const root=page.locator('home-reactor-root')
  const native=root.locator('test-hosted')
  const original=page.getByText('Original page',{exact:true})
  const heading={type:'heading',heading:'Sibling'}
  const setup=async (cards,options={})=>{
    await go('/home')
    await page.evaluate(({cards,options})=>{
      const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
      const conn=host.hass.connection,send=conn.sendMessagePromise
      window.host=host
      window.dashboard={views:[{title:'First',cards},{title:'Second',cards:[{type:'heading',heading:'Second tab'}]}]}
      window.loads=0
      window.created=[]
      window.nodes=[]
      conn.sendMessagePromise=async msg=>{
        if(msg.type!=='lovelace/config')return send(msg)
        window.loads++
        return structuredClone(window.dashboard)
      }
      conn.subscribeEvents=async (cb,type)=>{
        if(type==='lovelace_updated')window.notify=()=>cb({data:{url_path:'downstairs'}})
        return ()=>{}
      }
      const api={
        createCardElement(config) {
          window.created.push(config.type)
          if(config.type==='custom:lazy'&&!window.registered){
            const error=document.createElement('hui-error-card')
            error.style.display='none'
            window.lazy=error
            return error
          }
          const el=document.createElement('test-hosted')
          el.textContent=config.type
          window.nodes.push(el)
          Object.defineProperty(el,'hass',{set(value){
            if(config.type==='custom:throw'||(window.broken&&config.type==='custom:later')||
              (window.upgrading&&config.type==='custom:upgrade'))throw Error('Setter failed')
            el.current=value
            el.count=(el.count||0)+1
          }})
          return el
        }
      }
      if(options.subscribe)api.subscribeVisibility=(_h,conditions,cb)=>{
        window.rule=conditions
        window.allow=cb
        return {update(){window.updated=true},unsubscribe(){window.unsubscribed=true}}
      }
      if(options.delay)delete window.loadCardHelpers
      else window.loadCardHelpers=async()=>api
      window.ready=()=>{window.loadCardHelpers=async()=>api}
      history.pushState(null,'','/downstairs')
      dispatchEvent(new Event('location-changed'))
    },{cards,options})
  }
  await go('/home?opt-in')
  await original.waitFor()
  assert.equal(await root.count(),0)
  assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/renderer.js')||r.name.endsWith('.woff2'))),false)
  await page.evaluate(()=>{history.pushState(null,'','/profile');dispatchEvent(new Event('location-changed'))})
  await root.getByRole('button',{name:'Renderer',exact:true}).waitFor()
  await original.waitFor()
  assert.equal(await page.evaluate(()=>window.calls.some(x=>x.startsWith('frontend/')||x==='lovelace/config')),false)
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    const send=host.hass.connection.sendMessagePromise
    host.hass.connection.sendMessagePromise=msg=>msg.type==='lovelace/config'?
      {views:[null,{title:'After gap',cards:[{type:'tile',entity:'light.kitchen',grid_options:{columns:6}}]}]}:send(msg)
  })
  await root.getByRole('button',{name:'Renderer',exact:true}).click()
  await root.getByRole('button',{name:'Check Downstairs'}).click()
  await root.getByText(/Layout simplified/).waitFor()
  await root.getByRole('switch',{name:'Use React renderer'}).click()
  assert.deepEqual(await page.evaluate(()=>['frontend/get_system_data','frontend/subscribe_user_data'].map(type=>window.calls.filter(v=>v===type).length)),[4,1])
  await root.getByRole('button',{name:'Views for Downstairs'}).click()
  await root.getByRole('switch',{name:'After gap'}).click()
  assert(await page.evaluate(()=>JSON.parse(localStorage.getItem('home-reactor:v1:sample')).classic.includes('/downstairs/1')))
  await page.evaluate(()=>localStorage.clear())

  await setup([heading,{type:'custom:upgrade'}])
  await native.evaluate(el=>{
    window.upgrading=true
    el.dispatchEvent(new Event('ll-upgrade'))
  })
  await root.getByText(/Card unavailable: custom:upgrade/).waitFor()
  await root.getByRole('heading',{name:'Sibling'}).waitFor()

  const complex=[
    {type:'tile',entity:'light.kitchen',name:{type:'device'}},
    {type:'entity',entity:'sensor.kitchen',name:[{type:'entity'}]},
    {type:'entities',show_header_toggle:false,entities:[{entity:'light.kitchen',name:{type:'area'}}]},
    {type:'heading',heading:{type:'name'}},
    {type:'custom:opaque',options:{visibility:'private'}},
    {type:'custom:throw'},{type:'custom:later'}
  ]
  await setup([heading,...complex])
  await root.getByText(/Card unavailable: custom:throw/).waitFor()
  await root.getByRole('heading',{name:'Sibling'}).waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created),complex.map(c=>c.type))
  await page.evaluate(()=>{window.broken=true;window.host.hass={...window.host.hass}})
  await root.getByText(/Card unavailable: custom:later/).waitFor()
  assert.equal(await native.count(),5)
  await page.evaluate(()=>{
    const host=window.host
    host.hass={...host.hass,states:{...host.hass.states,
      'cover.blind':{entity_id:'cover.blind',state:'closed',attributes:{}},
      'script.run':{entity_id:'script.run',state:'off',attributes:{}}}}
    window.dashboard.views[0].cards=[{type:'entities',show_header_toggle:false,entities:['cover.blind','script.run']}]
    window.notify()
  })
  await page.waitForFunction(()=>window.created.length===8)
  assert.equal(await native.count(),1)
  await page.evaluate(()=>{window.saved=window.nodes.at(-1);window.host.hass={...window.host.hass,connected:false}})
  await root.getByText(/Disconnected\./).waitFor()
  assert(await native.evaluate(el=>el===window.saved))
  await page.evaluate(()=>{window.host.hass={...window.host.hass,connected:true,connection:{...window.host.hass.connection}}})
  await page.waitForFunction(()=>window.loads===3 && window.saved.current===window.host.hass)
  assert(await native.evaluate(el=>el===window.saved&&window.created.length===8))
  await page.evaluate(()=>window.notify())
  await page.waitForFunction(()=>window.loads===4)
  const next=root.getByRole('button',{name:'Second',exact:true})
  await next.focus()
  await next.press('Enter')
  await root.getByRole('heading',{name:'Second tab'}).waitFor()
  assert(await next.evaluate(el=>el.getRootNode().activeElement===el))
  assert.equal(await page.evaluate(()=>window.loads),4)

  const conditional={type:'conditional',conditions:[{condition:'state',entity:'light.kitchen',state_not:'light.living_room'}],
    card:{type:'custom:protected'}}
  await setup([conditional])
  await original.waitFor()
  assert.deepEqual(await page.evaluate(()=>window.created),[])
  await setup([conditional],{subscribe:true})
  await page.waitForFunction(()=>window.rule)
  assert.equal(await native.count(),0)
  await page.evaluate(()=>window.allow('visible'))
  await native.waitFor()
  await page.evaluate(()=>{window.host.hass={...window.host.hass}})
  await page.waitForFunction(()=>window.updated)
  await page.evaluate(()=>window.allow('hidden'))
  await native.waitFor({state:'detached'})
  await root.getByRole('button',{name:'Second'}).click()
  await page.waitForFunction(()=>window.unsubscribed)

  await setup([
    {type:'button',entity:'light.kitchen',name:'Confirm action',tap_action:{
      action:'call-service',service:'light.turn_on',service_data:{brightness_pct:30},
      target:{entity_id:'light.kitchen'},confirmation:{text:'Continue?'}}},
    {type:'button',entity:'light.kitchen',name:'Unsupported confirmation',tap_action:{
      action:'toggle',confirmation:{exemptions:[{user:'test'}]}}},
    {type:'button',entity:'light.kitchen',name:'Hold only',tap_action:{action:'none'}},
    {type:'button',entity:'light.kitchen',name:'Disabled',tap_action:{action:'none'},hold_action:{action:'none'}}
  ])
  await native.waitFor()
  assert.equal(await native.count(),1)
  const confirm=root.getByRole('button',{name:'Confirm action'})
  page.once('dialog',dialog=>dialog.dismiss())
  await confirm.click()
  assert.equal(await page.evaluate(()=>window.calls.some(Array.isArray)),false)
  page.once('dialog',dialog=>dialog.accept())
  await confirm.click()
  await page.waitForFunction(()=>window.calls.some(Array.isArray))
  assert.deepEqual(await page.evaluate(()=>window.calls.filter(Array.isArray)),[['light','turn_on','light.kitchen']])
  assert.equal(await root.getByRole('button',{name:'Disabled'}).count(),0)
  const hold=root.getByRole('button',{name:'Hold only'})
  await hold.click()
  await hold.press('Enter')
  assert.equal(await page.evaluate(()=>window.calls.filter(v=>Array.isArray(v)||v==='light.kitchen').length),1)
  await hold.press('Alt+Enter')
  await page.waitForFunction(()=>window.calls.includes('light.kitchen'))
  assert.equal(await page.evaluate(()=>window.calls.filter(Array.isArray).length),1)

  await setup([heading,{type:'custom:lazy'}])
  await page.waitForFunction(()=>window.lazy)
  await root.getByText(/Card unavailable: custom:lazy/).waitFor({timeout:8500})
  await page.evaluate(()=>{window.registered=true;window.lazy.dispatchEvent(new Event('ll-rebuild'))})
  await native.waitFor()
  assert(await native.evaluate(el=>{
    const before=el.count
    el.dispatchEvent(new Event('ll-upgrade'))
    return el.count===before+1 && el.current===window.host.hass
  }))
  await setup([{type:'custom:slow'}],{delay:true})
  await root.locator('.importPage').waitFor()
  await original.waitFor({timeout:8000})
  await page.evaluate(()=>window.ready())
  await native.waitFor()

  await page.setViewportSize({width:390,height:844})
  // stopImmediatePropagation can mask a leaked listener in a click-only test.
  await page.addInitScript(()=>{
    const add=window.addEventListener,remove=window.removeEventListener
    window.menuListeners=new Set()
    window.addEventListener=function(name,fn,...rest){
      if(name==='hass-toggle-menu')window.menuListeners.add(fn)
      return add.call(this,name,fn,...rest)
    }
    window.removeEventListener=function(name,fn,...rest){
      if(name==='hass-toggle-menu')window.menuListeners.delete(fn)
      return remove.call(this,name,fn,...rest)
    }
  })
  await go('/workshop')
  await root.locator('.integrated').waitFor({state:'attached'})
  await page.waitForFunction(()=>window.menuListeners.size===1)
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    host.hass={...host.hass,user:{id:'replacement',name:'Member',is_admin:false}}
  })
  await root.getByText('Member',{exact:true}).first().waitFor({state:'attached'})
  assert.equal(await root.count(),1)
  assert.equal(await page.evaluate(()=>window.menuListeners.size),1)
  await page.evaluate(()=>window.dispatchEvent(new Event('hass-toggle-menu')))
  await root.getByRole('dialog',{name:'Navigation'}).waitFor()
  await page.keyboard.press('Escape')
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    host.hass=undefined
    dispatchEvent(new Event('location-changed'))
  })
  await root.waitFor({state:'detached'})
  assert.equal(await page.evaluate(()=>window.menuListeners.size),0)
  await go('/home')
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    host.hass={...host.hass,themes:{}}
  })
  for(const colorScheme of ['dark','light']){
    await page.emulateMedia({colorScheme})
    await page.locator(`home-reactor-root[data-theme=${colorScheme}]`).waitFor({state:'attached'})
  }
  const search=root.getByRole('button',{name:'Search pages and devices'})
  await search.focus()
  await search.press('Enter')
  await root.getByRole('searchbox').waitFor()
  await page.keyboard.press('Escape')
  await root.getByRole('dialog').waitFor({state:'detached'})
  assert(await search.evaluate(el=>el.getRootNode().activeElement===el))
  await root.getByRole('button',{name:/^Lights /}).click()
  await root.getByRole('dialog').getByText('Kitchen lights').click()
  await page.waitForFunction(()=>window.calls.includes('light.kitchen'))
  assert.equal(await root.getByRole('dialog').count(),0)
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    const conn=host.hass.connection,send=conn.sendMessagePromise
    conn.sendMessagePromise=msg=>msg.type==='history/history_during_period'?
      {[msg.entity_ids[0]]:Array.from({length:160000},(_,i)=>({s:i===80000?'900':String(i%5),lu:i<80000?i:i+640000}))}:send(msg)
    history.pushState(null,'','/history')
    dispatchEvent(new Event('location-changed'))
  })
  await root.getByRole('button',{name:'7 days'}).click()
  await root.getByText(/High 900/).waitFor()
  const points=await root.locator('polyline').getAttribute('points')
  const coords=points.split(' ').map(p=>Number(p.split(',')[0]))
  assert(coords.length<730 && !coords.some(x=>x>40&&x<320))
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    const conn=host.hass.connection,send=conn.sendMessagePromise
    window.savedLine=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
      .shadowRoot.querySelector('home-reactor-root').shadowRoot.querySelector('polyline')
    host.hass={...host.hass,connection:{...conn,sendMessagePromise:msg=>{
      if(msg.type!=='history/history_during_period')return send(msg)
      return new Promise(resolve=>{window.finish=()=>resolve({[msg.entity_ids[0]]:[{s:'2'},{s:'3'}]})})
    }}}
  })
  await page.waitForFunction(()=>!!window.finish)
  assert(await root.locator('polyline').evaluate(el=>el===window.savedLine))
  await page.evaluate(()=>window.finish())
  await root.locator('figcaption').getByText(/^High 3(?![\d.,])/).waitFor()
  assert.equal((await root.locator('polyline').getAttribute('points')).split(' ').length,2)
  await go('/home')
  await page.evaluate(()=>{
    const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
    const conn=host.hass.connection,send=conn.sendMessagePromise
    window.attempts=0
    conn.sendMessagePromise=async msg=>{
      if(msg.type!=='lab/home_reactor_pages')return send(msg)
      if(++window.attempts===1)throw Error('Temporary failure')
      return {lab:{title:'Retry result',source:'/downstairs',views:[{title:'Test',tab:'test',path:'test'}]}}
    }
    const lab={url_path:'lab',component_name:'custom',config:{home_reactor:{provider:'lab/home_reactor_pages'}}}
    host.hass={...host.hass,panels:{...host.hass.panels,lab}}
  })
  await root.getByRole('link',{name:'Retry result',includeHidden:true}).first().waitFor({state:'attached'})
  assert.equal(await page.evaluate(()=>window.attempts),2)
  console.log('Lifecycle: malformed views, names, failures, reconnect, conditions, lazy resources, focus, history passed')
}
