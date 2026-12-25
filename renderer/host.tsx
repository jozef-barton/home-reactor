import * as React from 'react'
import {createRoot,type Root} from 'react-dom/client'
import css from './style.css?inline'
import {Shell} from './Shell'
import {loadProfiles,personalized,sources,type Profiles} from './profiles'
import {editing,mappedRoute} from './replacements'
import {maySee,navigate,NativeHass,type HomeAssistant} from './api'
import * as pages from './pages'
import {isClassic,read,save,switched,type Preferences} from './prefs'
import {suspend} from './suspend'

type Main=HTMLElement&{hass?:HomeAssistant}
const env=window as typeof window&{homeReactor?:ReturnType<typeof start>}
const moduleUrl=new URL(import.meta.url)
const colorScheme=matchMedia('(prefers-color-scheme: dark)')
const nativeDesktop=matchMedia('(min-width:871px)')

function start(initial:boolean,release?:(handoff:boolean)=>void){
  let main:Main|undefined,mount:HTMLElement,style:CSSStyleSheet|undefined,root:Root|undefined
  let last:HomeAssistant|undefined,user='',url='',prefs:Preferences,native=false,storageError=false
  let profiles:Profiles=new Map(), providers='',request=0
  function refreshProfiles(h:HomeAssistant){
    const names=sources(h),index=JSON.stringify([names,h.connected])
    if(index===providers)return
    providers=index
    const current=++request
    profiles=new Map()
    if(names.length&&h.connected!==false)void loadProfiles(h,names,()=>current===request).then(value=>{
      if(request!==current)return
      profiles=value
      refresh(true)
    })
  }
  let summaryHidden=new Set<string>()
  let hidden:string[]=[],order:string[]=[],unsubscribe:(()=>void)|undefined,version=0
  let subscription:HomeAssistant['connection']|undefined
  function stopSubscriptions(){
    version++;unsubscribe?.();unsubscribe=undefined;subscription=undefined
    providers='';profiles=new Map();request++
    order=[];hidden=[];summaryHidden=new Set()
  }
  let broken='',fonts=false,cleaning=false
  let resume:(()=>void)|undefined
  const layout=(mode:'page'|'panel'|'off'|'rail')=>{
    if(!style)return
    release?.(mode==='page');release=undefined
    if(mode==='page'&&main)resume??=suspend(main)
    else {resume?.();resume=undefined}
    const width=mode==='rail'?68:236
    mount.toggleAttribute('native-desktop',nativeDesktop.matches)
    style.replaceSync(mode==='off'?'':mode==='page'?'ha-drawer{display:none!important}':
      nativeDesktop.matches?'ha-drawer{--ha-sidebar-width:'+width+'px!important}ha-sidebar{visibility:hidden!important}ha-drawer[type="modal"] partial-panel-resolver{margin-inline-start:'+width+'px}':
      'ha-drawer{--ha-sidebar-width:0px!important}ha-sidebar{visibility:hidden!important}')
  }
  const cleanup=()=>{
    cleaning=true
    const previous=root,host=main?.shadowRoot
    root=undefined;main=undefined;last=undefined
    layout('off')
    previous?.unmount();mount?.remove()
    if(host&&style)host.adoptedStyleSheets=host.adoptedStyleSheets.filter(s=>s!==style)
    style=undefined
    stopSubscriptions()
    user='';url='';native=false
    cleaning=false
  }
  function fail(){
    broken=location.href
    layout('off')
    if(mount)mount.hidden=true
    queueMicrotask(cleanup)
  }
  const show=(v:boolean)=>{if(!cleaning&&v!==native){native=v;refresh(true)}}
  const mode=(path:string)=>{
    if(!prefs?.enabled)return undefined
    if(new URLSearchParams(location.search).get('home_reactor')==='off')return false
    return !isClassic(prefs,path)
  }
  const theme=()=>{
    if(!user||!prefs?.enabled||isClassic(prefs,location.pathname)||new URLSearchParams(location.search).get('home_reactor')==='off')return undefined
    if(prefs.theme!=='auto')return prefs.theme
    return (main?.hass?.themes?.darkMode??colorScheme.matches)?'dark':'light'
  }
  const change=(update:Partial<Preferences>)=>{
    prefs={...prefs,...update}
    storageError=!save(user,prefs)
    refresh(true)
    window.dispatchEvent(new Event('home-reactor-change'))
  }
  function subscribe(h:HomeAssistant){
    subscription=h.connection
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
    main=el;user=h.user.id;prefs=read(user,initial)
    style=new CSSStyleSheet()
    mount=document.createElement('home-reactor-root')
    const shadow=mount.attachShadow({mode:'open'})
    const sheet=new CSSStyleSheet()
    sheet.replaceSync(css.replace(/:root(\[data-theme=[^\]]+\])/g,':host($1)').replaceAll(':root',':host'))
    const content=document.createElement('div')
    shadow.adoptedStyleSheets=[sheet]
    shadow.append(content)
    el.shadowRoot!.adoptedStyleSheets=[...el.shadowRoot!.adoptedStyleSheets,style]
    el.shadowRoot!.append(mount)
    root=createRoot(content,{onUncaughtError:fail})
    window.dispatchEvent(new Event('home-reactor-change'))
  }
  function refresh(force=false){
    if(cleaning||location.href===broken)return
    try{
      const el=document.querySelector('home-assistant')?.shadowRoot?.querySelector<Main>('home-assistant-main')
      const h=el?.hass
      const path=location.pathname.replace(/\/+$/,'')||'/'
      const current=h?.panels?.[path.split('/')[1]]
      if(!el?.shadowRoot?.querySelector('ha-drawer partial-panel-resolver')||!h?.user||!h.states||h.kioskMode||!maySee(h,current)){
        if(root)cleanup()
        return
      }
      if(el!==main||h.user.id!==user||!mount?.isConnected){
        if(root)cleanup()
        attach(el,h)
        force=true
      }
      const options=new URLSearchParams(location.search).get('home_reactor')==='settings'
      if(!force&&location.href===url&&(h===last||(!prefs.enabled&&!options)))return
      if(subscription&&(!prefs.enabled||subscription!==h.connection))stopSubscriptions()
      if(prefs.enabled&&!subscription&&h.connected!==false)subscribe(h)
      if(!prefs.enabled&&!options&&!['profile','config'].includes(current.component_name)){
        layout('off');root!.render(null);native=false;last=h;url=location.href;return
      }
      if(editing(path)){
        layout('off');root!.render(null);native=false;last=h;url=location.href;return
      }
      if(prefs.enabled)refreshProfiles(h)
      const session=prefs.enabled?personalized(h,profiles):h
      const panel=session.panels[current.url_path]
      if(!panel){
        layout('off');root!.render(null);native=false;last=h;url=location.href;return
      }
      const target=mappedRoute(session,path,prefs)
      if(target){navigate(target,true);return}
      if(!fonts&&(prefs.enabled||['config','profile'].includes(panel.component_name)||location.search.includes('home_reactor=settings'))){
        fonts=true
        for(const weight of ['400','500','600']){
          const file=`geist-sans-latin-${weight}-normal.woff2`
          const src=new URL(import.meta.env.DEV?'/node_modules/@fontsource/geist-sans/files/'+file:file,moduleUrl)
          const face=new FontFace('Home Reactor Geist',`url("${src.href}")`,{weight,display:'swap'})
          document.fonts.add(face)
        }
      }
      last=h;url=location.href
      mount.dataset.theme=theme()||(h.themes?.darkMode?'dark':'light')
      mount.dataset.density=prefs.compact?'compact':'regular'
      root!.render(<NativeHass.Provider value={h}>
        <Shell {...{path,hass:{...session,summaryHidden},layout,mount,prefs,change,native,show,panel,storageError,order,hidden}}/>
      </NativeHass.Provider>)
    }catch{fail()}
  }
  const route=()=>{refresh(true);requestAnimationFrame(()=>refresh())}
  for(const name of ['location-changed','popstate','pageshow','home-reactor-pages'])window.addEventListener(name,route)
  window.addEventListener('storage',e=>{
    if(user&&e.key==='home-reactor:v1:'+user){
      prefs=read(user,initial)
      refresh(true)
      window.dispatchEvent(new Event('home-reactor-change'))
    }
  })
  // HA replaces hass on updates. One cheap identity check also catches reconnects, redirects
  // and sign-outs. Never patch its history, custom element setters, or WebSocket connection.
  function checkHost(){
    if(!document.hidden)refresh()
    window.setTimeout(checkHost,main&&!prefs.enabled?2000:250)
  }
  colorScheme.addEventListener('change',route)
  nativeDesktop.addEventListener('change',()=>{
    if(native&&prefs?.enabled)layout(prefs.collapsed?'rail':'panel')
  })
  window.addEventListener('visibilitychange',route)
  queueMicrotask(checkHost)
  return {...pages, React, mode, theme, setClassic(path:string,classic:boolean){
    if(prefs?.enabled&&prefs.classic.includes(path)!==classic)change({classic:switched(prefs,path)})
  }}
}
export function install(initial:boolean,release?:(handoff:boolean)=>void){
  if(env.homeReactor)return
  env.homeReactor=start(initial,release)
  window.dispatchEvent(new Event('home-reactor-ready'))
}
