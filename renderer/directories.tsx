import { useMemo, useState } from 'react'
import { ArrowUpRight, Boxes, ChevronRight, Cpu, House, RefreshCw } from 'lucide-react'
import { display, locationOf, nameOf, State, useLoad, words, ws, type Entity, type HomeAssistant, type PageProps } from './api'
import { Dialog, Heading, Icon, Original, Search, Section, Segments } from './components'

type Kind = 'devices' | 'integrations' | 'areas'
type Device = NonNullable<HomeAssistant['devices']>[string] & {
  manufacturer?:string; model?:string; config_entries?:string[]; disabled_by?:string|null
}
type Metadata = NonNullable<HomeAssistant['entities']>[string] & {
  platform?:string; config_entry_id?:string
}
type Entry = { entry_id:string; domain:string; title:string; state:string; disabled_by?:string|null }
type Row = {
  id:string; name:string; subtitle:string
  devices:Map<string,string>; entries:Entry[]; entities:Entity[]
  disabled?:boolean; unassigned?:boolean
}

const pages = {
  devices: {title:'Devices', noun:'device', icon:Cpu, filters:['All','No area','Unavailable'], manage:'Manage devices'},
  integrations: {title:'Integrations', noun:'integration', icon:Boxes, filters:['All','Needs attention','Disabled'], manage:'Manage integrations'},
  areas: {title:'Areas', noun:'area', icon:House, filters:['All','With devices','Empty'], manage:'Manage areas, labels & zones'},
}
const count = (n:number, noun:string) => n+' '+(n===1?noun:noun==='entity'?'entities':noun+'s')
const join = (...details:(string|undefined)[]) => details.filter(Boolean).join(' · ')
const byName = (a:Row,b:Row) => a.name.localeCompare(b.name)
const deviceName = (device:Device) => device.name_by_user || device.name || device.model || 'Unnamed device'
const deviceUrl = (id:string) => '/config/devices/device/'+encodeURIComponent(id)+'?home_reactor=off'
const status:Record<string,string> = {
  loaded:'Loaded', setup_retry:'Retrying setup', setup_error:'Setup failed', migration_error:'Migration failed',
  failed_unload:'Couldn’t unload', not_loaded:'Not loaded', setup_in_progress:'Setting up', unload_in_progress:'Unloading'
}
const disabled = (e:Entry) => !!e.disabled_by
const needsHelp = (e:Entry) => !disabled(e) && ['setup_error','setup_retry','migration_error','failed_unload','failed_load'].includes(e.state)
const offline = (e:Entity) => e.state==='unavailable'
const empty = (row:Row) => !row.devices.size && !row.entities.length

// Join the registries once, without making a request per device. Entity-specific area overrides
// take precedence. A shared hub can belong to several integrations, so don't guess the platform.
function index(h:HomeAssistant, kind:Kind, entries:Entry[]) {
  const rows = new Map<string,Row>()
  const domains = new Map<string,string>()
  const add = (id:string,name:string,subtitle=''):Row => {
    const row = {id,name,subtitle,devices:new Map<string,string>(),entries:[],entities:[]}
    rows.set(id,row)
    return row
  }
  if (kind==='areas') {
    for (const area of Object.values(h.areas||{})) add(area.area_id,area.name)
  }
  if (kind==='integrations') {
    for (const entry of entries) {
      const title = h.localize?.('component.'+entry.domain+'.title') || words(entry.domain)
      const row = rows.get(entry.domain) || add(entry.domain,title)
      row.entries.push(entry)
      domains.set(entry.entry_id,entry.domain)
    }
    for (const row of rows.values()) {
      const names = row.entries.map(e=>e.title).filter(Boolean)
      row.subtitle = names.length>2 ? names.slice(0,2).join(', ')+' +'+(names.length-2) : names.join(', ')
      if (row.subtitle===row.name) row.subtitle=''
    }
  }
  for (const [id,device] of Object.entries<Device>(h.devices||{})) {
    const name = deviceName(device)
    if (kind==='devices') {
      const area = device.area_id && h.areas?.[device.area_id]?.name
      const row = add(id,name,join(area||'No area',device.manufacturer,device.model!==name?device.model:undefined))
      row.disabled=!!device.disabled_by
      row.unassigned=!area
    } else if (kind==='areas') {
      if (device.area_id) rows.get(device.area_id)?.devices.set(id,name)
    } else {
      for (const key of device.config_entries||[]) {
        const domain=domains.get(key)
        if (domain) rows.get(domain)?.devices.set(id,name)
      }
    }
  }
  for (const e of Object.values(h.states)) {
    const meta:Metadata|undefined = h.entities?.[e.entity_id]
    if (!meta || meta.hidden || h.summaryHidden?.has(e.entity_id)) continue
    const platform = meta.config_entry_id && domains.get(meta.config_entry_id)
    const id = kind==='areas' ? locationOf(h,e) : kind==='devices' ? meta.device_id : platform || meta.platform
    const row = id && rows.get(id)
    if (!row) continue
    row.entities.push(e)
    if (kind==='integrations' && meta.device_id) {
      const device=h.devices?.[meta.device_id]
      if (device) row.devices.set(meta.device_id,deviceName(device))
    }
  }
  return [...rows.values()].sort(byName)
}

