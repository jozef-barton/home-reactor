import {useState} from 'react'
import {ArrowLeft, ArrowRight, Check, Plus, Circle} from 'lucide-react'
import {display,domain,nameOf,navigate,online,original,State,useLoad,usePage,withParam,ws,type Entity,type PageProps} from './api'
import {EntityList,Heading,Original,Search,Section,Segments} from './components'
import {entities,HistoryChart} from './home'

export function HistoryPage({title,hass:h,moreInfo,panel}:PageProps){
  const energy=panel.component_name==='energy'
  const [term,setTerm]=useState(''), [period,setPeriod]=useState('24 hours')
  const [selected,select]=useState('')
  const sensors=entities(h).filter(e=>domain(e)==='sensor'&&(
    energy?['energy','power','gas','water','monetary'].includes(e.attributes.device_class):Number.isFinite(Number(e.state))))
  const chosen=sensors.find(e=>e.entity_id===selected)||sensors.find(e=>online(e)&&/total|house|home|grid/i.test(nameOf(e)))||sensors.find(online)
  const filtered=sensors.filter(e=>nameOf(e).toLowerCase().includes(term.toLowerCase()))
  const [limit,setLimit]=useState(25)
  return <><Heading title={title} description={energy?'Track individual meters and daily usage.':'Explore numeric readings from your devices.'}><Original label={energy?'Energy dashboard':'Full history'}/></Heading>
    {chosen&&<Section title={nameOf(chosen)} action={<Segments values={['6 hours','24 hours','7 days']} current={period} choose={setPeriod} label="Time period"/>}>
      <button className="reading" onClick={()=>moreInfo(chosen.entity_id)}>{display(chosen,h)}</button>
      <HistoryChart entity={chosen} period={period==='7 days'?168:parseInt(period)}/>
    </Section>}
    <Search value={term} onChange={setTerm} label="Find a sensor"/>
    <Section title={filtered.length+' sensors'}>{filtered.slice(0,limit).map(e=><button className="rowMain item" aria-pressed={chosen===e} key={e.entity_id} onClick={()=>select(e.entity_id)}>
      <span className="grow">{nameOf(e)}</span><strong>{display(e,h)}</strong>{chosen===e&&<Check/>}
    </button>)}
    {filtered.length>limit&&<button className="link" onClick={()=>setLimit(limit+25)}>Show more</button>}
    {!filtered.length&&<p className="empty">{term?'No matching sensors.':'No meter readings are available.'}</p>}</Section>
  </>
}

