import { createContext, useContext, useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { hassAccess, type Hass } from '../src/core/hass'
import {labelWords as words} from '../src/core/format'

export type Entity = {
  entity_id: string
  state: string
  last_changed?: string
  last_updated?: string
  attributes: Record<string, any>
}
export type Panel = {
  title?: string | null
  component_name: string
  url_path: string
  show_in_sidebar?: boolean
  default_visible?: boolean
  require_admin?: boolean
  config?: Record<string, any>
}
export interface HomeAssistant extends Hass {
  states: Record<string, Entity>
  panels: Record<string, Panel>
  user: { id: string; name?: string; is_admin: boolean }
  connected?: boolean
  userData?: {default_panel?:string}
  systemData?: {default_panel?:string}
  themes?: { darkMode?:boolean }
  config: {location_name?: string; time_zone?:string; components?:string[]}
  entities?: Record<string, {area_id?:string; device_id?:string; hidden?:boolean; entity_category?:string; platform?:string}>
  devices?: Record<string, {area_id?:string; name?:string; name_by_user?:string}>
  areas?: Record<string,{name:string; area_id:string}>
  localize?: (key:string) => string
  formatEntityState?: (entity:Entity) => string
  formatEntityName?: (entity:Entity) => string
  callService:(domain:string, service:string, data?: Record<string,unknown>, target?: Record<string,unknown>)=> Promise<unknown>
  callApi:(method:string, path:string, data?:unknown)=>Promise<any>
  kioskMode?:boolean
  summaryHidden?:Set<string>
}
export type PageProps = {
  hass:HomeAssistant
  panel:Panel
  path:string
  title:string
  navigate: typeof navigate
  moreInfo:(id:string)=>void
  original:()=>void
}
export type Recipe = {
  path:string
  title:string
  render:ComponentType<PageProps>
}
export const registry = new Map<string,Recipe>()
export function registerPage(recipe: Recipe) {
  if (!/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(recipe.path)) throw Error('Use an absolute panel or subpage path')
  if (registry.has(recipe.path)) throw Error('That page already has a renderer')
  registry.set(recipe.path,recipe)
  window.dispatchEvent(new Event('home-reactor-pages'))
  return () => { registry.delete(recipe.path); window.dispatchEvent(new Event('home-reactor-pages')) }
}

export const Context = createContext<PageProps|null>(null)
// Keep native elements on HA's own object, separate from personalized sidebar data.
export const NativeHass = createContext<HomeAssistant|null>(null)
export function usePage() {
  const p = useContext(Context)
  if (!p) throw Error('Page outside Home Reactor')
  return p
}
export const useEntity = (id:string) => usePage().hass.states[id]
export function navigate(path:string, replace=false) {
  const url = new URL(path,location.href)
  if (url.origin!==location.origin || !path.startsWith('/')) return
  if (replace) history.replaceState(history.state,'',url)
  else history.pushState({from:location.pathname+location.search+location.hash},'',url)
  window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace}}))
}
export function withParam(key:string,value?:string, url=location.href) {
  const u = new URL(url,location.origin)
  if (value) u.searchParams.set(key,value)
  else u.searchParams.delete(key)
  return u.pathname+u.search+u.hash
}
export function original() { navigate(withParam('home_reactor','off')) }
export function settings() { navigate(withParam('home_reactor','settings')) }
export const ws = (h:HomeAssistant,type:string,args?:Record<string,unknown>)=> hassAccess(()=>h).callWS(type,args)
export {words}
export const domain = (e:Entity) => e.entity_id.split('.')[0]
export const nameOf = (e:Entity) => String(e.attributes.friendly_name || words(e.entity_id.split('.')[1]||domain(e)))
export const online = (e?:Entity):e is Entity => !!e && e.state!=='unavailable' && e.state!=='unknown'
export function display(e:Entity,h:HomeAssistant) {
  if (e.state==='unavailable') return 'Offline'
  if (e.state==='unknown') return 'No reading'
  return h.formatEntityState?.(e) || (e.state==='not_home'?'Away':words(e.state)+' '+(e.attributes.unit_of_measurement||'')).trim()
}
export const locationOf = (h:HomeAssistant,e:Entity)=>{
  const reg=h.entities?.[e.entity_id]
  return reg?.area_id || (reg?.device_id && h.devices?.[reg.device_id]?.area_id) || ''
}
export const maySee = (h:HomeAssistant,p?:Panel):p is Panel => !!p && (!p.require_admin || h.user.is_admin) && !['_my_redirect','app','notfound','my'].includes(p.url_path)
export function titleOf(h:HomeAssistant,p:Panel) {
  const builtin:Record<string,string>={home:'Home',lovelace:'Overview',config:'Settings',light:'Lights',logbook:'Activity',todo:'To-do lists',profile:'Profile','media-browser':'Media',marketplace:'Apps'}
  return h.localize?.('panel.'+(p.title||p.url_path)) || (p.title && !/^[a-z_-]+$/.test(p.title) ? p.title : builtin[p.url_path] || words(p.title||p.url_path))
}
export type Load<T> = {data?:T; failed?:boolean; retry:()=>void}
// A changed key never paints results from the previous route, even for a single frame.
export function useLoad<T>(key:string,load:()=>Promise<T>,refresh?:unknown,options?:{equal?:(a:T,b:T)=>boolean;paused?:boolean;interval?:number}):Load<T> {
  const [revision,setRevision]=useState(0)
  const id=key,{equal,paused,interval}=options||{}
  const [out,set]=useState<{id:string;data?:T;failed?:boolean}>({id:''})
  useEffect(()=>{
    if(!interval||paused)return
    const timer=setInterval(()=>{if(!document.hidden)setRevision(r=>r+1)},interval)
    return ()=>clearInterval(timer)
  },[id,interval,paused])
  useEffect(()=>{
    if(paused)return
    let active=true
    const fail=()=>{if(active)set({id,failed:true})}
    const timer=setTimeout(()=>{fail();active=false},20000)
    Promise.resolve().then(load).then(data=>{
      if(active)set(old=>old.id===id&&old.data!==undefined&&equal?.(old.data,data)?old:{id,data})
    },fail).finally(()=>clearTimeout(timer))
    return ()=>{active=false;clearTimeout(timer)}
  },[id,revision,refresh,paused])
  return {...(out.id===id?out:{}),retry:()=>setRevision(r=>r+1)}
}
export function State<T>({result,children}:{result:Load<T>;children:(data:T)=>ReactNode}) {
  if (result.failed) return <div className="blank" role="alert">Couldn’t load this information.<button className="outline" onClick={result.retry}>Try again</button><button className="link" onClick={original}>Open original</button></div>
  if (result.data===undefined) return <div role="status" aria-label="Loading" className="skeleton"><i/><i/><i/></div>
  return children(result.data)
}
