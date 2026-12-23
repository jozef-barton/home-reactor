import {useState} from 'react'
import {Blocks,BookOpen,ChevronRight,DatabaseBackup,Mic,RefreshCw,Tag,type LucideIcon} from 'lucide-react'
import {State,useLoad,ws,type HomeAssistant,type PageProps} from './api'
import {Dialog,Heading,Original,Search,Section,Segments} from './components'

type Fact=[label:string,value:string]
type Item={name:string;subtitle:string;status:string;facts:Fact[];filters:string[];order?:number}
type Result={items:Item[];overview?:Fact[];warning?:string}
type Definition={title:string;noun:string;icon:LucideIcon;filters:string[];load:(h:HomeAssistant)=>Promise<Result>}
type RecordData=Record<string,unknown>

// Keep only the display fields from these index responses. Never request options, backup
// configuration, audio, run traces, download URLs or an individual item's contents.
function record(input:unknown):RecordData {
  if (!input || typeof input!=='object' || Array.isArray(input)) throw Error('Unexpected index response')
  return input as RecordData
}
function list(input:unknown):RecordData[] {
  if (!Array.isArray(input)) throw Error('Unexpected list response')
  return input.map(record)
}
const text=(input:unknown)=>typeof input==='string'?input.trim():''
const join=(...parts:string[])=>parts.filter(Boolean).join(' · ')
const lengthOf=(input:unknown)=>Array.isArray(input)?input.length:0
const timestamp=(input:unknown)=>Date.parse(text(input))||0
function date(input:unknown,h:HomeAssistant) {
  if(!timestamp(input))return 'Not reported'
  return new Date(timestamp(input)).toLocaleString(undefined,{timeZone:h.config.time_zone,dateStyle:'medium',timeStyle:'short'})
}

async function apps(h:HomeAssistant):Promise<Result> {
  // The supervisor's collection endpoint returns installed app metadata only.
  const data=record(await ws(h,'supervisor/api',{endpoint:'/addons',method:'get'}))
  const states:Record<string,string>={started:'Running',stopped:'Stopped',startup:'Starting',error:'Needs attention'}
  return {items:list(data.addons).filter(a=>a.system_managed!==true).map(a=>{
    const state=states[text(a.state)]||'Unknown'
    const update=a.update_available===true
    const version=text(a.version)
    const facts:Fact[]=[['Status',state],['Installed version',version||'Not reported']]
    if(update)facts.push(['Available version',text(a.version_latest)||'Update available'])
    if(text(a.stage))facts.push(['Release channel',text(a.stage)])
    return {name:text(a.name)||'Unnamed app',subtitle:join(version,update?'Update available':''),status:state,
      filters:[state,...(update?['Updates']:[])],facts}
  })}
}

async function backups(h:HomeAssistant):Promise<Result> {
  const data=record(await ws(h,'backup/info'))
  const overview:Fact[]=[]
  if(timestamp(data.last_completed_automatic_backup))overview.push(['Last automatic backup',date(data.last_completed_automatic_backup,h)])
  if(timestamp(data.next_automatic_backup))overview.push(['Next automatic backup',date(data.next_automatic_backup,h)])
  const warning=data.agent_errors&&Object.keys(record(data.agent_errors)).length?
    'Some backup locations didn’t respond. The list may be incomplete.':undefined
  const items=list(data.backups).map(b=>{
    const copies=Object.values(record(b.agents||{})).map(record)
    const failed=lengthOf(b.failed_agent_ids)+lengthOf(b.failed_addons)+lengthOf(b.failed_folders)
    const facts:Fact[]=[['Created',date(b.date,h)],['Locations',String(copies.length)]]
    if(copies.length&&copies.every(c=>typeof c.protected==='boolean')){
      facts.push(['Encrypted copies',copies.filter(c=>c.protected).length+' of '+copies.length])
    }
    if(text(b.homeassistant_version))facts.push(['Home Assistant version',text(b.homeassistant_version)])
    if(failed)facts.push(['Failed locations or items',String(failed)])
    const automatic=b.with_automatic_settings===true
    if(typeof b.with_automatic_settings==='boolean')facts.push(['Automatic settings',automatic?'Yes':'No'])
    return {name:text(b.name)||'Backup',subtitle:date(b.date,h),order:timestamp(b.date),
      status:failed?'Needs attention':copies.length===1?'1 location':copies.length+' locations',
      filters:[...(automatic?['Automatic settings']:[]),...(failed?['Needs attention']:[])],facts}
  })
  return {items,overview,warning}
}

