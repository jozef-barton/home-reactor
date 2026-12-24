import {useState} from 'react'
import {ArrowUpRight, ChevronRight, CircleAlert, CircleCheck, Clock, Cpu, DatabaseBackup, Download, Globe, House, Info, LayoutDashboard, ListChecks, Network, Paintbrush, RefreshCw, Server, TriangleAlert, Wrench, type LucideIcon} from 'lucide-react'
import {domain, maySee, nameOf, settings, State, titleOf, useLoad, words, ws, type Entity, type HomeAssistant, type PageProps} from './api'
import {Heading, Original, Search, Section} from './components'
import {defaultPanel} from './profiles'
import {entities} from './home'

function LinkRow({icon:Glyph,label,detail,open}:{icon:LucideIcon;label:string;detail?:string;open:()=>void}){
  return <button className="rowMain item" onClick={open}>
    <span className="symbol"><Glyph/></span>
    <span className="grow"><strong>{label}</strong>{detail&&<small>{detail}</small>}</span>
    <ChevronRight/>
  </button>
}

const version=(h:HomeAssistant)=>(h.config as {version?:string}).version
const updates=(h:HomeAssistant)=>entities(h).filter(e=>domain(e)==='update')
const inProgress=(e:Entity)=>e.attributes.in_progress===true||typeof e.attributes.in_progress==='number'
const available=(e:Entity)=>e.state==='on'&&!inProgress(e)
const matches=(query:string,...values:string[])=>values.join(' ').toLowerCase().includes(query.trim().toLowerCase())

function System({hass:h,navigate}:PageProps){
  const list=updates(h)
  const issues=useOpenIssues(h)
  const count=list.filter(available).length
  const stats:[string,LucideIcon,string,string][]=[
    ['Updates',Download,list.length?count+' available':'Review','updates'],
    ['Repairs',Wrench,issues.data?issues.data.length+' open':issues.failed?'Review':'Checking…','repairs'],
    ['Devices',Cpu,h.devices?Object.keys(h.devices).length.toLocaleString():'Browse','devices'],
    ['Entities',ListChecks,entities(h).length.toLocaleString(),'entities']
  ]
  return <>
    <Heading title="System" description={[h.config.location_name,version(h)&&'Core '+version(h)].filter(Boolean).join(' · ')}><Original label="System options"/></Heading>
    <div className="stats">{stats.map(([label,Glyph,value,to])=>
      <button key={to} className="card stat" onClick={()=>navigate('/config/'+to)}>
        <span className="between"><span><Glyph/>{label}</span><ChevronRight/></span><strong>{value}</strong>
      </button>)}</div>
    <Section title="Maintenance">
      <LinkRow icon={DatabaseBackup} label="Backups" detail="Review saved backups and schedules" open={()=>navigate('/config/backup')}/>
      <LinkRow icon={Network} label="Connectivity" detail="Manage access to your home" open={()=>navigate('/config/connectivity')}/>
      <LinkRow icon={Info} label="About" detail="Home Assistant version and regional settings" open={()=>navigate('/config/info')}/>
    </Section>
    <Section title="Workspace">
      <LinkRow icon={LayoutDashboard} label="Dashboards" detail="Browse your dashboards and choose a layout" open={()=>navigate('/config/lovelace/dashboards')}/>
      <LinkRow icon={Paintbrush} label="Renderer" detail="Appearance and page overrides" open={settings}/>
    </Section>
  </>
}

function Updates({hass:h,moreInfo}:PageProps){
  const [q,setQ]=useState('')
  const list=updates(h).sort((a,b)=>nameOf(a).localeCompare(nameOf(b)))
  const filter=list.filter(e=>matches(q,nameOf(e),e.entity_id,e.attributes.installed_version,e.attributes.latest_version))
  const group=(e:Entity)=>inProgress(e)?'Installing':available(e)?'Available':e.state!=='off'?'Status unknown':e.attributes.skipped_version?'Skipped':'Up to date'
  return <>
    <Heading title="Updates" description="Select an update to review release notes and installation options."><Original label="Manage updates"/></Heading>
    {list.length>0&&<Search label="Search updates" value={q} onChange={setQ}/>}
    {['Installing','Available','Skipped','Status unknown','Up to date'].map(label=>{
      const rows=filter.filter(e=>group(e)===label)
      if(!rows.length)return null
      return <Section key={label} title={label+' · '+rows.length}>{rows.map(e=>{
        const {installed_version:current,latest_version:latest,skipped_version:skipped,in_progress:progress,update_percentage:percent}=e.attributes
        const next=label==='Skipped'?skipped:latest
        const versions=[current,next&&next!==current?next:undefined].filter(Boolean).join(' → ')
        const amount=typeof percent==='number'?percent:progress
        const Glyph=label==='Up to date'?CircleCheck:label==='Status unknown'?CircleAlert:label==='Installing'?RefreshCw:Download
        return <button className="rowMain item" key={e.entity_id} onClick={()=>moreInfo(e.entity_id)}>
          <span className={'symbol'+(available(e)?' active':'')}><Glyph/></span>
          <span className="grow"><strong>{nameOf(e)}</strong><small>{versions||e.attributes.title}</small></span>
          {inProgress(e)&&typeof amount==='number'&&<span className="value">{Math.round(amount)}%</span>}<ChevronRight/>
        </button>
      })}</Section>
    })}
    {!filter.length&&<p className="blank">{list.length?'No updates match your search.':'No update entities are visible here. Check Manage updates for other software.'}</p>}
  </>
}

