import { useMemo,useState } from 'react'
import {ArrowUpRight,BedDouble,CookingPot,DoorOpen,House, LampDesk, Sofa, Trees, Warehouse, Waves, ChevronRight, type LucideIcon} from 'lucide-react'
import { display, domain, locationOf, nameOf, navigate, online, usePage, useLoad, State, type Entity, type HomeAssistant, type PageProps } from './api'
import {dataFor} from './card-binding'
import {Dialog,EntityList,Heading,Icon,Search,Section,Segments,Trend} from './components'

export function entities(h:HomeAssistant) {
  return Object.values(h.states).filter(e=>!h.entities?.[e.entity_id]?.hidden&&!h.summaryHidden?.has(e.entity_id))
}
const byDomain=(list:Entity[],domains:string[])=>list.filter(e=>domains.includes(domain(e)))
const typeGroups:Record<string,string[]>={
  light:['light'], climate:['climate','fan','humidifier','water_heater'],
  security:['alarm_control_panel','lock','camera','cover','siren'], maintenance:['update'],
  'media-browser':['media_player','remote'], map:['person','device_tracker','zone'],
  automation:['automation'],scene:['scene'],script:['script'],person:['person'],entities:[],helpers:['input_boolean','input_text','input_datetime','input_button','input_number','input_select','timer','counter','schedule','group']
}
const openSensors=['door','garage_door','window','opening']
const security=(list:Entity[])=>list.filter(e=>typeGroups.security.includes(domain(e))||(domain(e)==='binary_sensor'&&[...openSensors,'motion','moisture','smoke','gas'].includes(e.attributes.device_class)))
const readable=(e:Entity)=>['sensor','binary_sensor','person','climate','fan','cover','camera','media_player','light','switch','lock','alarm_control_panel','vacuum','weather','remote','water_heater','humidifier','scene','script','input_boolean'].includes(domain(e))
const roomGlyph=(label:string):LucideIcon=>{
  for (const [term,glyph] of [[/living|lounge|family|den/i,Sofa],[/kitchen|din/i,CookingPot],[/bed|nursery|guest/i,BedDouble],[/office|study|work/i,LampDesk],[/yard|patio|garden|out|porch/i,Trees],[/garage|shed/i,Warehouse],[/bath|pool/i,Waves],[/hall|entrance/i,DoorOpen]] as const) if(term.test(label))return glyph
  return House
}
export function HistoryChart({entity,period=6}:{entity:Entity;period?:number}){
  const {hass:h}=usePage()
  const id=entity.entity_id
  const load=useLoad(id+':'+period,()=>dataFor(h).history(id,period),h.connection,{interval:120000,paused:h.connected===false})
  return <State result={load}>{data=><Trend values={data} unit={entity.attributes.unit_of_measurement} label={nameOf(entity)}/>}</State>
}
export function Home({hass:h,moreInfo}:PageProps){
  const [room,setRoom]=useState(''), [filter,setFilter]=useState('')
  const [all,setAll]=useState(false)
  const list=useMemo(()=>entities(h).filter(e=>!h.entities?.[e.entity_id]?.entity_category&&readable(e)),[h.states,h.entities,h.summaryHidden])
  const lights=byDomain(list,['light']), climate=byDomain(list,['climate','fan','humidifier','water_heater'])
  const people=byDomain(list,['person']), doors=security(list).filter(e=>['cover','lock'].includes(domain(e))||openSensors.includes(e.attributes.device_class))
  const opened=doors.filter(e=>['open','on','unlocked'].includes(e.state))
  const weather=byDomain(list,['weather']).find(online)
  const power=list.filter(e=>online(e)&&e.attributes.device_class==='power'&&Number.isFinite(Number(e.state)))
  const meter=power.find(e=>/house|home|main|total|grid|current consumption/i.test(nameOf(e)))||power[0]
  const summaries=[
    {title:'Lights',icon:'light',list:lights,value:lights.filter(e=>e.state==='on').length+' on'},
    {title:'Climate',icon:'climate',list:climate,value:climate.filter(e=>online(e)&&e.state!=='off').length+' active'},
    {title:'Doors & windows',icon:'lock',list:doors,value:opened.length?opened.length+' open or unlocked':doors.every(e=>e.state===({cover:'closed',lock:'locked',binary_sensor:'off'} as Record<string,string>)[domain(e)])?'All closed':'Check status'},
    {title:'People',icon:'person',list:people,value:people.filter(e=>e.state==='home').length+' at home'},
  ].filter(s=>s.list.length)
  const areas=useMemo(()=>{
    const grouped=new Map<string,Entity[]>()
    for(const item of list){
      const area=locationOf(h,item)
      if(!area)continue
      if(!grouped.has(area))grouped.set(area,[])
      grouped.get(area)!.push(item)
    }
    return Object.values(h.areas||{}).map(a=>({...a,items:grouped.get(a.area_id)||[]})).filter(a=>a.items.length)
      .sort((a,b)=>a.name.localeCompare(b.name))
  },[list,h.areas,h.entities,h.devices])
  const current=areas.find(a=>a.area_id===room)
  const subset=summaries.find(s=>filter===s.title)
  const controls=byDomain(list,['light','switch','climate','fan','input_boolean','cover','media_player','lock'])
  const recently=[...controls].sort((a,b)=>(b.last_changed||'').localeCompare(a.last_changed||'')).slice(0,6)
  const details=filter==='Controls'?controls:subset?.list||current?.items
  const now=new Date(), hour=now.getHours()
  const first=h.user.name?.split(' ')[0]
  return <>
    <Heading title={'Good '+(hour<12?'morning':hour<18?'afternoon':'evening')+(first?', '+first:'')} description={now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}>
      {weather&&<button className="weather" onClick={()=>moreInfo(weather.entity_id)}><Icon item="weather" size={24}/><span>{weather.attributes.temperature!=null?weather.attributes.temperature+'° · ':''}{display(weather,h)}</span></button>}
    </Heading>
    {!!summaries.length&&<div className="stats">{summaries.map(s=><button className="card stat" key={s.title} onClick={()=>setFilter(s.title)}>
      <span className="between"><span><Icon item={s.icon}/>{s.title}</span><ChevronRight/></span><strong>{s.value}</strong>
    </button>)}</div>}
    <div className="dashboard">
      <div className="stack">
        {!!areas.length&&<><div className="between"><h2>Rooms</h2>{areas.length>6&&<button className="link" onClick={()=>setAll(!all)}>{all?'Show fewer':'All '+areas.length+' rooms'}</button>}</div>
        <div className="rooms">{areas.slice(0,all?areas.length:6).map(a=>{
          const Glyph=roomGlyph(a.name),temp=a.items.find(e=>e.attributes.device_class==='temperature'&&online(e))
          const on=a.items.filter(e=>domain(e)==='light'&&e.state==='on').length
          return <button className="card room" key={a.area_id} onClick={()=>setRoom(a.area_id)}>
            <span className={'symbol '+(on?'active':'')}><Glyph size={21}/></span>
            <span className="grow"><strong>{a.name}</strong><small>{[temp&&display(temp,h),on?on+' light'+(on===1?'':'s')+' on':a.items.length+' devices'].filter(Boolean).join(' · ')}</small></span><ChevronRight/>
          </button>
        })}</div></>}
        <Section title={recently.length?'Recent controls':'Devices'} action={controls.length>6&&<button className="link" onClick={()=>setFilter('Controls')}>View all</button>}>
          <EntityList list={recently.length?recently:list} empty="Once you add devices in Settings, they’ll appear here."/>
        </Section>
      </div>
      <div className="stack">
        {meter&&<Section title="Power" action={<button className="icon" aria-label="Power details" onClick={()=>moreInfo(meter.entity_id)}><ArrowUpRight/></button>}>
          <strong className="reading">{display(meter,h)}</strong><small>{nameOf(meter)} · Last 6 hours</small><HistoryChart entity={meter}/>
        </Section>}
        {!!people.length&&<Section title="People">{people.map(e=><button className="rowMain person" key={e.entity_id} onClick={()=>moreInfo(e.entity_id)}>
          <span className="avatar">{nameOf(e).slice(0,1)}</span><strong className="grow">{nameOf(e)}</strong><span className={e.state==='home'?'positive':'muted'}>{display(e,h)}</span>
        </button>)}</Section>}
        {!!climate.length&&<Section title="Climate"><EntityList list={climate.slice(0,3)}/></Section>}
        {!meter&&!people.length&&!climate.length&&<Section title="At a glance"><EntityList list={byDomain(list,['sensor','weather']).slice(0,5)} empty="No readings yet."/></Section>}
      </div>
    </div>
    {details&&<Dialog drawer title={filter||current?.name||'Devices'} close={()=>{setRoom('');setFilter('')}}>
      <FilterList list={details} onInfo={id=>{setRoom('');setFilter('');requestAnimationFrame(()=>moreInfo(id))}}/>
    </Dialog>}
  </>
}
export function FilterList({list,onInfo}:{list:Entity[];onInfo?:(id:string)=>void}){
  const [q,setQ]=useState('')
  const shown=list.filter(e=>nameOf(e).toLowerCase().includes(q.toLowerCase()))
  return <>{list.length>7&&<Search value={q} onChange={setQ} label="Find a device"/>}<EntityList list={shown} onInfo={onInfo} empty={q?'No matching devices.':'No devices to show.'}/></>
}
export function Collection({panel,title,hass:h,path}:PageProps){
  const type=path.startsWith('/config/')?path.split('/')[2]:panel.component_name
  const [q,setQ]=useState(''),[filter,setFilter]=useState('All')
  const list=type==='entities'?Object.values(h.states):type==='security'?security(entities(h)):byDomain(entities(h),typeGroups[type]||[])
  const shown=list.filter(e=>nameOf(e).toLowerCase().includes(q.toLowerCase())&&
    (filter==='All'||(filter==='Offline'?!online(e):online(e)&&!['off','idle','standby','closed','locked','disarmed','not_home'].includes(e.state)))).sort((a,b)=>nameOf(a).localeCompare(nameOf(b)))
  const action:Record<string,string>={'media-browser':'Browse media',map:'View map',automation:'Manage automations',scene:'Manage scenes',script:'Manage scripts',maintenance:'Manage updates',entities:'Manage entities',helpers:'Manage helpers',person:'Manage people'}
  return <>
    <Heading title={title} description={list.length+' '+(list.length===1?'item':'items')}>{action[type]&&<button className="primary" onClick={()=>navigate(path+'?home_reactor=off')}>{action[type]} <ArrowUpRight/></button>}</Heading>
    <div className="toolbar"><Search value={q} onChange={setQ} label={'Search '+title.toLowerCase()}/><Segments values={['All','Active','Offline']} label="Status" current={filter} choose={setFilter}/></div>
    <small>{shown.length} of {list.length}</small>
    <Section><EntityList list={shown} empty={list.length?'Nothing matches. Try another name or filter.':'No matching devices have been added yet.'}/></Section>
  </>
}