async function tags(h:HomeAssistant):Promise<Result> {
  const data=list(await ws(h,'tag/list'))
  return {items:data.map(t=>{
    const scanned=timestamp(t.last_scanned)
    const device=h.devices?.[text(t.device_id)]
    const facts:Fact[]=[['Last scan',scanned?date(t.last_scanned,h):'No scan recorded']]
    const deviceName=device?.name_by_user||device?.name
    if(deviceName)facts.push(['Last scanned by',deviceName])
    // A tag ID may itself trigger an automation. Leave its value and QR code in HA.
    return {name:text(t.name)||'Unnamed tag',subtitle:scanned?'Last scan '+date(t.last_scanned,h):'No scan recorded',
      status:'',order:scanned,filters:[scanned?'Scanned':'Unscanned'],facts}
  })}
}

async function blueprints(h:HomeAssistant):Promise<Result> {
  const domains=['automation','script']
  const results=await Promise.allSettled(domains.map(async domain=>{
    const data=record(await ws(h,'blueprint/list',{domain}))
    const kind=domain==='automation'?'Automation':'Script'
    return Object.values(data).map(value=>{
      const item=record(value)
      const meta=record(item.metadata||{})
      const facts:Fact[]=[['Type',kind]]
      const author=text(meta.author)
      const minimum=meta.homeassistant&&text(record(meta.homeassistant).min_version)
      if(author)facts.push(['Author',author])
      if(typeof minimum==='string'&&minimum)facts.push(['Minimum Home Assistant version',minimum])
      if(item.error)facts.push(['Status','Open the original list to check this blueprint.'])
      return {name:text(meta.name)||'Unnamed blueprint',subtitle:join(kind,author),
        status:item.error?'Needs attention':'',filters:[kind],facts}
    })
  }))
  if(results.every(r=>r.status==='rejected'))throw Error('Blueprint list unavailable')
  const missing=results.findIndex(r=>r.status==='rejected')
  return {items:results.flatMap(r=>r.status==='fulfilled'?r.value:[]),
    warning:missing>=0?'Couldn’t load '+domains[missing]+' blueprints. Try refreshing the list.':undefined}
}

function language(code:string) {
  if(!code)return 'Not reported'
  try{return new Intl.DisplayNames(undefined,{type:'language'}).of(code.replaceAll('_','-'))||code}
  catch{return code}
}
async function voice(h:HomeAssistant):Promise<Result> {
  const data=record(await ws(h,'assist_pipeline/pipeline/list'))
  return {items:list(data.pipelines).map(p=>{
    const preferred=!!p.id&&p.id===data.preferred_pipeline
    const lang=language(text(p.language))
    const facts:Fact[]=[['Language',lang],['Preferred assistant',preferred?'Yes':'No']]
    if('stt_engine' in p)facts.push(['Speech to text',p.stt_engine?'Configured':'Off'])
    if('tts_engine' in p)facts.push(['Text to speech',p.tts_engine?'Configured':'Off'])
    if(typeof p.prefer_local_intents==='boolean')facts.push(['Prefer local commands',p.prefer_local_intents?'Yes':'No'])
    return {name:text(p.name)||'Unnamed assistant',subtitle:lang,status:preferred?'Preferred':'',order:Number(preferred),
      filters:[preferred?'Preferred':'Other'],facts}
  })}
}

const catalogs:Record<string,Definition>={
  apps:{title:'Apps',noun:'App',icon:Blocks,filters:['Running','Stopped','Updates'],load:apps},
  backup:{title:'Backups',noun:'Backup',icon:DatabaseBackup,filters:['Automatic settings','Needs attention'],load:backups},
  tags:{title:'Tags',noun:'Tag',icon:Tag,filters:['Scanned','Unscanned'],load:tags},
  blueprint:{title:'Blueprints',noun:'Blueprint',icon:BookOpen,filters:['Automation','Script'],load:blueprints},
  'voice-assistants':{title:'Voice assistants',noun:'Assistant',icon:Mic,filters:['Preferred','Other'],load:voice}
}
export const catalogRoutes:string[]=Object.keys(catalogs)