function matches(row:Row,filter:string) {
  switch (filter) {
    case 'Needs attention': return row.entries.some(needsHelp)
    case 'Disabled': return row.entries.some(disabled)
    case 'Unavailable': return row.entities.some(offline)
    case 'No area': return row.unassigned
    case 'With devices': return row.devices.size>0
    case 'Empty': return empty(row)
    default: return true
  }
}
function summary(row:Row,kind:Kind) {
  const unavailable=row.entities.filter(offline).length
  const issue=row.entries.some(needsHelp)?'Needs attention':row.entries.length&&row.entries.every(disabled)?'Disabled':undefined
  return join(row.subtitle,kind!=='devices'?count(row.devices.size,'device'):undefined,count(row.entities.length,'entity'),
    row.disabled?'Disabled':issue, unavailable?unavailable+' unavailable':undefined)
}

function Details({row,kind,page,close}:{row:Row;kind:Kind;page:PageProps;close:()=>void}) {
  const [term,search]=useState('')
  const [limit,setLimit]=useState(20)
  const label=pages[kind].noun
  const url=kind==='devices' ? deviceUrl(row.id) : '/config/'+kind+'/'+label+'/'+encodeURIComponent(row.id)+'?home_reactor=off'
  const go=(path:string)=>{close();page.navigate(path)}
  const q=term.trim().toLocaleLowerCase()
  const matchesTerm=(value:string)=>value.toLocaleLowerCase().includes(q)
  const devices=[...row.devices].filter(([,name])=>matchesTerm(name)).sort((a,b)=>a[1].localeCompare(b[1]))
  const entities=row.entities.filter(e=>matchesTerm(nameOf(e))||matchesTerm(e.entity_id))
  const entries=row.entries.filter(e=>matchesTerm(e.title))
  const total=entries.length+devices.length+entities.length
  const open=(id:string)=>{
    close()
    // Release the modal's focus trap before Home Assistant opens its own dialog.
    requestAnimationFrame(()=>page.moreInfo(id))
  }
  return <Dialog drawer title={words(label)+' details'} close={close}>
    <div><strong>{row.name}</strong><small>{summary(row,kind)}</small></div>
    <button className="primary" onClick={()=>go(url)}>Manage {label}<ArrowUpRight aria-hidden/></button>
    {row.entries.length+row.devices.size+row.entities.length>7&&<Search label="Search details" value={term} onChange={s=>{search(s);setLimit(20)}}/>}
    {!!entries.length&&<div><h3>Configuration entries</h3>{entries.slice(0,limit).map(e=>
      <div className="row item" key={e.entry_id}><strong className="grow">{e.title||row.name}</strong>
        <small className={!disabled(e)&&e.state==='loaded'?'positive':''}>{disabled(e)?'Disabled':status[e.state]||words(e.state||'unknown')}</small></div>)}</div>}
    {!!devices.length&&<div><h3>Devices</h3>{devices.slice(0,limit).map(([id,name])=>
      <button key={id} className="rowMain item" onClick={()=>go(deviceUrl(id))}>
        <Cpu aria-hidden/><span className="grow">{name}</span><ArrowUpRight aria-hidden/>
      </button>)}</div>}
    {!!entities.length&&<div><h3>Entities</h3>{entities.slice(0,limit).map(e=>
      <button className="rowMain item" key={e.entity_id} onClick={()=>open(e.entity_id)}>
        <Icon item={e}/><span className="grow"><strong>{nameOf(e)}</strong><small>{e.entity_id}</small></span>
        <span className="value">{display(e,page.hass)}</span><ChevronRight aria-hidden/>
      </button>)}</div>}
    {!total&&<p className="empty">{q?'Nothing matches this search.':'No visible devices or entities here yet.'}</p>}
    {Math.max(devices.length,entries.length,entities.length)>limit&&<button className="link" onClick={()=>setLimit(limit+20)}>Show more</button>}
  </Dialog>
}

