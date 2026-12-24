import {useEffect,useRef,useState,type ReactNode} from 'react'
import { Activity, AirVent, AlarmClock, ArrowUpRight, Battery, Blinds, CalendarDays, Camera, ChartNoAxesCombined, Check, ChevronRight, CircleHelp, CloudSun, DoorOpen, Fan, Flame, Gauge, Grid2X2, HeartPulse, History, House, Layers, Lightbulb, ListChecks, LockKeyhole, MapPin, MonitorPlay, Plug, Power, Search as Magnifier, Settings, ShieldCheck, SlidersHorizontal, Sparkles, Speaker, Sun, Thermometer, ToggleRight, UserRound, Wrench, X, Zap, type LucideIcon } from 'lucide-react'
import {display,domain,nameOf,online,original,usePage,type Entity} from './api'

export const icons:Record<string,LucideIcon>={
  home:House, light:Lightbulb, climate:AirVent, security:ShieldCheck, alarm_control_panel:ShieldCheck,
  energy:Zap, history:ChartNoAxesCombined, logbook:History, map:MapPin, config:Settings,
  profile:UserRound, lovelace:Grid2X2, todo:ListChecks, 'media-browser':MonitorPlay, maintenance:Wrench,
  calendar:CalendarDays, lock:LockKeyhole, scene:Sparkles, script:SlidersHorizontal, automation:Zap, switch:Plug,
  input_boolean:ToggleRight, person:UserRound, media_player:Speaker, weather:CloudSun, fan:Fan, sensor:Gauge,
  binary_sensor:Activity, cover:Blinds, camera:Camera, battery:Battery, temperature:Thermometer, door:DoorOpen,
  sun:Sun, timer:AlarmClock, water_heater:Flame, update:HeartPulse, button:Power
}
export function Icon({item,size=18}:{item:Entity|string;size?:number}){
  const Shape=typeof item==='string'?icons[item]||Layers:icons[item.attributes.device_class]||icons[domain(item)]||CircleHelp
  return <Shape size={size} aria-hidden/>
}
export function Heading({title,description,children}:{title:string;description?:string;children?:ReactNode}){
  return <div className="heading"><div className="grow"><h1>{title}</h1>{description&&<p>{description}</p>}</div>{children}</div>
}
export function Section({title,children,action,className=''}:{title?:string;children:ReactNode;action?:ReactNode;className?:string}){
  return <section className={'card '+className}>{(title||action)&&<div className="sectionHead"><h2>{title}</h2>{action}</div>}{children}</section>
}
export function Dialog({title,children,close,drawer=false}:{title:string;children:ReactNode;close:()=>void;drawer?:boolean}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=ref.current!
    el.showModal()
    el.querySelector<HTMLElement>('[data-initial-focus]')?.focus()
    return ()=>el.close()
  },[])
  return <dialog ref={ref} aria-label={title} className={drawer?'drawer':''} onCancel={close} onClick={ev=>{if(ev.target===ref.current)close()}}>
    <div className="dialogBody"><div className="sectionHead"><h2>{title}</h2><button className="icon" aria-label="Close" onClick={close}><X/></button></div>{children}</div>
  </dialog>
}
export function Switch({label,value,onChange,disabled=false}:{label:string;value:boolean;onChange:()=>void;disabled?:boolean}){
  return <button className="switch" role="switch" aria-checked={value} aria-label={label} onClick={onChange} disabled={disabled}><span/></button>
}
export function Search({value,onChange,label,focus=false}:{value:string;onChange:(s:string)=>void;label:string;focus?:boolean}){
  return <label className="search"><Magnifier/><input type="search" data-initial-focus={focus||undefined} value={value} aria-label={label} placeholder={label} onChange={e=>onChange(e.target.value)} /></label>
}
export function Segments({values,current,choose,label}:{values:string[];current:string;choose:(v:string)=>void;label:string}){
  return <div className="segments" role="group" aria-label={label}>{values.map(v=><button key={v} aria-pressed={current===v} onClick={()=>choose(v)}>{v}</button>)}</div>
}
export function EntityRow({entity:e,label,detail,readOnly=false}:{entity:Entity;label?:string;detail?:string;readOnly?:boolean}){
  const {hass:h,moreInfo}=usePage()
  const [busy,setBusy]=useState(false), [error,setError]=useState(false)
  const name=label||nameOf(e), d=domain(e)
  const toggle=!readOnly&&['light','fan','switch','input_boolean','automation'].includes(d)
  const disabled=!online(e)||h.connected===false||busy
  const change=async()=>{
    if (disabled) return
    setBusy(true); setError(false)
    try {await h.callService(d,e.state==='on'?'turn_off':'turn_on',{}, {entity_id:e.entity_id})}
    catch {setError(true)} finally {setBusy(false)}
  }
  return <div className="entity"><div className="row">
    <button className="rowMain" onClick={()=>moreInfo(e.entity_id)}><span className={'symbol '+(e.state==='on'?'active':'')}><Icon item={e}/></span>
      <span className="grow"><strong>{name}</strong>{detail&&<small>{detail}</small>}</span>
      <span className="value">{busy?'Saving…':display(e,h)}</span>{!toggle&&<ChevronRight className="muted"/>}
    </button>
    {toggle&&<Switch label={name} value={e.state==='on'} onChange={change} disabled={disabled}/>}</div>
    {error&&<small role="alert">Couldn’t change {name}. Check the connection and try again.</small>}
  </div>
}
export function EntityList({list,empty='No devices to show.',limit=30}:{list:Entity[];empty?:string;limit?:number}){
  const [n,set]=useState(limit)
  return list.length?<>{list.slice(0,n).map(e=><EntityRow key={e.entity_id} entity={e}/>)}{list.length>n&&<button className="link" onClick={()=>set(n+limit)}>Show more ({list.length-n})</button>}</>:<p className="empty">{empty}</p>
}
export function Original({label='Open original'}:{label?:string}){
  return <button className="outline" onClick={original}>{label}<ArrowUpRight/></button>
}
export function Trend({values,unit='',label}:{values:number[];unit?:string;label:string}){
  if(values.length<2)return <p className="empty">More readings are needed to draw a trend.</p>
  const min=Math.min(...values),max=Math.max(...values),range=max-min||1
  const points=values.map((v,i)=>[i/(values.length-1)*360,range&&max===min?52:94-(v-min)/range*84].join(',')).join(' ')
  const format=(v:number)=>v.toLocaleString(undefined,{maximumFractionDigits:2})+unit
  return <figure className="trend"><svg role="img" aria-label={label+' from '+format(values[0])+' to '+format(values.at(-1)!)} viewBox="0 0 360 106" preserveAspectRatio="none">
    {[10,52,94].map(y=><path key={y} d={'M0 '+y+'H360'} stroke="var(--line)" strokeDasharray="4 4"/>)}
    <polygon points={'0,104 '+points+' 360,104'} fill="var(--tint)"/>
    <polyline points={points} fill="none" stroke="var(--accent-text)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
  </svg><figcaption><span>Low {format(min)}</span><span>High {format(max)}</span></figcaption></figure>
}
export function Done(){return <span className="positive"><Check/> Saved</span>}
