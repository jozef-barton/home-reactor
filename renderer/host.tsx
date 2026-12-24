import * as React from 'react'
import {createRoot,type Root} from 'react-dom/client'
import css from './style.css?inline'
import regular from '@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff2?inline'
import medium from '@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff2?inline'
import semibold from '@fontsource/geist-sans/files/geist-sans-latin-600-normal.woff2?inline'
import {Shell} from './Shell'
import {loadProfiles,personalized,sources,type Profiles} from './profiles'
import {editing,mappedRoute} from './replacements'
import {maySee,navigate,type HomeAssistant} from './api'
import * as pages from './pages'
import {isClassic,read,save,switched,type Preferences} from './prefs'

type Main=HTMLElement&{hass?:HomeAssistant}
const env=window as typeof window&{uiLayer?:ReturnType<typeof start>}
const policy=new URL(import.meta.url).searchParams.get('default')||'all'
const initial=(admin:boolean)=>policy==='all'||(policy==='admins'&&admin)

function start(){
  let main:Main|undefined,mount:HTMLElement,style:HTMLStyleElement,root:Root|undefined
  let last:HomeAssistant|undefined,user='',url='',prefs:Preferences,native=false,storageError=false
  let profiles:Profiles=new Map(), providers='',request=0
  function refreshProfiles(h:HomeAssistant){
    const names=sources(h),index=JSON.stringify([names,h.connected])
    if(index===providers)return
    providers=index
    const current=++request
    profiles=new Map()
    if(names.length&&h.connected!==false)void loadProfiles(h,names).then(value=>{
      if(request!==current)return
      profiles=value
      refresh(true)
    })
  }
  let summaryHidden=new Set<string>()
  let hidden:string[]=[],order:string[]=[],unsubscribe:(()=>void)|undefined,version=0
  let broken='',fonts=false
  const layout=(mode:'page'|'panel'|'off'|'rail')=>{
    if(!style)return
    const width=mode==='rail'?68:236
    style.textContent=mode==='off'?'':mode==='page'?'ha-drawer{display:none!important}':
      '@media(min-width:871px){ha-drawer{--ha-sidebar-width:'+width+'px!important}ha-sidebar{visibility:hidden!important}ha-drawer[type="modal"] partial-panel-resolver{margin-inline-start:'+width+'px}}'+
      '@media(max-width:870px){ha-drawer{--ha-sidebar-width:0px!important}ha-sidebar{visibility:hidden!important}}'
  }
  const cleanup=()=>{
    layout('off')
    root?.unmount();mount?.remove();style?.remove()
    root=undefined;main=undefined;last=undefined
    version++;unsubscribe?.();unsubscribe=undefined
    providers='';profiles.clear();request++
    order=[];hidden=[];user='';url='';native=false
  }
  function fail(){
    broken=location.href
    layout('off')
    if(mount)mount.hidden=true
    queueMicrotask(cleanup)
  }
  const show=(v:boolean)=>{if(v!==native){native=v;refresh(true)}}
  const mode=(path:string)=>{
    if(!prefs?.enabled)return undefined
    if(new URLSearchParams(location.search).get('ui_layer')==='off')return false
    return !isClassic(prefs,path)
  }
  const theme=()=>{
    if(!user||!prefs?.enabled||isClassic(prefs,location.pathname)||new URLSearchParams(location.search).get('ui_layer')==='off')return undefined
    if(prefs.theme!=='auto')return prefs.theme
    return (main?.hass?.themes?.darkMode??matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'
  }
  const change=(update:Partial<Preferences>)=>{
    prefs={...prefs,...update}
    storageError=!save(user,prefs)
    refresh(true)
    window.dispatchEvent(new Event('ui-layer-change'))
  }
  function subscribe(h:HomeAssistant){
    const v=++version
    summaryHidden=new Set()
    void Promise.all(['climate','security','light','maintenance'].map(async key=>{
      try {
        const r=await h.connection.sendMessagePromise({type:'frontend/get_system_data',key})
        return Array.isArray(r?.value?.hidden)?r.value.hidden as string[]:[]
      }catch{return []}
    })).then(data=>{if(v===version){summaryHidden=new Set(data.flat());refresh(true)}})
    h.connection.subscribeMessage(({value})=>{
      if(v!==version)return
      hidden=value?.hiddenPanels||[];order=value?.panelOrder||[]
      refresh(true)
    },{type:'frontend/subscribe_user_data',key:'sidebar'}).then(off=>{
      if(v===version)unsubscribe=off
      else off()
    }).catch(()=>{})
  }
  function attach(el:Main,h:HomeAssistant){
    main=el;user=h.user.id;prefs=read(user,initial(h.user.is_admin))
    style=document.createElement('style')
    mount=document.createElement('ui-layer-root')
    const shadow=mount.attachShadow({mode:'open'})
    const sheet=document.createElement('style')
    sheet.textContent=css.replace(/:root(\[data-theme=[^\]]+\])/g,':host($1)').replaceAll(':root',':host')
    const content=document.createElement('div')
    shadow.append(sheet,content)
    el.shadowRoot!.append(style,mount)
    root=createRoot(content,{onUncaughtError:fail})
    subscribe(h)
    window.dispatchEvent(new Event('ui-layer-change'))
  }
  function refresh(force=false){
    if(location.href===broken)return
    try{
      const el=document.querySelector('home-assistant')?.shadowRoot?.querySelector<Main>('home-assistant-main')
      const h=el?.hass
      const path=location.pathname.replace(/\/+$/,'')||'/'
      const current=h?.panels?.[path.split('/')[1]]
      if(!el?.shadowRoot?.querySelector('ha-drawer partial-panel-resolver')||!h?.user||!h.states||h.kioskMode||!maySee(h,current)){
        if(root)cleanup()
        return
      }
      if(el!==main||h.user.id!==user||!mount?.isConnected||h.connection!==last?.connection){
        if(root)cleanup()
        attach(el,h)
        force=true
      }
      if(!force&&h===last&&location.href===url)return
      if(editing(path)){
        layout('off');root!.render(null);native=false;last=h;url=location.href;return
      }
      refreshProfiles(h)
      const session=personalized(h,profiles)
      const panel=session.panels[current.url_path]
      if(!panel){
        layout('off');root!.render(null);native=false;last=h;url=location.href;return
      }
      const target=mappedRoute(session,path,prefs)
      if(target){navigate(target,true);return}
      if(!fonts&&(prefs.enabled||['config','profile'].includes(panel.component_name)||location.search.includes('ui_layer=settings'))){
        fonts=true
        for(const [weight,src] of [['400',regular],['500',medium],['600',semibold]]){
          const face=new FontFace('Home Reactor Geist','url('+src+')',{weight,display:'swap'})
          document.fonts.add(face)
        }
      }
      last=h;url=location.href
      mount.dataset.theme=theme()||(h.themes?.darkMode?'dark':'light')
      mount.dataset.density=prefs.compact?'compact':'regular'
      root!.render(<Shell {...{path,hass:{...session,summaryHidden},layout,mount,prefs,change,native,show,panel,storageError,order,hidden}}/>)
    }catch{fail()}
  }
  const route=()=>{refresh(true);requestAnimationFrame(()=>refresh())}
  for(const name of ['location-changed','popstate','pageshow','ui-layer-pages'])window.addEventListener(name,route)
  window.addEventListener('storage',e=>{
    if(user&&e.key==='ui-layer:v1:'+user){
      prefs=read(user,initial(!!last?.user.is_admin))
      refresh(true)
      window.dispatchEvent(new Event('ui-layer-change'))
    }
  })
  // HA replaces hass on updates. One cheap identity check also catches reconnects, redirects
  // and sign-outs. Never patch its history, custom element setters, or WebSocket connection.
  window.setInterval(()=>{if(!document.hidden)refresh()},250)
  window.addEventListener('visibilitychange',route)
  queueMicrotask(route)
  return {...pages, React, mode, theme, setClassic(path:string,classic:boolean){
    if(prefs?.enabled&&prefs.classic.includes(path)!==classic)change({classic:switched(prefs,path)})
  }}
}
if(window===window.top&&!env.uiLayer&&new URLSearchParams(location.search).get('ui_layer')!=='off'){
  env.uiLayer=start()
  window.dispatchEvent(new Event('ui-layer-ready'))
}
