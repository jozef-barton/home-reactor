import {chromium,firefox,webkit} from 'playwright'
import {createServer} from 'node:http'
import {existsSync,mkdirSync,readFileSync,readdirSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {corpus} from './corpus.mjs'
import {commonCards} from './common.mjs'
import {lifecycle} from './lifecycle.mjs'
const assets=new Map([
  ['/preview/sample.js','text/javascript'],
  ['/preview/sample.css','text/css'],
  ['/node_modules/axe-core/axe.min.js','text/javascript'],
  ['/examples/starter.html','text/html'],
  ['/examples/vanilla.html','text/html'],
  ['/src/vanilla.js','text/javascript'],
  ['/src/vanilla-cards.js','text/javascript'],
  ['/local/workshop.png','image/png'],
  ['/design-system/starter.css','text/css'],
  ['/design-system/tokens.css','text/css'],
])
for(const file of readdirSync('custom_components/home_reactor/www')){
  if(/\.(js|woff2)$/.test(file))assets.set(`/custom_components/home_reactor/www/${file}`,file.endsWith('.js')?'text/javascript':'font/woff2')
}
const engine=process.env.BROWSER||'chromium'
const browserType={chromium,firefox,webkit}[engine]
assert(browserType,'Set BROWSER to chromium, firefox or webkit')
const server=createServer((req,res)=>{
  const p=new URL(req.url,'http://localhost').pathname
  const file=p==='/local/workshop.png'?'docs/preview.png':assets.has(p)?'.'+p:'index.html'
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; font-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'")
  res.setHeader('Content-Type',(assets.get(p)||'text/html')+'; charset=utf-8')
  res.end(readFileSync(file))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
const chrome=process.env.CHROME||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync)
const browser=await browserType.launch({executablePath:engine==='chromium'&&!process.env.BROWSER?chrome:undefined,headless:true})
console.log(engine,browser.version())
const errors=[]
mkdirSync('shots/'+engine,{recursive:true})
const page=await browser.newPage()
page.setDefaultTimeout(4500)
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
await page.addInitScript(()=>document.addEventListener('securitypolicyviolation',e=>console.error('CSP: '+e.effectiveDirective)))
const go=async path=>{await page.goto(base+path);await page.waitForTimeout(220)}
const button=name=>page.getByRole('button',{name,exact:true})
const toggle=name=>page.getByRole('switch',{name,exact:true})
const see=async s=>page.getByText(s,{exact:true}).first().waitFor({state:'visible'})
try{
 await page.goto(base+'/examples/starter.html')
 for(const [width,scheme] of [[390,'dark'],[1440,'light']]){
   await page.setViewportSize({width,height:844})
   await page.emulateMedia({colorScheme:scheme})
   const layout=await page.evaluate(()=>{
     const [a,b]=document.querySelectorAll('.hr-card')
     return [a.offsetTop===b.offsetTop,document.documentElement.scrollWidth<=innerWidth,getComputedStyle(a).backgroundColor]
   })
   assert.deepEqual(layout,[width===1440,true,scheme==='dark'?'rgb(18, 18, 20)':'rgb(255, 255, 255)'])
 }
 await page.evaluate(()=>document.documentElement.dataset.theme='dark')
 assert.equal(await page.locator('.hr-card').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(18, 18, 20)')
 console.log('Passed CSS starter layout, system theme and explicit override')
 await go('/examples/vanilla.html')
 const state=page.locator('hr-state').last()
 assert.equal(await state.textContent(),'Unavailable')
 await page.getByLabel('Theme').selectOption('dark')
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark')
 await page.getByLabel('Theme').selectOption('')
 assert.equal(await page.locator('html').getAttribute('data-theme'),null)
 await state.evaluate(el=>{el.hass={states:{'sensor.workshop':{state:'0',attributes:{unit_of_measurement:'°C'}}}}})
 assert.equal(await state.textContent(),'0 °C')
 await state.evaluate(el=>{el.hass={states:{'sensor.workshop':{state:'<b>text</b>'}}}})
 assert.equal(await state.innerHTML(),'&lt;b&gt;text&lt;/b&gt;')
 await state.evaluate(el=>{el.hass={connected:false,states:{'sensor.workshop':{state:'stale'}}}})
 assert.equal(await state.textContent(),'Unavailable')
 assert.deepEqual(await page.evaluate(()=>Array.from(document.scripts,s=>new URL(s.src).pathname)),['/src/vanilla.js'])
 console.log('Passed vanilla theme, live updates, escaping and disconnect')
 await go('/profile?opt-in')
 await see('Original page')
 await button('Renderer').click()
 assert.equal(await toggle('Use React renderer').getAttribute('aria-checked'),'false')
 assert.equal(await page.evaluate(()=>window.calls.includes('lovelace/config')),false)
 await button('Check Downstairs').click()
  await see('React: 5 · heading, tile, entities, button')
  await see('Native: 1 · custom:sample-card')
 assert.equal(await page.getByText('Private view').count(),0)
 assert.equal(await page.evaluate(()=>localStorage.getItem('home-reactor:v1:sample')),null)
 await toggle('Use React renderer').click()
 await button('Close').click()
 await page.reload()
 await page.locator('home-reactor-root main').waitFor()
 await page.evaluate(()=>{const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main');main.hass={...main.hass,user:{id:'second',name:'Sample',is_admin:false}}})
 await see('Original page')
 await page.evaluate(()=>localStorage.clear())
 await go('/downstairs')
 await see('Music player · original card')
 assert.equal(await page.evaluate(async()=>{
   for(const weight of [400,500,600])await document.fonts.load(`${weight} 16px "Home Reactor Geist"`)
   return [...document.fonts].filter(face=>face.family.includes('Home Reactor Geist')&&face.status==='loaded').length
 }),3)
 console.log('Passed account opt-in, persistence and same-origin fonts')
  {
   const violations=[]
   for(const path of ['/home','/home#dark','/downstairs','/config?home_reactor=settings','/todo']){
     await go(path)
     await page.locator('home-reactor-root main').waitFor()
     await page.addScriptTag({url:base+'/node_modules/axe-core/axe.min.js'})
     const issues=await page.evaluate(async()=>{
       const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
       return result.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target])
     })
     if(issues.length)violations.push([path,issues])
   }
   assert.deepEqual(violations,[])
   console.log('Passed five focused axe WCAG A/AA checks')
 }
 if(!process.argv.includes('--quick'))for(const width of [1440,820,390])for(const theme of ['light','dark']){
   await page.setViewportSize({width,height:width===1440?960:width===820?1180:844})
   for(const path of ['/home','/downstairs','/config','/config?home_reactor=settings','/history','/todo','/calendar','/config/devices/dashboard','/config/integrations/dashboard','/config/areas/dashboard','/config/updates','/config/repairs','/config/info','/config/system','/config/lovelace/dashboards','/config/apps','/config/backup','/config/tags','/config/blueprint','/config/voice-assistants']){
     await go(path+(theme==='light'?'':'#dark'))
     await page.locator('home-reactor-root main').waitFor({state:'visible'})
     assert.equal(await page.locator('home-reactor-root [role=alert]').count(),0,path)
     const color=await page.locator('home-reactor-root main').evaluate(m=>getComputedStyle(m).backgroundColor)
     assert.equal(color,theme==='dark'?'rgb(10, 10, 11)':'rgb(247, 247, 248)')
     const bad=await page.locator('home-reactor-root').evaluate(el=>[...el.shadowRoot.querySelectorAll('main, dialog, aside, .card, header, .toolbar')].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>[n.localName,n.className,n.scrollWidth,n.clientWidth]))
     assert.deepEqual(bad,[],path+' '+width+' '+JSON.stringify(bad))
     // WebKit's screenshot helper injects its own inline stylesheet under CSP.
     // Keep layout assertions on every engine and collect the gallery in Chromium.
     if(engine==='chromium')await page.screenshot({path:'shots/'+engine+'/'+path.slice(1).replace(/\?.*/, '-renderer').replace(/\/dashboard$/,'').replaceAll('/','-')+'-'+width+'-'+theme+'.png'})
   }
   console.log('Layouts passed',width,theme)
 }
 await page.setViewportSize({width:390,height:844})
 await go('/home')
 await page.keyboard.press('Control+k')
 const search=page.getByRole('searchbox',{name:'Find a page or device'})
 await search.waitFor()
 await page.keyboard.type('kitchen')
 assert.equal(await search.inputValue(),'kitchen')
 // Native search fields consume Escape to clear a non-empty value.
 await search.clear()
 await page.keyboard.press('Escape')
 await search.waitFor({state:'hidden'})
 await toggle('Living room lights').click()
 await page.waitForFunction(()=>window.calls.some(c=>c[1]==='turn_off'))
 await button('Open navigation').click()
 await page.getByRole('link',{name:'Downstairs'}).click()
 await see('Music player · original card')
 assert.equal(await page.getByText('Private view').count(),0)
  await see('Custom action')
 await button('Kitchen').click()
 await see('Kitchen temperature')
 await button('Page settings').click()
 await button('Views for Downstairs').click()
 await toggle('Kitchen').click()
 await button('Close').click()
 await see('Original page')
 await page.reload()
 await see('Original page')
 await go('/downstairs/living')
 await see('Music player · original card')
 await go('/config')
 await button('Page settings').click()
 await toggle('Use React renderer').click()
 await button('Close').click()
 await see('Original page')
 await page.reload()
 await button('Renderer').click()
 await toggle('Use React renderer').click()
 await button('Use new on all').click()
 await button('Close').click()
 await page.locator('home-reactor-root main').waitFor({state:'visible'})
 await go('/todo')
 await page.getByLabel('New item').fill('Apples')
 await button('Add').click()
 await page.getByRole('checkbox',{name:'Apples'}).click()
 await see('Completed · 1')
 for(const [path,needle,kind] of [['devices',/Floor lamp/,'Device'],['integrations',/Demo bridge/,'Integration'],['areas',/Living room/,'Area']]){
   await go('/config/'+path)
   await page.getByRole('button',{name:needle}).click()
   const details=page.getByRole('dialog',{name:kind+' details'})
   await details.waitFor()
   await details.getByText('Living room lights',{exact:true}).click()
   await page.waitForFunction(()=>window.calls.includes('light.living_room'))
 }
 await go('/config/devices/dashboard?sort=name')
 await see('Floor lamp')
 for(const path of ['automation/dashboard','script/dashboard','scene/dashboard','helpers','lovelace/dashboards','entities']){
   await go('/config/'+path+'?sort=name&group=device'+(path==='entities'?'&status=enabled':''))
   await page.locator('home-reactor-root main h1').waitFor()
   await button('Open original').click()
   await see('Original page')
   assert.equal(new URL(page.url()).searchParams.get('group'),'device')
 }
 await go('/config/entities?status=disabled')
 await see('Original page')
 await go('/config/devices/dashboard?area=garage')
 await see('Original page')
 for(const [route,item] of [['backup','Weekly'],['apps','Sample app'],['tags','Desk tag'],['voice-assistants','Kitchen voice'],['blueprint','Demo automation']]){
   await go('/config/'+route)
   await page.getByText(item,{exact:true}).click()
   await page.getByRole('dialog').waitFor()
   await page.keyboard.press('Escape')
 }
 for(const [redirect,item] of [['apps/installed','Sample app'],['backup/overview','Weekly'],['tags?sort=name&direction=asc','Desk tag'],['voice-assistants/assistants','Kitchen voice'],['blueprint/dashboard?sort=name','Demo automation']]){
   await go('/config/'+redirect)
   await see(item)
   await button('Open original').click()
   await see('Original page')
 }
 for(const detail of ['apps/store','apps/installed/example','backup/settings','voice-assistants/expose','tags?sort=name&direction=asc&device=garage']){
   await go('/config/'+detail)
   await see('Original page')
 }
 await go('/config/system')
 await see('1 open')
 await page.getByRole('button',{name:/Repairs/}).click()
 await see('Connection lost')
 await button('Refresh').click()
 await see('Connection lost')
 await go('/config/lovelace/dashboards')
 await button('Open original Downstairs').click()
 await see('Original page')
 await go('/workshop')
 await see('Original page')
 await go('/home?home_reactor=off')
 await see('Original page')
 assert.equal(await page.locator('home-reactor-root').count(),0)
 await go('/home')
 await page.evaluate(()=>{const {registerPage,React}=window.homeReactor;registerPage({path:'/home',title:'Garden',render:()=>React.createElement('h1',null,'My garden')})})
 await see('My garden')
 await go('/home?member')
 await button('Open navigation').click()
 assert.equal(await page.getByRole('link',{name:'Settings'}).count(),0)
 await page.keyboard.press('Escape')
 await page.getByRole('button',{name:/^Search pages and devices/}).click()
 await page.getByPlaceholder('Find a page or device').fill('television')
 await button('Television').click()
 await page.waitForFunction(()=>window.calls.includes('switch.television'))
 await go('/home')
 await page.evaluate(()=>{const x=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main'); x.hass={...x.hass,user:{id:'another',name:'Taylor',is_admin:false}}})
 await see('Good '+(new Date().getHours()<12?'morning':new Date().getHours()<18?'afternoon':'evening')+', Taylor')
 await button('Page settings').click()
 assert.equal(await toggle('Use React renderer').getAttribute('aria-checked'),'true')
 await button('Dark').click()
 assert.equal(await page.evaluate(()=>window.homeReactor.theme()),'dark')
 await button('Light').click()
 assert.equal(await page.evaluate(()=>window.homeReactor.theme()),'light')
 await button('Auto').click()
 await toggle('Use React renderer').click()
 await button('Close').click()
 await see('Original page')
 await go('/home')
 await page.locator('home-reactor-root main h1').waitFor()
 await page.setViewportSize({width:1440,height:950})
 // A provider returns only this account's authorized panel. An account change must
 // discard those aliases before processing the next navigation.
 await page.evaluate(()=>{
   const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   const personal=id=>({url_path:id,title:null,component_name:'custom',config:{home_reactor:{provider:'homes/home_reactor_pages'}}})
   const ws=host.hass.connection.sendMessagePromise
   host.hass={...host.hass,panels:{...host.hass.panels,sun:personal('sun'),moon:personal('moon')}}
   host.hass.connection.sendMessagePromise=async msg=>{
     if(msg.type!=='homes/home_reactor_pages')return ws(msg)
     const id=host.hass.user.is_admin?'sun':'moon'
     return {[id]:{title:id==='sun'?'Sunny home':'Evening home',source:'/downstairs',primary:true,views:[{path:'living',title:'Home',tab:'home'}]}}
   }
   history.pushState(null,'','/downstairs/living')
   dispatchEvent(new Event('location-changed'))
 })
 await page.waitForURL('**/sun?tab=home',{timeout:3500})
 await page.getByRole('link',{name:'Sunny home'}).waitFor()
 assert.equal(await page.getByRole('link',{name:'Evening home'}).count(),0)
 await page.keyboard.press('Escape')
 await page.evaluate(()=>{
   const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   host.hass={...host.hass,user:{id:'other',name:'Fran',is_admin:false}}
   history.pushState(null,'','/downstairs/living')
   dispatchEvent(new Event('location-changed'))
 })
 await page.waitForURL('**/moon?tab=home',{timeout:3500})
 await page.getByRole('link',{name:'Evening home'}).waitFor()
 assert.equal(await page.getByRole('link',{name:'Sunny home'}).count(),0)
 await page.keyboard.press('Escape')
 await page.setViewportSize({width:390,height:844})
 await go('/config/automation/edit/sample')
 await see('Original page')
 await go('/home')
 await page.evaluate(()=>{
   const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   const custom={url_path:'modern',title:'Modern',component_name:'custom',config:{home_reactor:{source:'/downstairs',views:[{path:'living',title:'Lounge',tab:'room'},{path:'kitchen',title:'Cooking',tab:'food'}]}}}
   main.hass={...main.hass,panels:{...main.hass.panels,modern:custom}}
   history.pushState(null,'','/downstairs/kitchen')
   dispatchEvent(new Event('location-changed'))
 })
 await page.waitForURL('**/modern?tab=food',{timeout:3000})
 await page.evaluate(()=>window.homeReactor.setClassic('/modern/food',true))
 await page.waitForURL('**/downstairs/kitchen?home_reactor=off',{timeout:3000})
 await see('Original page')
 // Direct links to paired views honor a previous decision to use the native dashboard.
 await page.evaluate(()=>{history.pushState(null,'','/downstairs/kitchen');dispatchEvent(new Event('location-changed'))})
 await page.waitForFunction(()=>window.homeReactor.mode('/modern/food')===false)
 await page.locator('home-reactor-root aside').waitFor({state:'detached'})
 await see('Original page')
 await page.evaluate(()=>{
   const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   main.hass={...main.hass,panels:{...main.hass.panels,
     local_garden_tools:{url_path:'local_garden_tools',title:'Tools',component_name:'custom',require_admin:true},
     'garden-tools':{url_path:'garden-tools',title:'Garden Tools (classic)',component_name:'lovelace'}}}
   history.pushState(null,'','/config?home_reactor=settings');dispatchEvent(new Event('location-changed'))
 })
 await see('Turn off to open the classic dashboard')
 await toggle('Tools').click()
 await button('Close').click()
 await button('Open navigation').click()
 await page.getByRole('link',{name:'Tools',exact:true}).click()
 await page.waitForURL('**/garden-tools?home_reactor=off',{timeout:3000})
 await see('Original page')
 await go('/downstairs')
 await page.evaluate(()=>{
   const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   main.hass.connection.sendMessagePromise=async()=>({views:[{cards:[{type:'grid',cards:[{type:'tile',entity:'light.kitchen',visibility:[{condition:'user',users:['nobody']}]}]}]}]})
   history.pushState(null,'','/home')
   dispatchEvent(new Event('location-changed'))
 })
 await page.locator('home-reactor-root main h1').waitFor()
 await page.evaluate(()=>{history.pushState(null,'','/downstairs');dispatchEvent(new Event('location-changed'))})
 await see('Original page')
 await go('/home')
 await page.evaluate(()=>{
   const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   window.cards=[]
   function render(config){
     window.cards.push(config)
     const e=document.createElement('div')
     e.textContent=config.type
     return e
   }
   window.loadCardHelpers=async()=>({createCardElement:render,createBadgeElement:render})
   host.hass.connection.sendMessagePromise=async()=>({views:[
     {path:'photos',type:'panel',title:'Album',cards:[{type:'vertical-stack',cards:[{type:'markdown',content:'Sample'},{type:'picture-entity',entity:'camera.test',tap_action:{action:'more-info'}}]}]},
     {path:'main',title:'Entry',header:{card:{type:'markdown',content:'Header'}},badges:['light.kitchen'],cards:[{type:'entity',entity:'sensor.kitchen'}]}
   ]})
   history.pushState(null,'','/downstairs/photos')
   dispatchEvent(new Event('location-changed'))
 })
 await page.locator('.importPanel .importPhoto').waitFor()
 assert.equal(await page.evaluate(()=>window.cards.some(c=>c.type==='picture-entity'&&c.tap_action.action==='more-info')),true)
 await button('Entry').click()
 await page.waitForFunction(()=>window.cards.some(c=>c.type==='entity'&&c.entity==='light.kitchen'&&c.show_name))
  await page.locator('.importHeader [data-react-card="markdown"]').getByText('Header').waitFor()
  await corpus(page,go)
  await commonCards(page,go,engine)
  await lifecycle(page,go)
 assert.deepEqual([...new Set(errors)],[])
 console.log('Passed renderer interactions, import, classic choices, permissions, isolation and recovery')
} catch(e){console.error([...new Set(errors)].slice(0,5));throw e}
finally {await browser.close();server.close()}