type Issue={
  domain:string;issue_id:string;severity?:string;is_fixable?:boolean;is_ignored?:boolean
  dismissed_version?:string|null;ignored_version?:string|null;breaks_in_ha_version?:string
  translation_key?:string;translation_placeholders?:Record<string,string>;title?:string
}
function issueTitle(h:HomeAssistant,issue:Issue){
  if(issue.title)return issue.title
  const key='component.'+issue.domain+'.issues.'+issue.translation_key+'.title'
  const translate=h.localize as ((key:string,values?:Record<string,string>)=>string)|undefined
  const title=issue.translation_key&&translate?.(key,issue.translation_placeholders||{})
  return title&&title!==key?title:words(issue.translation_key||issue.issue_id)
}
function useOpenIssues(h:HomeAssistant){
  return useLoad<Issue[]>('repairs/'+h.user.id+'/'+h.connected,async()=>{
    const response=await ws(h,'repairs/list_issues')
    const issues=Array.isArray(response)?response:response?.issues
    if(!Array.isArray(issues)||issues.some(i=>typeof i?.domain!=='string'||typeof i?.issue_id!=='string'))throw Error('Missing issues')
    return issues.filter(i=>!i.is_ignored&&!i.dismissed_version&&!i.ignored_version)
  })
}
function Repairs({hass:h}:PageProps){
  const result=useOpenIssues(h)
  const severity=(i:Issue)=>i.severity==='error'?0:i.severity==='warning'?1:2
  return <>
    <Heading title="Repairs" description="Review issues here. Open Home Assistant to follow the repair steps."><Original label="Manage repairs"/></Heading>
    <State result={result}>{issues=>{
      const open=[...issues].sort((a,b)=>severity(a)-severity(b))
      return <Section title={'Open issues · '+open.length} action={<button className="link" onClick={result.retry}><RefreshCw/>Refresh</button>}>
        {!open.length&&<div className="blank"><CircleCheck className="positive"/>No open repairs.</div>}
        {open.map(i=><div className="row item" key={i.domain+'/'+i.issue_id}>
          {severity(i)<2?<TriangleAlert/>:<Info/>}
          <span className="grow"><strong>{issueTitle(h,i)}</strong><small>{[words(i.domain),i.is_fixable&&'Guided repair',i.breaks_in_ha_version&&'Resolve before '+i.breaks_in_ha_version].filter(Boolean).join(' · ')}</small></span>
          <span className="value">{words(i.severity||'notice')}</span>
        </div>)}
      </Section>
    }}</State>
  </>
}

function About({hass:h,navigate}:PageProps){
  const cfg=h.config as HomeAssistant['config']&{currency?:string;unit_system?:{temperature?:string;length?:string}}
  const rows:[LucideIcon,string,string|undefined][]=[
    [Server,'Home Assistant Core',version(h)],[House,'Home',cfg.location_name],[Clock,'Time zone',cfg.time_zone],
    [Globe,'Units',[cfg.unit_system?.temperature,cfg.unit_system?.length,cfg.currency].filter(Boolean).join(' · ')]
  ]
  return <>
    <Heading title="About" description="Home Assistant"><Original label="System information"/></Heading>
    <Section title="Installation">
      {rows.map(([Glyph,label,value])=>value?<div className="row item" key={label}><Glyph/><span className="grow">{label}</span><strong className="value">{value}</strong></div>:null)}
      {!rows.some(([, ,value])=>value)&&<p className="empty">Installation details are available in System information.</p>}
    </Section>
    <Section title="Support">
      <LinkRow icon={Download} label="Updates" open={()=>navigate('/config/updates')}/>
      <LinkRow icon={Wrench} label="Repairs" open={()=>navigate('/config/repairs')}/>
      <LinkRow icon={Server} label="System" open={()=>navigate('/config/system')}/>
    </Section>
  </>
}

function Dashboards({hass:h,navigate}:PageProps){
  const [q,setQ]=useState('')
  const home=defaultPanel(h)
  const aliases=Object.values(h.panels).filter(p=>p.config?.home_reactor?.source&&maySee(h,p))
  const panels=Object.values(h.panels).filter(p=>maySee(h,p)&&(['lovelace','home'].includes(p.component_name)||aliases.includes(p))&&!aliases.some(other=>other.config?.home_reactor.source==='/'+p.url_path))
    .filter(p=>matches(q,titleOf(h,p),p.url_path))
    .sort((a,b)=>Number(b.url_path===home)-Number(a.url_path===home)||titleOf(h,a).localeCompare(titleOf(h,b)))
  return <>
    <Heading title="Dashboards"><Original label="Manage dashboards"/></Heading>
    <Search label="Find a dashboard" value={q} onChange={setQ}/>
    <Section title="Your dashboards" action={<button className="link" onClick={settings}><Paintbrush/>Renderer</button>}>
      {panels.map(p=>{
        const primary=p.url_path===home
        const name=titleOf(h,p),path='/'+p.url_path
        return <div key={path} className="row item">
          <button className="rowMain" onClick={()=>navigate(path)}>
            <span className={'symbol'+(primary?' active':'')}>{primary?<House/>:<LayoutDashboard/>}</span>
            <span className="grow"><strong>{name}</strong><small>{[primary&&'Default',p.require_admin&&'Admin only',path].filter(Boolean).join(' · ')}</small></span>
          </button>
          <button className="link" aria-label={'Open original '+name} onClick={()=>navigate((p.config?.home_reactor?.source||path)+'?home_reactor=off')}>Original<ArrowUpRight/></button>
        </div>
      })}
      {!panels.length&&<p className="empty">{q?'No matching dashboards.':'No dashboards available.'}</p>}
    </Section>
  </>
}

export function SystemPage(props:PageProps){
  const View=({
    '/config/system':System,'/config/updates':Updates,'/config/repairs':Repairs,
    '/config/info':About,'/config/lovelace/dashboards':Dashboards
  })[props.path]
  return <div className="narrow stack">{View?<View {...props}/>:<Original/>}</div>
}
