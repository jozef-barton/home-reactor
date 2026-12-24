// A fictional home. Never included in the integration.
const root=document.querySelector('home-assistant').attachShadow({mode:'open'})
const main=document.createElement('home-assistant-main')
root.append(main)
const original=main.attachShadow({mode:'open'})
const sampleSheet=new CSSStyleSheet()
sampleSheet.replaceSync('ha-drawer{display:flex}ha-sidebar{width:var(--ha-sidebar-width,236px)}partial-panel-resolver{display:block;padding:20px}')
original.adoptedStyleSheets=[sampleSheet]
original.innerHTML='<ha-drawer><ha-sidebar>Sample home</ha-sidebar><partial-panel-resolver><h2>Original page</h2><p>The installed panel stays here.</p><a href="/config">Settings</a></partial-panel-resolver></ha-drawer>'
const params=new URLSearchParams(location.search)
if(location.pathname==='/')history.replaceState(null,'','/home'+location.search)
const panels={}
for(const [id,title,component_name=id] of [
  ['home','Home'],['downstairs','Downstairs','lovelace'],['light','Lights'],['climate','Climate'],['security','Security'],['energy','Energy'],['history','History'],['logbook','Activity'],['calendar','Calendar'],['todo','To-do lists'],['media-browser','Media'],['map','Map'],['workshop','Workshop','custom'],['config','Settings'],['profile','Profile']
])panels[id]={url_path:id,title,component_name,require_admin:id==='config'}
const areas={},entities={},states={}
const add=(entity_id,friendly_name,state,area_id,attrs={})=>{
  entities[entity_id]={area_id}
  states[entity_id]={entity_id,state,attributes:{friendly_name,...attrs},last_changed:new Date(Date.now()-Object.keys(states).length*36e5).toISOString()}
}
for(const [index,name] of ['Living room','Kitchen','Bedroom','Office','Patio','Garage'].entries()){
  const id=name.toLowerCase().replace(' ','_')
  areas[id]={name,area_id:id}
  add('light.'+id,name+' lights',[0,1,3].includes(index)?'on':'off',id)
  add('sensor.'+id,name+' temperature',String([72,71,69,72,58,63][index]),id,{device_class:'temperature',unit_of_measurement:'°F'})
}
add('person.alex','Alex','home')
add('person.sam','Sam','not_home')
add('person.riley','Riley','home')
add('sensor.main','Whole home power','1.46',null,{device_class:'power',unit_of_measurement:'kW'})
add('binary_sensor.front','Front door','off','living_room',{device_class:'door'})
add('climate.main','Downstairs','heat','living_room')
add('climate.bedroom','Upstairs','off','bedroom')
add('weather.home','Forecast','partly_cloudy',null,{temperature:58})
add('switch.television','Television','unavailable','living_room')
add('todo.shopping','Shopping','1',null,{supported_features:5})
add('calendar.home','Family','off')
add('update.core','Home Assistant Core','on',null,{installed_version:'2026.11',latest_version:'2026.12'})
add('automation.sleep','Goodnight','on')
add('media_player.studio','Studio speaker','off')
let items=[{uid:'oats',summary:'Rolled oats',status:'needs_action'}]
const config={views:[
 {title:'Living room',path:'living',type:'sections',sections:[
  {type:'grid',cards:[{type:'heading',heading:'Lighting'},{type:'tile',entity:'light.living_room'},{type:'entities',title:'Also here',show_header_toggle:false,entities:['sensor.living_room','switch.television']}]},
  {type:'grid',cards:[{type:'heading',heading:'Other devices'},{type:'custom:sample-card',title:'Music player'},{type:'button',entity:'light.living_room',tap_action:{action:'none'},title:'Custom action'}]}
 ]},
 {title:'Kitchen',path:'kitchen',cards:[{type:'entity',entity:'sensor.kitchen'},{type:'tile',entity:'light.kitchen'}]},
 {title:'Private view',visible:[{user:'somebody-else'}],cards:[]}
]}
window.loadCardHelpers=async()=>({createCardElement(c){
  const node=document.createElement('div')
  node.style.padding='20px';node.textContent=c.title+' · original card'
  return node
}})
window.calls=[]
const devices={lamp:{id:'lamp',name:'Floor lamp',manufacturer:'Sample lighting',model:'Table light',area_id:'living_room',config_entries:['demo1']}}
entities['light.living_room'].device_id='lamp'
entities['light.living_room'].platform='demo'
const connection={
 async sendMessagePromise(message){
   window.calls.push(message.type)
   if(message.type==='repairs/list_issues')return {issues:[{domain:'demo',issue_id:'check',severity:'warning',is_fixable:true,translation_key:'connection_lost'}]}
   if(message.type==='supervisor/api'&&message.endpoint==='/addons')return {addons:[{slug:'demo',name:'Sample app',version:'1.0',state:'started'}]}
   if(message.type==='backup/info')return {backups:[{backup_id:'x',name:'Weekly',date:'2026-12-10T01:00:00Z',agents:{local:{protected:true}}}]}
   if(message.type==='tag/list')return [{id:'one',name:'Desk tag'}]
   if(message.type==='blueprint/list')return {'test.yaml':{metadata:{name:'Demo '+message.domain}}}
   if(message.type==='assist_pipeline/pipeline/list')return {preferred_pipeline:'one',pipelines:[{id:'one',name:'Kitchen voice',language:'en'}]}
   if(message.type==='config_entries/get')return [{entry_id:'demo1',domain:'demo',title:'Demo bridge',state:'loaded'}]
   if(message.type==='lovelace/config')return config
   if(message.type==='history/history_during_period')return {[message.entity_ids[0]]:Array.from({length:80},(_,i)=>({s:(0.9+Math.sin(i/6)*.23+Math.sin(i*.85)*.06+(i>18&&i<34?.56:i>55?.38:0)).toFixed(2)}))}
   if(message.type==='logbook/get_events')return [{when:Date.now()/1000,name:'Kitchen lights',state:'On'}]
   if(message.type==='todo/item/list')return {items}
   throw new Error('Unknown request')
 },
 async subscribeMessage(cb,message){window.calls.push(message.type);queueMicrotask(()=>cb({value:{}}));return ()=>{}},
 async subscribeEvents(){return ()=>{}}
}
main.hass={
  config:{location_name:'Willow House',components:['hassio','backup','tag','assist_pipeline'],version:'2026.11',time_zone:'America/New_York'},themes:{darkMode:location.hash==='#dark'},
  states,panels,areas,entities,devices,user:{id:'sample',name:'Alex Morgan',is_admin:!params.has('member')},connected:true,connection,
  async callApi(){return [{summary:'Brunch',start:{dateTime:new Date(Date.now()+3600000).toISOString()}}]},
  async callService(domain,service,data,{entity_id}){
    window.calls.push([domain,service,entity_id])
    if(service==='add_item')items=[...items,{uid:String(items.length),summary:data.item,status:'needs_action'}]
    else if(service==='update_item')items=items.map(i=>i.uid===data.item?{...i,status:data.status}:i)
    else states[entity_id]={...states[entity_id],state:service==='turn_on'?'on':'off'}
    main.hass={...main.hass,states:{...states}}
  }
}
main.addEventListener('hass-show-notifications',()=>window.calls.push('notifications'))
main.addEventListener('hass-more-info',e=>window.calls.push(e.detail.entityId))
if(params.has('opt-in'))await import('/custom_components/home_reactor/www/home-reactor.js')
else if(import.meta.env?.DEV)await import('/renderer/bootstrap.ts?default=all')
else await import('/custom_components/home_reactor/www/home-reactor.js?default=all')

