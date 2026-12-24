import { Component,useEffect,useLayoutEffect,useMemo,useState,type ReactNode } from 'react'
import { Bell,ChevronRight,House, Menu, PanelLeftClose, PanelLeftOpen, Search as Lens, Settings2, X } from 'lucide-react'
import {Context,maySee,navigate,nameOf,original,registry,settings,titleOf,withParam,type HomeAssistant,type PageProps,type Panel} from './api'
import {Dialog,Icon,Original,Search} from './components'
import { Imported, KeepPanel } from './importer'
import { Catalog, catalogRoute } from './catalogs'
import { Directory } from './directories'
import { SystemPage } from './system'
import { Collection, Home, entities } from './home'
import { ActivityPage, HistoryPage, Room, Calendar, Todo } from './daily'
import { RendererDialog, Settings, sections, customSettings, type Options } from './settings'
import {defaultPanel} from './profiles'
import {replacement,isOriginalSource} from './replacements'
import { isClassic } from './prefs'

class Guard extends Component<{children:ReactNode;clear:()=>void},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.clear()}
  render(){return this.state.failed?<div className="blank" role="alert">Couldn’t display this page.<Original/></div>:this.props.children}
}
type Props=PageProps&{show:(active:boolean)=>void;classic:string[]}
export function Page(props:Props){
  const {panel,path,show,hass}=props
  const type=panel.component_name, [,id,part,deep]=path.split('/')
  const Custom=registry.get(path)?.render
  if(Custom)return <Custom {...props}/>
  const keep=<KeepPanel show={show}/>
  const query=new URLSearchParams(location.search)
  if(query.has('edit')||query.has('edit_mode')||query.has('add_item')||query.has('dialog')||query.has('edit_dashboard'))return keep
  if(type==='lovelace')return <Imported {...props}/>
  if(type==='config'&&hass.user.is_admin){
    // HA writes table presentation preferences into the address after mounting.
    // Retain them for Open original, while preserving explicit filtered deep links.
    const filtered=[...query].some(([key,value])=>!['home_reactor','sort','group','direction'].includes(key)&&
      !(part==='entities'&&key==='status'&&value==='enabled'))
    if(filtered)return keep
    if(path==='/config/lovelace/dashboards')return <SystemPage {...props}/>
    if(catalogRoute(path))return <Catalog {...props}/>
    if(deep&&(deep!=='dashboard'||path.split('/').length!==4))return keep
    if(['system','updates','repairs','info'].includes(part)&&!deep)return <SystemPage {...props}/>
    if(['devices','areas','integrations'].includes(part))return <Directory {...props}/>
    if(!part||part==='dashboard')return <Settings {...props}/>
    if(customSettings.includes(part))return <Collection {...props}/>
    return keep
  }
  if(deep&&deep!=='dashboard')return keep
  if(type==='home'&&part?.startsWith('areas-'))return <Room {...props}/>
  if(type==='home'&&(!part||part==='overview'))return <Home {...props}/>
  if(type==='profile'&&(!part||part==='general'))return <Settings {...props}/>
  if(type==='energy'&&(!part||['energy','now','overview','electricity'].includes(part)))return <HistoryPage {...props}/>
  if(part||!id)return keep
  if(['light','climate','security','maintenance','media-browser','map'].includes(type))return <Collection {...props}/>
  if(type==='history'&&![...query.keys()].some(k=>k!=='home_reactor'))return <HistoryPage {...props}/>
  if(type==='logbook'&&![...query.keys()].some(k=>k!=='home_reactor'))return <ActivityPage {...props}/>
  if(type==='calendar')return <Calendar {...props}/>
  if(type==='todo')return <Todo {...props}/>
  return keep
}
function Finder({hass,panels,close,fire}:{hass:HomeAssistant;panels:Panel[];close:()=>void;fire:(id:string)=>void}){
  const [q,setQ]=useState('')
  const match=(s:string)=>s.toLowerCase().includes(q.toLowerCase())
  const results=entities(hass).filter(e=>match(nameOf(e))).slice(0,20)
  const links=panels.filter(p=>match(titleOf(hass,p)))
  return <Dialog title="Search" close={close}>
    <Search value={q} onChange={setQ} label="Find a page or device" focus/>
    {!!links.length&&<h3>Pages</h3>}{links.map(p=><button className="rowMain item" key={p.url_path} onClick={()=>{close();navigate('/'+p.url_path)}}><Icon item={p.component_name}/>{titleOf(hass,p)}</button>)}
    {!!results.length&&<h3>Devices</h3>}{results.map(e=><button className="rowMain item" key={e.entity_id} onClick={()=>{close();fire(e.entity_id)}}><Icon item={e}/>{nameOf(e)}</button>)}
    {!results.length&&!links.length&&<p className="empty">No results. Try another name.</p>}
  </Dialog>
}
export type HostProps=Options&{
  hass:HomeAssistant; path:string;panel:Panel;native:boolean;mount:HTMLElement
  layout:(mode:'page'|'panel'|'off'|'rail')=>void; show:(v:boolean)=>void; storageError:boolean
  hidden:string[];order:string[]
}
export function Shell(props:HostProps){
  const {path,panel,prefs,layout,hass:h,change,mount,native,show,storageError,hidden,order}=props
  const [searching,find]=useState(false),[menu,open]=useState(false)
  const query=new URLSearchParams(location.search)
  const options=query.get('home_reactor')==='settings'
  const enabled=prefs.enabled&&!isClassic(prefs,path)&&!isOriginalSource(h,path,prefs)&&query.get('home_reactor')!=='off'
  const pageKey=panel.component_name==='lovelace'&&!registry.has(path)?panel.url_path:path
  const configTitle=path.startsWith('/config/')&&sections.find(([link])=>link===(catalogRoute(path)??path.slice('/config/'.length).replace(/\/dashboard$/,'')))
  const title=registry.get(path)?.title||(configTitle?configTitle[1]:titleOf(h,panel))
  const fire=(name:string,detail:object={})=>mount.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail}))
  const moreInfo=(entityId:string)=>{fire('hass-more-info',{entityId})}
  const page={hass:h,panel,path,title,navigate,moreInfo,original}
  const defaultID=defaultPanel(h)
  const {panels,entries,all,paired}=useMemo(()=>{
    const all=Object.values(h.panels).filter(p=>maySee(h,p))
    const panels=all.filter(p=>p.url_path===defaultID||p.url_path===panel.url_path||['profile','config'].includes(p.url_path)||(p.title&&p.show_in_sidebar!==false&&!hidden.includes(p.url_path)&&(p.default_visible!==false||order.includes(p.url_path))))
    const sort=(p:Panel)=>p.url_path===defaultID?-1:order.includes(p.url_path)?order.indexOf(p.url_path):order.length
    panels.sort((a,b)=>sort(a)-sort(b))
    const paired=panels.map(p=>replacement(p,h)?.source)
    const entries=panels.filter(p=>!['profile','config'].includes(p.url_path)&&!paired.includes('/'+p.url_path))
    return {panels,entries,all,paired}
  },[h.panels,h.user.is_admin,defaultID,panel.url_path,order,hidden])
  const dashboard=(p:Panel)=>['home','lovelace','custom','iframe'].includes(p.component_name)
  useLayoutEffect(()=>{
    layout(!enabled?'off':!native?'page':prefs.collapsed?'rail':'panel')
    return ()=>layout('off')
  },[enabled,native,prefs.collapsed,layout])
  useEffect(()=>{
    open(false);find(false)
    mount.shadowRoot?.querySelector('main')?.scrollTo(0,0)
  },[path])
  useEffect(()=>{
    if(!enabled)return
    const handler=(event:KeyboardEvent)=>{
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();find(true)}
    }
    const toggle=(e:Event)=>{
      e.stopImmediatePropagation()
      const sidebar=mount.shadowRoot?.querySelector('.desktopSide')
      if(sidebar&&getComputedStyle(sidebar).display==='none') open(v=>!v)
      else change({collapsed:!prefs.collapsed})
    }
    window.addEventListener('keydown',handler)
    window.addEventListener('hass-toggle-menu',toggle,true)
    return ()=>{window.removeEventListener('keydown',handler);window.removeEventListener('hass-toggle-menu',toggle,true)}
  },[enabled,prefs.collapsed,change,native])
  const condensed=prefs.collapsed
  const entry=(p:Panel)=>{
    const label=titleOf(h,p)
    return <a key={p.url_path} href={'/'+p.url_path} aria-label={label} title={label} aria-current={p.url_path===panel.url_path?'page':undefined} onClick={e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
      e.preventDefault();open(false);navigate('/'+p.url_path)
    }}><Icon item={p.component_name}/><span>{label}</span></a>
  }
  const group=(list:Panel[],name:string)=>list.length?<><div className="groupLabel">{name}</div>{list.map(entry)}</>:null
  const sidebar=<aside>
    <div className="brand"><button aria-label={(h.config.location_name||'Home Assistant')+' — Go home'} onClick={()=>{open(false);navigate('/'+(panels.find(p=>p.url_path===defaultID)?.url_path||panel.url_path))}}><span className="homeMark"><House size={19}/></span><strong>{h.config.location_name||'Home Assistant'}</strong></button>
      <button className="icon mobile" aria-label="Close navigation" onClick={()=>open(false)}><X/></button></div>
    <nav aria-label="Main">
      {group(entries.filter(dashboard),'Dashboards')}
      {group(entries.filter(p=>!dashboard(p)),'Home Assistant')}
    </nav>
    <footer>
      <button aria-label="Search pages" className="navButton sideSearch" onClick={()=>{open(false);find(true)}}><Lens/><span>Search</span></button>
      {panels.filter(p=>p.url_path==='config').map(entry)}
      <button className="navButton" aria-label="Renderer" title="Renderer" onClick={()=>{open(false);settings()}}><Settings2/><span>Renderer</span></button>
      <button className="account" title="Open profile" onClick={()=>{open(false);navigate('/profile')}}><span className="avatar" aria-hidden>{(h.user.name||'U').split(' ').map(n=>n[0]).join('').slice(0,2)}</span>
        <span className="grow"><strong>{h.user.name||'Your account'}</strong><small>{h.user.is_admin?'Administrator':'Member'}</small></span><ChevronRight/></button>
    </footer>
  </aside>
  return <Context.Provider value={page}>
    {enabled?<div className={'shell'+(condensed?' compactNav':'')+(native?' integrated':'')}>
      <div className="desktopSide">{sidebar}</div>
      {menu&&<Dialog drawer title="Navigation" close={()=>open(false)}><div className="mobileSide">{sidebar}</div></Dialog>}
      {!native&&<header>
        <button className="icon desktop" aria-label={condensed?'Expand sidebar':'Collapse sidebar'} onClick={()=>change({collapsed:!condensed})}>{condensed?<PanelLeftOpen/>:<PanelLeftClose/>}</button>
        <button className="icon mobile" aria-label="Open navigation" onClick={()=>open(true)}><Menu/></button>
        <strong className="crumb">{title}</strong>
        <button className="globalSearch" title="Search pages and devices" aria-keyshortcuts="Control+k Meta+k" onClick={()=>find(true)}><Lens/><span>Search pages and devices</span>{' '}<kbd>Ctrl K</kbd></button>
        <button className="icon" aria-label="Notifications" title="Notifications" onClick={()=>fire('hass-show-notifications')}><Bell/></button>
        <button className="icon" title="Page settings" aria-label="Page settings" onClick={settings}><Settings2/></button>
      </header>}
      <main hidden={native}><div className="content">
        {h.connected===false&&<div className="warning" role="status">Disconnected. Readings may be out of date.</div>}
        <Guard key={pageKey} clear={()=>show(false)}><Page {...page} show={show} classic={prefs.classic}/></Guard>
        <div className="bottom"><button className="link" onClick={original}>Open original</button></div>
      </div></main>
      {searching&&<Finder hass={h} panels={panels.filter(p=>!paired.includes('/'+p.url_path))} close={()=>find(false)} fire={moreInfo}/>}
    </div>:['config','profile'].includes(panel.component_name)&&!options&&query.get('home_reactor')!=='off'&&
      <button className="outline launcher" onClick={settings}><Settings2/>Renderer</button>}
    {options&&<RendererDialog prefs={prefs} change={change} panels={all.filter(p=>p.title||['config','profile','home'].includes(p.url_path))} close={()=>navigate(withParam('home_reactor'),true)}/>}
    {storageError&&<div className="warning toast" role="alert">Couldn’t save these settings. Allow browser storage to keep them.</div>}
  </Context.Provider>
}