const noEntries:Entry[]=[]
function Browser({page,kind,entries=noEntries,refresh}:{page:PageProps;kind:Kind;entries?:Entry[];refresh?:()=>void}) {
  const h=page.hass
  const [q,search]=useState(''),[selected,select]=useState(''),[filter,setFilter]=useState('All'),[limit,setLimit]=useState(30)
  const {title,noun,icon:Glyph,filters}=pages[kind]
  const list=useMemo(()=>index(h,kind,entries),[h.devices,h.entities,h.areas,h.states,h.summaryHidden,h.localize,kind,entries])
  const term=q.trim().toLocaleLowerCase()
  const shown=list.filter(row=>matches(row,filter)&&(!term||join(row.name,row.subtitle,...row.entries.map(e=>e.title)).toLocaleLowerCase().includes(term)))
  const current=list.find(row=>row.id===selected)
  const clear=()=>{search('');setFilter('All');setLimit(30)}
  return <>
    <div className="toolbar">
      <Search label={'Search '+title.toLowerCase()} value={q} onChange={s=>{search(s);setLimit(30)}}/>
      <Segments label={words(noun)+' filter'} current={filter} values={filters} choose={s=>{setFilter(s);setLimit(30)}}/>
    </div>
    <div className="between">
      <small role="status">{shown.length===list.length?count(list.length,noun):shown.length+' of '+count(list.length,noun)}</small>
      {refresh&&<button className="link" onClick={refresh}><RefreshCw aria-hidden/>Refresh</button>}
    </div>
    {shown.length?<div className={kind==='devices'?'card':'importGrid'}>
      {shown.slice(0,limit).map(row=><button key={row.id} className={kind==='devices'?'rowMain item':'card room'}
        aria-haspopup="dialog" onClick={()=>select(row.id)}>
        <span className="symbol"><Glyph aria-hidden/></span>
        <span className="grow"><strong>{row.name}</strong><small>{summary(row,kind)}</small></span>
        <ChevronRight aria-hidden/>
      </button>)}
    </div>:<Section><div className="empty">{list.length?<><p>No matches for this search or filter.</p><button className="link" onClick={clear}>Clear filters</button></>:<p>No {title.toLowerCase()} to show yet.</p>}</div></Section>}
    {shown.length>limit&&<button className="outline" onClick={()=>setLimit(limit+30)}>Show more ({shown.length-limit})</button>}
    {current&&<Details row={current} kind={kind} page={page} close={()=>select('')}/>}
  </>
}

function Integrations({page}:{page:PageProps}) {
  const h=page.hass
  // Configuration entries aren't part of hass.config.components. Read just the list on
  // opening this page, reconnect or explicit refresh. Never request entry options or secrets.
  const result=useLoad<Entry[]>(h.user.id+':'+h.connected,async()=>{
    const data:unknown=await ws(h,'config_entries/get')
    if (!Array.isArray(data)) throw Error('Missing configuration entries')
    return data.filter(e=>e?.entry_id && e.domain).map(({entry_id,domain,title,state,disabled_by})=>
      ({entry_id,domain,title:title||'',state,disabled_by}))
  })
  return <State result={result}>{entries=><Browser page={page} kind="integrations" entries={entries} refresh={result.retry}/>}</State>
}

export function Directory(page:PageProps) {
  const kind=page.path.split('/')[2]
  if (!page.hass.user.is_admin || (kind!=='devices'&&kind!=='areas'&&kind!=='integrations')) return <Original/>
  const {title,manage}=pages[kind]
  return <div className="stack narrow">
    <Heading title={title}><Original label={manage}/></Heading>
    {kind==='integrations'?<Integrations page={page}/>:page.hass[kind]?
      <Browser kind={kind} page={page}/>:<Section><p>This directory is unavailable. Open the original settings to manage it.</p></Section>}
  </div>
}
