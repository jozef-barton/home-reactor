import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {existsSync,mkdirSync,readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
const assets=new Map([
  ['/preview/sample.js','text/javascript'],
  ['/custom_components/ui_layer/www/home-reactor.js','text/javascript'],
  ['/examples/starter.html','text/html'],
  ['/design-system/starter.css','text/css'],
  ['/design-system/tokens.css','text/css'],
])
const server=createServer((req,res)=>{
  const p=new URL(req.url,'http://localhost').pathname
  const file=assets.has(p)?'.'+p:'index.html'
  res.setHeader('Content-Type',(assets.get(p)||'text/html')+'; charset=utf-8')
  res.end(readFileSync(file))
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
const chrome=process.env.CHROME||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync)
const browser=await chromium.launch({executablePath:chrome,headless:true})
const errors=[]
mkdirSync('shots',{recursive:true})
const page=await browser.newPage()
page.setDefaultTimeout(4500)
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200))})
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
 if(!process.argv.includes('--quick'))for(const width of [1440,820,390])for(const theme of ['light','dark']){
   await page.setViewportSize({width,height:width===1440?960:width===820?1180:844})
   for(const path of ['/home','/downstairs','/config','/config?ui_layer=settings','/history','/todo','/calendar','/config/devices/dashboard','/config/integrations/dashboard','/config/areas/dashboard','/config/updates','/config/repairs','/config/info','/config/system','/config/lovelace/dashboards','/config/apps','/config/backup','/config/tags','/config/blueprint','/config/voice-assistants']){
     await go(path+(theme==='light'?'':'#dark'))
     await page.locator('ui-layer-root main').waitFor({state:'visible'})
     assert.equal(await page.locator('ui-layer-root [role=alert]').count(),0,path)
     const color=await page.locator('ui-layer-root main').evaluate(m=>getComputedStyle(m).backgroundColor)
     assert.equal(color,theme==='dark'?'rgb(10, 10, 11)':'rgb(247, 247, 248)')
     const bad=await page.locator('ui-layer-root').evaluate(el=>[...el.shadowRoot.querySelectorAll('main, dialog, aside, .card, header, .toolbar')].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>[n.localName,n.className,n.scrollWidth,n.clientWidth]))
     assert.deepEqual(bad,[],path+' '+width+' '+JSON.stringify(bad))
     await page.screenshot({path:'shots/'+path.slice(1).replace(/\?.*/, '-renderer').replace(/\/dashboard$/,'').replaceAll('/','-')+'-'+width+'-'+theme+'.png'})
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
 await see('Custom action · original card')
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
 await page.locator('ui-layer-root main').waitFor({state:'visible'})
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
   await page.locator('ui-layer-root main h1').waitFor()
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
 await go('/home?ui_layer=off')
 await see('Original page')
 assert.equal(await page.locator('ui-layer-root').count(),0)
 await go('/home')
 await page.evaluate(()=>{const {registerPage,React}=window.uiLayer;registerPage({path:'/home',title:'Garden',render:()=>React.createElement('h1',null,'My garden')})})
 await see('My garden')
 await go('/home?member')
 await button('Open navigation').click()
 assert.equal(await page.getByRole('link',{name:'Settings'}).count(),0)
 await page.keyboard.press('Escape')
 await button('Search pages and devices').click()
 await page.getByPlaceholder('Find a page or device').fill('television')
 await button('Television').click()
 await page.waitForFunction(()=>window.calls.includes('switch.television'))
 await go('/home')
 await page.evaluate(()=>{const x=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main'); x.hass={...x.hass,user:{id:'another',name:'Taylor',is_admin:false}}})
 await see('Good '+(new Date().getHours()<12?'morning':new Date().getHours()<18?'afternoon':'evening')+', Taylor')
 await button('Page settings').click()
 assert.equal(await toggle('Use React renderer').getAttribute('aria-checked'),'true')
 await button('Dark').click()
 assert.equal(await page.evaluate(()=>window.uiLayer.theme()),'dark')
 await button('Light').click()
 assert.equal(await page.evaluate(()=>window.uiLayer.theme()),'light')
 await button('Auto').click()
 await toggle('Use React renderer').click()
 await button('Close').click()
 await see('Original page')
 await go('/home')
 await page.locator('ui-layer-root main h1').waitFor()
 await page.setViewportSize({width:1440,height:950})
 // A provider returns only this account's authorized panel. An account change must
 // discard those aliases before processing the next navigation.
 await page.evaluate(()=>{
   const host=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   const personal=id=>({url_path:id,title:null,component_name:'custom',config:{ui_layer:{provider:'homes/ui_layer_pages'}}})
   const ws=host.hass.connection.sendMessagePromise
   host.hass={...host.hass,panels:{...host.hass.panels,sun:personal('sun'),moon:personal('moon')}}
   host.hass.connection.sendMessagePromise=async msg=>{
     if(msg.type!=='homes/ui_layer_pages')return ws(msg)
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
   const custom={url_path:'modern',title:'Modern',component_name:'custom',config:{ui_layer:{source:'/downstairs',views:[{path:'living',title:'Lounge',tab:'room'},{path:'kitchen',title:'Cooking',tab:'food'}]}}}
   main.hass={...main.hass,panels:{...main.hass.panels,modern:custom}}
   history.pushState(null,'','/downstairs/kitchen')
   dispatchEvent(new Event('location-changed'))
 })
 await page.waitForURL('**/modern?tab=food',{timeout:3000})
 await page.evaluate(()=>window.uiLayer.setClassic('/modern/food',true))
 await page.waitForURL('**/downstairs/kitchen?ui_layer=off',{timeout:3000})
 await see('Original page')
 // Direct links to paired views honor a previous decision to use the native dashboard.
 await page.evaluate(()=>{history.pushState(null,'','/downstairs/kitchen');dispatchEvent(new Event('location-changed'))})
 await page.waitForFunction(()=>window.uiLayer.mode('/modern/food')===false)
 await page.locator('ui-layer-root aside').waitFor({state:'detached'})
 await see('Original page')
 await page.evaluate(()=>{
   const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   main.hass={...main.hass,panels:{...main.hass.panels,
     local_garden_tools:{url_path:'local_garden_tools',title:'Tools',component_name:'custom',require_admin:true},
     'garden-tools':{url_path:'garden-tools',title:'Garden Tools (classic)',component_name:'lovelace'}}}
   history.pushState(null,'','/config?ui_layer=settings');dispatchEvent(new Event('location-changed'))
 })
 await see('Turn off to open the classic dashboard')
 await toggle('Tools').click()
 await button('Close').click()
 await button('Open navigation').click()
 await page.getByRole('link',{name:'Tools',exact:true}).click()
 await page.waitForURL('**/garden-tools?ui_layer=off',{timeout:3000})
 await see('Original page')
 await go('/downstairs')
 await page.evaluate(()=>{
   const main=document.querySelector('home-assistant').shadowRoot.querySelector('home-assistant-main')
   main.hass.connection.sendMessagePromise=async()=>({views:[{cards:[{type:'grid',cards:[{type:'tile',entity:'light.kitchen',visibility:[{condition:'user',users:['nobody']}]}]}]}]})
   history.pushState(null,'','/home')
   dispatchEvent(new Event('location-changed'))
 })
 await page.locator('ui-layer-root main h1').waitFor()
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
 await page.waitForFunction(()=>window.cards.some(c=>c.content==='Header'))
 assert.deepEqual(errors,[])
 console.log('Passed renderer interactions, import, classic choices, permissions, isolation and recovery')
} catch(e){console.error(errors);console.error((await page.locator('body').ariaSnapshot()).slice(0,1300));throw e}
finally {await browser.close();server.close()}

