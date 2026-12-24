import {actions, canToggle, gestures, info, only, record, service, type Actions, type Command, type Fields} from './actions'
export {bindGestures,type Actions,type Command,type Dispatch} from './actions'

export type States = Record<string,{state:string; attributes?:Fields; last_updated?:string}>
export type Bindings = {states:States; format?:(id:string)=>string; shoppingList?:string; connected?:boolean}
export type Reading = {
  id:string; name:string; text:string; state:string; online:boolean; icon:string
  actions:Actions; toggle?:Command
}
export type Control = {label:string; command:Command}
export type Scale = {value:number; min:number; max:number; tone?:'green'|'yellow'|'red'}
export type Block = {level:number; parts:{text:string; bold:boolean}[]}
export type ForecastType = 'daily'|'hourly'|'twice_daily'
export type Detail =
  | {kind:'history'; hours:number; unit:string}
  | {kind:'forecast'; period:ForecastType; unit:string}
  | {kind:'tasks'; canAdd:boolean; canEdit:boolean; revision:string}
export type Model = {
  type:string; title?:string; rows:Reading[]; controls:Control[]
  image?:string; blocks?:Block[]; scale?:Scale; detail?:Detail; subtitle?:string
  columns?:number; headerToggle?:Extract<Command,{kind:'service'}>; actions?:Actions
}

const layout = ['type','grid_options','view_layout','visibility','disabled']
const CREATE_ITEM=1, UPDATE_ITEM=4
const entityFields = ['entity','name',...gestures]
const text = (v:unknown) => typeof v==='string' ? v : ''
const number = (v:unknown):v is number => typeof v==='number' && Number.isFinite(v)
const localImage = (v:unknown):v is string => typeof v==='string' && /^\/(local|api\/image\/serve)\//.test(v) &&
  !/[\\\s{}]|(?:^|\/)\.\.(?:\/|$)/.test(v)

