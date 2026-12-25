import {useState} from 'react'
import { Blocks, BookOpen, Boxes, ChevronDown, ChevronRight, ClipboardList, Cpu, DatabaseBackup, House, Info, LayoutDashboard, Lightbulb, ListChecks, Mic, Network, Paintbrush, Server, Settings2, Shapes, SlidersHorizontal, Sparkles, UserRound, Users, Wrench, Zap, type LucideIcon } from 'lucide-react'
import {maySee,navigate,original,registry,settings,State,titleOf,useLoad,usePage,type PageProps,type Panel} from './api'
import { Dialog,Heading,Icon,Original,Search,Section,Segments,Switch } from './components'
import {catalogRoutes} from './catalogs'
import {fetchDashboard,inventory,viewPath,viewTitle,visible} from './importer'
import {localOriginal,replacement} from './replacements'
import {isClassic,switched,type Preferences} from './prefs'

type Destination=[string,string,LucideIcon,string?]
const configGroups:Record<string,Destination[]>={
  'Devices and services':[
    ['integrations','Integrations',Boxes],['devices','Devices',Cpu],['entities','Entities',ListChecks],['helpers','Helpers',SlidersHorizontal],
    ['areas','Areas, labels & zones',House],['person','People',Users],['voice-assistants','Voice assistants',Mic]],
  'Automations and dashboards':[
    ['automation','Automations',Zap],['scene','Scenes',Lightbulb],['script','Scripts',BookOpen],['blueprint','Blueprints',ClipboardList],
    ['lovelace/dashboards','Dashboards',LayoutDashboard],['tags','Tags',Shapes]],
  'System':[
    ['system','System',Server],['updates','Updates',Sparkles],['repairs','Repairs',Wrench],['backup','Backups',DatabaseBackup],
    ['apps','Apps',Blocks,'hassio'],['connectivity','Connectivity',Network],['tools','Developer tools',Settings2],['info','About',Info]]
}
export const sections=configGroups['Devices and services'].concat(configGroups['Automations and dashboards'],configGroups.System)
export const customSettings=['automation','scene','script','entities','helpers','person']
const redesignedSettings=[...customSettings,...catalogRoutes,'devices','areas','integrations','system','updates','repairs','info','lovelace/dashboards']
export const panelTypes=['home','energy','light','climate','security','maintenance','map','media-browser','history','logbook','calendar','todo','config','profile']
export function Settings({title,hass:h,panel}:PageProps){
  const [q,setQ]=useState('')
  const profile=panel.component_name==='profile'
  const groups=Object.entries(configGroups).map(([name,links])=>({name,items:links.filter(([,label,,requires])=>(!requires||h.config.components?.includes(requires))&&label.toLowerCase().includes(q.toLowerCase()))}))
  return <div className="narrow stack">
    <Heading title={title}><Original label={profile?'Account & sign out':'All settings'}/></Heading>
    {!profile&&<Search label="Find a setting" value={q} onChange={setQ}/>}
    {(!q||'renderer settings page layouts appearance original views theme'.split(' ').some(term=>term.startsWith(q.trim().toLowerCase())))&&<button className="rowMain item card" onClick={settings}><span className="symbol active"><Paintbrush/></span><span className="grow"><strong>Renderer</strong><small>Page layouts, appearance and original views</small></span><ChevronRight/></button>}
    {profile?<Section title={h.user.name||'Your account'}><button className="rowMain item" onClick={original}><UserRound/> Profile, language & security <ChevronRight/></button></Section>:
      groups.map(group=>group.items.length?<Section title={group.name} key={group.name}>{group.items.map(([to,label,Glyph])=>
        <button key={to} className="rowMain item" onClick={()=>navigate('/config/'+to)}><Glyph/><span className="grow">{label}</span><ChevronRight/></button>
      )}</Section>:null)}
    {!profile&&!groups.some(g=>g.items.length)&&<p>Can’t find it here? <button className="link" onClick={original}>Open all settings</button></p>}
  </div>
}