export function ActivityPage({title,hass:h,moreInfo}:PageProps){
  const [q,setQ]=useState(''), [period,setPeriod]=useState('6 hours')
  const [limit,setLimit]=useState(40)
  const events=useLoad<any[]>(period+Math.floor(Date.now()/60000),()=>ws(h,'logbook/get_events',{start_time:new Date(Date.now()-parseInt(period)*36e5).toISOString()}))
  return <><Heading title={title}><Segments values={['1 hour','6 hours','24 hours']} current={period} choose={setPeriod} label="Time period"/></Heading>
    <Search value={q} onChange={setQ} label="Search activity"/>
    <Section><State result={events}>{rows=>{
      const list=rows.map(r=>({...r,label:r.name|| (h.states[r.entity_id]?nameOf(h.states[r.entity_id]):'Home Assistant')}))
        .filter(r=>(r.label+' '+(r.message||r.state||'')).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.when-a.when)
      return <>{list.slice(0,limit).map((r,i)=><button className="rowMain item" key={i} onClick={()=>r.entity_id?moreInfo(r.entity_id):original()}>
        <span className="grow"><strong>{r.label}</strong><small>{r.message||r.state||'Activity recorded'}</small></span>
        <small>{new Date(r.when*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</small>
      </button>)}{!list.length&&<p className="empty">{q?'No matching activity.':'Nothing recorded during this period.'}</p>}
      {list.length>limit&&<button className="link" onClick={()=>setLimit(limit+40)}>Show more</button>}</>
    }}</State></Section></>
}

type Task={uid:string;summary:string;status:string}
function Tasks({list}:{list:Entity}){
  const {hass:h}=usePage()
  const id=list.entity_id
  const [text,setText]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(false)
  const result=useLoad<Task[]>(id+(list.last_updated||'')+Math.floor(Date.now()/60000),async()=>(await ws(h,'todo/item/list',{entity_id:id})).items)
  const update=async(item?:Task)=>{
    if(busy||(!item&&!text.trim()))return
    setBusy(true);setError(false)
    try{
      await h.callService('todo',item?'update_item':'add_item',item?{item:item.uid,status:item.status==='completed'?'needs_action':'completed'}:{item:text.trim()},{entity_id:id})
      if(!item)setText('')
      result.retry()
    }catch{setError(true)}finally{setBusy(false)}
  }
  if(!online(list))return <Section><p>This list is offline.</p></Section>
  const canAdd=!!(list.attributes.supported_features&1),canEdit=!!(list.attributes.supported_features&4)
  return <Section title={nameOf(list)}>
    {canAdd&&<form className="toolbar" onSubmit={e=>{e.preventDefault();void update()}}><input placeholder="New item" aria-label="New item" value={text} disabled={busy} onChange={e=>setText(e.target.value)}/><button className="primary" disabled={busy||!text.trim()}><Plus/>Add</button></form>}
    {error&&<p role="alert">Couldn’t update the list. Try again.</p>}
    <State result={result}>{items=>items.length?<>{[false,true].map(done=>{
      const group=items.filter(item=>(item.status==='completed')===done)
      return group.length?<div key={String(done)}><h3>{done?'Completed':'To do'} · {group.length}</h3>{group.map(item=><button key={item.uid} className="rowMain item" role="checkbox" aria-checked={done} disabled={busy||!canEdit} onClick={()=>update(item)}>{done?<Check/>:<Circle/>}{item.summary}</button>)}</div>:null
    })}</>:<p className="empty">Nothing on this list yet.</p>}</State>
  </Section>
}
export function Todo({title,hass:h}:PageProps){
  const lists=entities(h).filter(e=>domain(e)==='todo')
  const active=lists.find(l=>l.entity_id===new URLSearchParams(location.search).get('entity_id'))||lists[0]
  return <><Heading title={title}><Original label="Manage lists"/></Heading>
    {active?<><nav className="tabs" aria-label="Lists">{lists.map(l=><button aria-current={active===l?'page':undefined} key={l.entity_id} onClick={()=>navigate(withParam('entity_id',l.entity_id))}>{nameOf(l)}</button>)}</nav><Tasks key={active.entity_id} list={active}/></>:<p>Add a list in Home Assistant to get started.</p>}</>
}

type Appointment={summary:string;start:{date?:string;dateTime?:string};end:{date?:string;dateTime?:string};location?:string;calendar:string}
const dateOf=(event:Appointment)=>new Date(event.start.dateTime || event.start.date+'T00:00:00')
export function Calendar({title,hass:h}:PageProps){
  const calendars=entities(h).filter(e=>domain(e)==='calendar'&&online(e))
  const [offset,set]=useState(0)
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()+offset)
  const end=new Date(start);end.setDate(end.getDate()+7)
  const params=new URLSearchParams({start:start.toISOString(),end:end.toISOString()})
  const events=useLoad(start.toISOString()+calendars.map(c=>c.entity_id+c.last_updated).join(','),async()=>{
    const lists=await Promise.allSettled(calendars.map(async c=>(await h.callApi('GET','calendars/'+c.entity_id+'?'+params)).map((e:Appointment)=>({...e,calendar:nameOf(c)})) as Appointment[]))
    return {failed:lists.some(l=>l.status==='rejected'),items:lists.flatMap(l=>l.status==='fulfilled'?l.value:[]).sort((a,b)=>+dateOf(a)-+dateOf(b))}
  })
  const short=(date:Date)=>date.toLocaleDateString([],{month:'short',day:'numeric'})
  return <><Heading title={title} description={short(start)+' – '+short(new Date(+end-1))}><Original label="Manage events"/></Heading>
    <div className="toolbar"><button className="icon" aria-label="Previous week" onClick={()=>set(offset-7)}><ArrowLeft/></button><button className="outline" onClick={()=>set(0)}>Today</button><button className="icon" aria-label="Next week" onClick={()=>set(offset+7)}><ArrowRight/></button></div>
    <Section title="Agenda"><State result={events}>{({items,failed})=><>
      {failed&&<p role="alert">Couldn’t load every calendar. <button className="link" onClick={events.retry}>Try again</button></p>}
      {!items.length&&!failed&&<p className="empty">{calendars.length?'No events this week.':'No calendars available.'}</p>}
      {items.map((e,i)=><div className="row item" key={i}><div className="dateBlock">{short(dateOf(e))}</div>
        <span className="grow"><strong>{e.summary}</strong><small>{[e.calendar,e.location].filter(Boolean).join(' · ')}</small></span>
        <small>{e.start.date?'All day':dateOf(e).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}</small></div>)}
    </>}</State></Section></>
}
export function Room({path,hass:h}:PageProps){
  const id=path.split('/areas-')[1]
  return <><Heading title={h.areas?.[id]?.name||'Room'}/><Section><EntityList list={entities(h).filter(e=>h.entities?.[e.entity_id]?.area_id===id||(!h.entities?.[e.entity_id]?.area_id&&h.devices?.[h.entities?.[e.entity_id]?.device_id||'']?.area_id===id))}/></Section></>
}