// This deliberately small Markdown subset creates text nodes only. Let HA
// handle templates, HTML, links, code, lists and other rich formatting.
function markdown(content:unknown):Block[]|undefined {
  if (typeof content!=='string' || /[<>`[\]{}_|~\\]|^\s*(?:[-+*] |\d+\. |#{4}|---)/m.test(content)) return
  const blocks:Block[]=[]
  for (const line of content.split(/\r?\n/)) {
    const prefix=line.match(/^(#{1,3}) /)?.[1] || ''
    const parts=line.slice(prefix?prefix.length+1:0).split('**')
    if (parts.length%2===0 || parts.some(p=>p.includes('*'))) return
    blocks.push({level:prefix.length,parts:parts.map((text,i)=>({text,bold:i%2===1}))})
  }
  return blocks
}

function reading(c:Fields, b:Bindings, type:string):Reading|undefined {
  const id=text(c.entity)
  const entity=b.states[id]
  if (!entity || !/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(id) || typeof entity.state!=='string' || (c.name!==undefined && typeof c.name!=='string')) return
  const {state,attributes:a={}}=entity
  const name=text(c.name)||text(a.friendly_name)||id.split('.')[1].replaceAll('_',' ')
  const online=b.connected!==false && !['unknown','unavailable'].includes(state)
  const toggle=canToggle(id)
  const button=type==='button'
  const defaults:Actions=button && toggle ? {tap:service(id,'toggle'),hold:info(id)} : {tap:info(id)}
  const bound=actions(c,id,defaults)
  if (!bound) return
  const value=b.format?.(id) ?? [state,text(a.unit_of_measurement)].filter(Boolean).join(' ')
  if (typeof value!=='string') return
  const separateSwitch=toggle && ['tile','entities','light'].includes(type) && !gestures.some(key=>key in c)
  return {
    id,name,state,online,actions:bound,icon:text(a.device_class)||id.split('.')[0],
    text:b.connected===false?'Offline':value,
    toggle:separateSwitch?service(id,state==='on'?'turn_off':'turn_on'):undefined
  }
}

function scale(c:Fields, state:string):Scale|undefined {
  const value=Number(state), min=c.min??0, max=c.max??100
  if (!state.trim() || !number(value) || !number(min) || !number(max) || min>=max) return
  const result:Scale={min,max,value}
  if (c.severity!==undefined) {
    if (!record(c.severity) || !only(c.severity,['green','yellow','red'])) return
    let threshold=-Infinity
    for (const tone of ['green','yellow','red'] as const) {
      const limit=c.severity[tone]
      if (limit===undefined) continue
      if (!number(limit)) return
      if (limit<=value && limit>threshold) {result.tone=tone;threshold=limit}
    }
  }
  return result
}

// Reject unhandled options instead of partially applying a configuration.
// Both the compatibility inventory and the live importer use this decision.
export function interpret(c:Fields, b:Bindings):Model|undefined {
  if (!record(c)) return
  const type=text(c.type)
  if (c.title!==undefined && typeof c.title!=='string') return
  const m:Model={type,title:text(c.title),rows:[],controls:[]}
  const fits=(...fields:string[])=>only(c,[...layout,...fields])
  if (type==='heading' && fits('heading','heading_style',...gestures) && typeof c.heading==='string' &&
      (c.heading_style===undefined || c.heading_style==='title' || c.heading_style==='subtitle')) {
    const bound=actions(c,'',{})
    if (bound) return {...m,title:c.heading,actions:bound}
    return
  }
  if (type==='markdown' && fits('title','content',...gestures)) {
    const blocks=markdown(c.content), bound=actions(c,'',{})
    if (blocks && bound) return {...m,blocks,actions:bound}
    return
  }
  if (type==='picture' || type==='picture-glance' || type==='picture-entity') {
    if (!localImage(c.image)) return
    m.image=c.image
    if (type!=='picture-entity') {
      const bound=actions(c,'',{})
      if (!bound) return
      m.actions=bound
      if (type==='picture') return fits('image','title',...gestures)?m:undefined
    }
  }
  if (['entities','glance','picture-glance'].includes(type)) {
    const fields=type==='entities'?['show_header_toggle']:type==='glance'?['columns']:['image',...gestures]
    if (!fits('title','entities',...fields) || !Array.isArray(c.entities) || !c.entities.length) return
    if (c.show_header_toggle!==undefined && typeof c.show_header_toggle!=='boolean') return
    if (c.columns!==undefined) {
      if (!number(c.columns) || !Number.isInteger(c.columns) || c.columns<1 || c.columns>12) return
      m.columns=c.columns
    }
    for (const row of c.entities) {
      const spec=typeof row==='string'?{entity:row}:row
      if (!record(spec) || !only(spec,entityFields)) return
      const item=reading(spec,b,type)
      if (!item) return
      if (type==='entities' && !canToggle(item.id) &&
          !/^(sensor|binary_sensor|person|device_tracker|weather|sun|zone)\./.test(item.id)) return
      m.rows.push(item)
    }
    if (type==='entities' && c.show_header_toggle!==false) {
      const targets=m.rows.filter(r=>r.toggle && r.online)
      if (targets.length) m.headerToggle={kind:'service',domain:'homeassistant',
        service:targets.some(r=>r.state==='on')?'turn_off':'turn_on',target:{entity_id:targets.map(r=>r.id)}}
    }
    return m
  }

  const options:Record<string,string[]>={
    tile:[], entity:[], button:['title','show_state'], gauge:['min','max','severity'],
    sensor:['graph','hours_to_show'], light:[], 'media-control':[], thermostat:[],
    'weather-forecast':['forecast_type','show_forecast'], 'picture-entity':['image'],
    'todo-list':['title'], 'shopping-list':['title']
  }
  if (!Object.hasOwn(options,type) || !fits(...entityFields,...options[type])) return
  if (['show_state','show_forecast'].some(key=>key in c && typeof c[key]!=='boolean')) return
  if (type==='shopping-list' && (!b.shoppingList || 'entity' in c)) return
  const row=reading(type==='shopping-list'?{...c,entity:b.shoppingList}:c,b,type)
  if (!row) return
  m.rows.push(row)
  const {id,state}=row
  const entity=b.states[id], a=entity.attributes??{}
  const features=Number(a.supported_features)||0
  const add=(label:string, name:string, data?:Fields)=>m.controls.push({label,command:service(id,name,data)})
  switch (type) {
    case 'button':
      if (c.show_state!==true) row.text=''
      break
    case 'gauge':
      m.scale=scale(c,state)
      if (!m.scale && row.online) return
      break
    case 'sensor':
      if (!id.startsWith('sensor.') || (c.graph!==undefined && !['none','line'].includes(text(c.graph)))) return
      if (c.graph==='line') {
        const hours=c.hours_to_show??24
        if (!number(hours) || hours<=0 || hours>744) return
        m.detail={kind:'history',hours,unit:text(a.unit_of_measurement)}
      }
      break
    case 'light':
      if (!id.startsWith('light.')) return
      if (number(a.brightness) && state==='on') {
        m.subtitle=`${Math.round(a.brightness/2.55)}%`
        for (const pct of [25,50,75,100]) add(`${pct}%`,'turn_on',{brightness_pct:pct})
      }
      break
    case 'thermostat': {
      if (!id.startsWith('climate.') || (features & 2 && !number(a.temperature))) return
      const target=a.temperature, step=number(a.target_temp_step)?a.target_temp_step:1
      m.subtitle=[number(a.current_temperature)?`Current ${a.current_temperature}°`:'',
        number(target)?`Target ${target}°`:''].filter(Boolean).join(' · ')
      if (number(target) && step>0 && number(a.min_temp) && number(a.max_temp)) {
        for (const delta of [-step,step]) {
          const temperature=Number((target+delta).toFixed(4))
          if (temperature>=a.min_temp && temperature<=a.max_temp) add(`${delta>0?'+':''}${delta}°`,'set_temperature',{temperature})
        }
      }
      if (Array.isArray(a.hvac_modes)) for (const mode of a.hvac_modes) {
        if (typeof mode==='string' && mode!==state) add(mode.replaceAll('_',' '),'set_hvac_mode',{hvac_mode:mode})
      }
      break
    }
    case 'media-control':
      if (!id.startsWith('media_player.')) return
      m.subtitle=[text(a.media_artist),text(a.media_title)].filter(Boolean).join(' · ')
      if (features&16) add('Previous','media_previous_track')
      if (state==='playing' && features&1) add('Pause','media_pause')
      else if (state!=='playing' && features&16384) add('Play','media_play')
      if (features&32) add('Next','media_next_track')
      if (features&1024) {add('Quieter','volume_down');add('Louder','volume_up')}
      if (state==='off' && features&128) add('Power on','turn_on')
      if (state!=='off' && features&256) add('Power off','turn_off')
      break
    case 'weather-forecast': {
      if (!id.startsWith('weather.')) return
      const unit=text(a.temperature_unit)
      if (number(a.temperature)) m.subtitle=`${a.temperature}${unit}`
      if (c.show_forecast!==false) {
        const period=c.forecast_type??'daily'
        if (period!=='daily' && period!=='hourly' && period!=='twice_daily') return
        m.detail={kind:'forecast',period,unit}
      }
      break
    }
    case 'todo-list':
    case 'shopping-list':
      if (!id.startsWith('todo.')) return
      m.detail={kind:'tasks',canAdd:!!(features&CREATE_ITEM),canEdit:!!(features&UPDATE_ITEM),revision:entity.last_updated||state}
      break
  }
  return m
}