// HA resolves some settings roots to a default tab. Match just those indexes.
// Sibling tabs, individual records and setup flows still belong to Home Assistant.
const indexPaths=new Map([
  ['/config/apps/installed','apps'],
  ['/config/backup/overview','backup'],
  ['/config/voice-assistants/assistants','voice-assistants']
])
export function catalogRoute(path:string) {
  return indexPaths.get(path)??catalogRoutes.find(r=>path==='/config/'+r||path==='/config/'+r+'/dashboard')
}

function Facts({facts}:{facts:Fact[]}) {
  return <div>{facts.map(([name,value])=><div className="item row" key={name}>
    <span className="grow">{name}</span><span className="value">{value}</span>
  </div>)}</div>
}

function Index({h,definition,route}:{h:HomeAssistant;definition:Definition;route:string}) {
  const {title,noun,icon:Glyph,filters,load}=definition
  const [q,search]=useState(''),[filter,choose]=useState('All'),[limit,setLimit]=useState(30)
  const [selected,select]=useState<Item|null>(null)
  const result=useLoad<Result>(route+'/'+h.user.id+'/'+h.connected,async()=>{
    const data=await load(h)
    data.items.sort((a,b)=>(b.order||0)-(a.order||0)||a.name.localeCompare(b.name))
    return data
  })
  const label='Manage '+title.toLowerCase()
  const reset=()=>{search('');choose('All');setLimit(30)}
  return <div className="narrow stack">
    <Heading title={title}><Original label={label}/></Heading>
    <State result={result}>{({items,overview,warning})=>{
      const term=q.toLowerCase().trim()
      const shown=items.filter(item=>(filter==='All'||item.filters.includes(filter))&&
        join(item.name,item.subtitle,item.status).toLowerCase().includes(term))
      return <>
        {warning&&<p role="status" className="warning">{warning}</p>}
        {!!overview?.length&&<Section title="Automatic backups"><Facts facts={overview}/></Section>}
        {!!items.length&&<div className="toolbar">
          <Search value={q} label={'Search '+title.toLowerCase()} onChange={s=>{search(s);setLimit(30)}}/>
          <Segments label={noun+' filter'} current={filter} values={['All',...filters]} choose={s=>{choose(s);setLimit(30)}}/>
        </div>}
        <div className="between">
          <small role="status">{shown.length===items.length?items.length:shown.length+' of '+items.length} {items.length===1?noun.toLowerCase():title.toLowerCase()}</small>
          <button className="link" onClick={result.retry}><RefreshCw aria-hidden/>Refresh</button>
        </div>
        <Section>
          {shown.slice(0,limit).map((item,i)=><button key={i} className="rowMain item" aria-haspopup="dialog" onClick={()=>select(item)}>
            <span className="symbol"><Glyph aria-hidden/></span>
            <span className="grow"><strong>{item.name}</strong>{item.subtitle&&<small>{item.subtitle}</small>}</span>
            {item.status&&<span className="value">{item.status}</span>}<ChevronRight aria-hidden/>
          </button>)}
          {!shown.length&&<div className="empty">{items.length?<><p>No matches. Try another search or filter.</p>
            <button className="link" onClick={reset}>Clear filters</button></>:<p>{warning?'No entries to show.':'No '+title.toLowerCase()+' yet.'}</p>}</div>}
          {shown.length>limit&&<button className="link" onClick={()=>setLimit(limit+30)}>Show more ({shown.length-limit})</button>}
        </Section>
        {selected&&items.includes(selected)&&<Dialog drawer title={noun+' details'} close={()=>select(null)}>
          <strong>{selected.name}</strong>
          <Facts facts={selected.facts}/>
          <Original label={label}/>
        </Dialog>}
      </>
    }}</State>
  </div>
}

export function Catalog({hass,path}:PageProps) {
  const route=catalogRoute(path)
  if(!hass.user.is_admin||!route)return <Original/>
  return <Index key={route} h={hass} route={route} definition={catalogs[route]}/>
}