export type Options={prefs:Preferences;change:(update:Partial<Preferences>)=>void}
function Toggle({label,help,path,prefs,change,disabled=false}:{label:string;help?:string;path:string;disabled?:boolean}&Options){
  return <div className="row item"><span className="grow"><strong>{label}</strong>{help&&<small>{help}</small>}</span>
    <Switch value={!isClassic(prefs,path)} label={label} disabled={disabled} onChange={()=>change({classic:switched(prefs,path)})}/></div>
}
function Compatibility({panel}:{panel:Panel}) {
  const {hass}=usePage()
  const result=useLoad(panel.url_path,()=>fetchDashboard(hass,panel.url_path))
  const describe=(types:string[])=>`${types.length}${types.length?' · '+[...new Set(types)].join(', '):''}`
  return <State result={result}>{dashboard=>{
    if(dashboard?.strategy||!Array.isArray(dashboard?.views))return <p>Generated dashboard: use the original.</p>
    const views=dashboard.views.map((v,i)=>({v,i})).filter(({v})=>v&&visible(v,hass))
    if(!views.length)return <p>No visible views to check.</p>
    return views.map(({v,i})=>{
      const plan=inventory(v,hass)
      return <div className="item" key={i}><strong>{viewTitle(v,i)}</strong>
        {plan?<>
          <p>React: {describe(plan.react)}</p>
          <p>Native: {describe(plan.native)}</p>
          {plan.reasons.map(reason=><small key={reason}>{reason}</small>)}
          {plan.simplified&&<p>Layout simplified: view themes, spans or placement may differ.</p>}
          {plan.gated&&<p>Visibility rules checked at runtime.</p>}
        </>:<p>Use the original for this layout.</p>}
      </div>
    })
  }}</State>
}
function Views({panel,...opts}:Options&{panel:Panel}){
  const {hass}=usePage()
  const result=useLoad(panel.url_path,()=>fetchDashboard(hass,panel.url_path))
  return <State result={result}>{dashboard=>
    Array.isArray(dashboard?.views)&&dashboard.views.length?<div className="subpages">{dashboard.views.map((v,i)=>visible(v,hass)&&<Toggle {...opts} key={i} path={viewPath(panel.url_path,v,i)} label={viewTitle(v,i)}/>)}</div>:<p className="empty">Home Assistant generates these views.</p>
  }</State>
}
function PanelOption({panel,duplicate,...opts}:Options&{panel:Panel;duplicate:boolean}){
  const {hass}=usePage(),[open,set]=useState(false)
  const label=titleOf(hass,panel)+(duplicate?' · '+panel.url_path:''), path='/'+panel.url_path
  const dash=panel.component_name==='lovelace'
  const paired=replacement(panel,hass)
  const expandable=paired||dash||panel.component_name==='config'
  const active=!isClassic(opts.prefs,path)
  const help=localOriginal(hass,panel)?'Turn off to open the classic dashboard':paired?'Personal dashboard':registry.has(path)?'Custom React page':dash?'Automatic import':panelTypes.includes(panel.component_name)?'Redesigned':'Original content in the new navigation'
  return <div className="groupOption"><div className="row item">
    {expandable?<button className="icon" disabled={!active} aria-label={'Views for '+label} aria-expanded={open&&active} onClick={()=>set(!open)}>{open&&active?<ChevronDown/>:<ChevronRight/>}</button>:<span className="icon"><Icon item={panel.component_name}/></span>}
    <span className="grow"><strong>{label}</strong><small>{active?help:'Original'}</small></span><Switch value={active} label={label} onChange={()=>opts.change({classic:switched(opts.prefs,path)})}/>
  </div>{open&&active&&(paired?<div className="subpages">{paired.views.map(v=><Toggle key={v.tab} {...opts} label={v.title} path={path+'/'+v.tab}/>)}</div>:dash?<Views panel={panel} {...opts}/>:<div className="subpages">{sections.filter(([p])=>redesignedSettings.includes(p)).map(([p,label])=><Toggle key={p} {...opts} label={label} path={path+'/'+p}/>)}</div>)}</div>
}
// Inspect only mounted cards, on demand. Do not enumerate gated configs or
// intercept messages. A history card's handle is not a wire-level trace.
function ViewCheck(){
  const [summary,set]=useState('')
  const {panel}=usePage()
  if(panel.component_name!=='lovelace')return null
  return <button className="rowMain item" onClick={event=>{
    const root=event.currentTarget.getRootNode() as ShadowRoot
    const main=root.host.getRootNode() as ShadowRoot
    const original=main.querySelector('partial-panel-resolver ha-panel-lovelace')?.shadowRoot
      ?.querySelector('hui-root')?.shadowRoot?.getElementById('view')
    const graphs=[...root.querySelectorAll('main hui-history-graph-card')]
    const count=(selector:string)=>root.querySelectorAll('main '+selector).length
    const status=!original?'unknown':original.querySelector('hui-view')?'mounted':'detached'
    const handles=graphs.every(el=>'_subscribed' in el)?graphs.filter(el=>'_subscribed' in el&&el._subscribed).length:'unknown'
    set(`React cards: ${count('[data-react-card]')} · Native cards: ${count('.importNative > *')} · Hosted parts: ${count('.importRow > *, main .cardImage hui-image')} · Original view: ${status} · History handles: ${handles}/${graphs.length}`)
  }}>{summary?`Refresh view check · ${summary}`:'Check current view'}</button>
}
export function RendererDialog({close,panels,...opts}:Options&{close:()=>void;panels:Panel[]}){
  const {prefs,change}=opts, {hass}=usePage()
  const [q,setQ]=useState('')
  const [inspect,setInspect]=useState('')
  const paired=panels.map(p=>replacement(p,hass)?.source)
  const sources=panels.map(p=>localOriginal(hass,p))
  const pages=panels.filter(p=>!paired.includes('/'+p.url_path)&&!sources.includes('/'+p.url_path))
  const dashboards=pages.filter(p=>p.component_name==='lovelace'&&!registry.has('/'+p.url_path))
  const selected=dashboards.find(p=>p.url_path===inspect)
  const matches=pages.filter(p=>titleOf(hass,p).toLowerCase().includes(q.toLowerCase()))
  const additions=Array.from(registry.values()).filter(r=>r.title.toLowerCase().includes(q.toLowerCase())&&r.path.split('/').length>2&&maySee(hass,hass.panels[r.path.split('/')[1]]))
  return <Dialog title="Renderer" close={close} drawer>
    <p>Choose how pages look for this account in this browser.</p>
    <div className="row item"><span className="grow"><strong>Use React renderer</strong><small>Show the new navigation and import existing dashboards automatically. Your originals stay intact.</small></span>
      <Switch label="Use React renderer" value={prefs.enabled} onChange={()=>change({enabled:!prefs.enabled})}/></div>
    {!prefs.enabled&&!!dashboards.length&&<Section title="Check compatibility">
      <p>Preview card types before opting in. Native cards need Home Assistant’s helpers and any installed custom resources.</p>
      {dashboards.map(p=><button key={p.url_path} className="rowMain item" aria-expanded={p===selected}
        onClick={()=>setInspect(p===selected?'':p.url_path)}>Check {titleOf(hass,p)}</button>)}
      {selected&&<Compatibility key={selected.url_path} panel={selected}/>}
    </Section>}
    {prefs.enabled&&<>
      <ViewCheck/>
      <h3>Appearance</h3><small>Auto follows Home Assistant.</small><Segments label="Theme" values={['Auto','Light','Dark']} current={prefs.theme==='auto'?'Auto':prefs.theme==='light'?'Light':'Dark'} choose={v=>change({theme:v.toLowerCase() as Preferences['theme']})}/>
      <div className="row item"><strong className="grow">Compact spacing</strong><Switch label="Compact spacing" value={prefs.compact} onChange={()=>change({compact:!prefs.compact})}/></div>
      <div className="between"><h3>Pages</h3>{!!prefs.classic.length&&<button className="link" onClick={()=>change({classic:[]})}>Use new on all</button>}</div>
      <p>Turn off any page to use its original layout. Expand a dashboard to choose individual views.</p>
      <Search label="Find a page" value={q} onChange={setQ}/>
      {matches.map(p=><PanelOption key={p.url_path} panel={p} duplicate={pages.some(x=>x!==p&&titleOf(hass,x)===titleOf(hass,p))} {...opts}/>)}
      {additions.map(r=><Toggle key={r.path} label={r.title} path={r.path} disabled={isClassic(prefs,'/'+r.path.split('/')[1])} {...opts}/>)}
      {!matches.length&&!additions.length&&<p className="empty">No matching pages.</p>}
    </>}
  </Dialog>
}
