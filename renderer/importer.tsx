import {createContext,useContext,useEffect,useLayoutEffect,useMemo,useRef,useState,type ReactNode} from 'react'
import {ChevronLeft} from 'lucide-react'
import {navigate,NativeHass,original,useLoad,usePage,ws,State,words,type HomeAssistant,type PageProps} from './api'
import {EntityRow,Heading,Section} from './components'

type Managed = {entity?:string;visibility?:unknown[];disabled?:boolean}
type Card = Managed & {
  type:string; title?:string; name?:string; heading?:string
  entities?:(string|{entity?:string;name?:string})[]; cards?:Card[]; card?:Card; conditions?:unknown[]
  [key:string]:unknown
}
type Badge = string | Partial<Card>
type Group = Managed & {type?:string;title?:string;strategy?:unknown;cards?:Card[];sections?:Group[];badges?:Badge[]}
type View = {
  path?:string;title?:string;type?:string;subview?:boolean;back_path?:string;visible?:boolean|{user:string}[]
  cards?:Card[];sections?:Group[];badges?:Badge[];strategy?:unknown;panel?:boolean
  header?:{card?:Card;layout?:'start'|'center'|'responsive';badges_position?:'top'|'bottom';badges_wrap?:'scroll'|'wrap'}
  footer?:{card?:Card;max_width?:number}
  sidebar?:Managed & {sections?:Group[];sidebar_label?:string;content_label?:string}
}
type Dashboard = {views?:View[];strategy?:unknown}
type Embedded = HTMLElement & {hass?:HomeAssistant;layout?:string;preview?:boolean}
type Subscription = {update:(h:HomeAssistant)=>void;unsubscribe:()=>void}
type Helpers = {
  createCardElement:(card:Card)=>Embedded
  createBadgeElement?:(card:Card)=>Embedded
  subscribeVisibility?:(h:HomeAssistant,conditions:unknown[],change:(status:'visible'|'hidden'|'unknown',error?:string)=>void,context:{entity_id?:string})=>Subscription
}

export function fetchDashboard(h:HomeAssistant,id:string):Promise<Dashboard>{
  return ws(h,'lovelace/config',{url_path:id,force:false})
}
export const viewPath=(panel:string,v:View,i:number)=>'/'+panel+'/'+encodeURIComponent(v.path||String(i))
export const viewTitle=(v:View,i:number)=>v.title||(v.path?words(v.path):'View '+(i+1))
export function visible(v:View,h:HomeAssistant) {
  return v.visible===undefined||v.visible===true||(Array.isArray(v.visible)&&v.visible.some(rule=>rule.user===h.user.id))
}

const plain=(card:object,fields:string[])=>Object.keys(card).every(k=>fields.includes(k))
// Keep actions, templates, formatting, features and confirmations in HA's renderer.
export function convert(card:Card) {
  const layout=['type','grid_options','view_layout','visibility','disabled']
  if (card.type==='heading'&&plain(card,[...layout,'heading','heading_style'])) return 'heading'
  if (['entity','tile'].includes(card.type)&&card.entity&&plain(card,[...layout,'entity','name'])) return 'single'
  if (card.type==='entities'&&Array.isArray(card.entities)&&card.show_header_toggle===false&&
    plain(card,[...layout,'title','entities','show_header_toggle'])&&
    card.entities.every(row=>typeof row==='string'||(row?.entity&&plain(row,['entity','name']))))return 'list'
  if (['horizontal-stack','vertical-stack','grid'].includes(card.type)&&Array.isArray(card.cards)&&plain(card,[...layout,'title','cards','columns','square']))return 'group'
  if (card.type==='conditional'&&card.card&&Array.isArray(card.conditions)&&card.conditions.length&&
    card.conditions.every(c=>c&&typeof c==='object'&&'condition' in c&&typeof c.condition==='string')&&
    plain(card,[...layout,'conditions','card']))return 'conditional'
  return 'native'
}

const panelView=(v:View)=>v.type==='panel'||v.panel===true
const picture=(c:Card)=>['picture','picture-entity','picture-glance'].includes(c.type)
const containsPhoto=(c:Card):boolean=>picture(c)||(convert(c)==='group'&&c.cards!.some(containsPhoto))

// Only handle a condition if we own the wrapper at that exact level. In particular, never pass
// a condition buried inside an opaque custom card to a bare element factory. Column conditions
// depend on HA's own grid measurements, so leave those views intact as well.
function supported(view:View) {
  if (view.strategy||!['sections','masonry','sidebar','panel',undefined].includes(view.type)) return false
  if (panelView(view)&&((view.cards?.length||0)>1||view.sections?.length)) return false
  if (view.cards?.length&&view.sections?.length) return false
  const managed=new Set<object>()
  const badges=(items:Badge[]=[])=>items.forEach(b=>{if(b&&typeof b==='object')managed.add(b)})
  const card=(c?:Card)=>{
    if(!c)return
    managed.add(c)
    if(convert(c)==='group')c.cards!.forEach(card)
    if(convert(c)==='conditional')card(c.card)
  }
  const section=(s:Group):boolean=>{
    if(!s||s.strategy||(s.type&&s.type!=='grid'))return false
    managed.add(s)
    s.cards?.forEach(card)
    badges(s.badges)
    return s.sections?.every(section)??true
  }
  view.cards?.forEach(card)
  badges(view.badges)
  card(view.header?.card)
  card(view.footer?.card)
  if(view.sidebar)managed.add(view.sidebar)
  if(view.sections?.some(s=>!section(s))||view.sidebar?.sections?.some(s=>!section(s)))return false
  const safe=(value:unknown):boolean=>{
    if(!value||typeof value!=='object')return true
    if('visibility' in value&&(!managed.has(value)||!Array.isArray(value.visibility)))return false
    if('condition' in value&&value.condition==='view_columns')return false
    return Object.values(value).every(safe)
  }
  return safe(view)
}

// Preview routing without instantiating cards, subscribing or exposing gated contents.
export function inventory(view:View,hass:HomeAssistant) {
  const react:string[]=[], native:string[]=[]
  let gated=false
  const skip=(item:Managed)=>{
    if(item.disabled)return true
    if(!item.visibility?.length)return false
    gated=true
    return true
  }
  const visit=(c?:Card)=>{
    if(!c||skip(c))return
    const kind=convert(c)
    if(kind==='conditional'){gated=true;return}
    if(kind==='group'){c.cards!.forEach(visit);return}
    const missing=kind==='single'?!hass.states[c.entity!]:kind==='list'&&
      c.entities!.some(row=>!hass.states[typeof row==='string'?row:row.entity!])
    const target=kind==='native'||missing?native:react
    target.push(c.type)
  }
  const group=(g:Group)=>{
    if(skip(g))return
    g.cards?.forEach(visit)
    g.sections?.forEach(group)
    g.badges?.forEach(b=>{if(typeof b==='string'||(b&&!skip(b)))native.push('badge')})
  }
  try {
    if(!supported(view))return null
    visit(view.header?.card)
    group({cards:view.cards,sections:view.sections,badges:view.badges})
    if(view.sidebar)group(view.sidebar)
    visit(view.footer?.card)
    return {react,native,gated}
  } catch {return null}
}

// HA installs these helpers when its first Lovelace panel loads. Share one wait per view.
async function loadHelpers() {
  const env=window as Window & {loadCardHelpers?:()=>Promise<Helpers>}
  for(let i=0;i<50&&!env.loadCardHelpers;i++)await new Promise(r=>setTimeout(r,100))
  if(!env.loadCardHelpers)throw Error('No dashboard helpers')
  return env.loadCardHelpers()
}
const Runtime=createContext<{helpers:()=>Promise<Helpers>;fallback:()=>void}|null>(null)

function Gate({item,children}:{item:Managed;children:ReactNode}) {
  if(item.disabled)return null
  return item.visibility?.length?<Conditional item={item}>{children}</Conditional>:children
}

function Conditional({item,children}:{item:Managed;children:ReactNode}) {
  const hass=useContext(NativeHass)!
  // The standard helper bundle doesn't export a visibility subscription on all
  // versions. Evaluate only unambiguous state comparisons; never guess other rules.
  const results=item.visibility!.map(rule=>{
    if(!rule||typeof rule!=='object'||!plain(rule,['condition','entity','state','state_not']))return
    if(!('condition' in rule&&rule.condition==='state'&&'entity' in rule&&typeof rule.entity==='string'))return
    const value=hass.states[rule.entity]?.state
    if(value===undefined||('state' in rule)===('state_not' in rule))return
    const expected='state' in rule?rule.state:'state_not' in rule?rule.state_not:null
    const values=Array.isArray(expected)?expected:[expected]
    if(!values.length||values.some(v=>typeof v!=='string'))return
    return values.includes(value)===('state' in rule)
  })
  if(results.every(r=>r!==undefined))return results.every(Boolean)?children:null
  return <SubscribedCondition item={item}>{children}</SubscribedCondition>
}

function SubscribedCondition({item,children}:{item:Managed;children:ReactNode}) {
  const hass=useContext(NativeHass)!,{helpers,fallback}=useContext(Runtime)!
  const latest=useRef(hass), subscription=useRef<Subscription|null>(null)
  const [allowed,set]=useState(false)
  useLayoutEffect(()=>{
    latest.current=hass
    try {subscription.current?.update(hass)} catch {set(false);fallback()}
  },[hass,fallback])
  useLayoutEffect(()=>{
    let active=true
    set(false)
    helpers().then(api=>{
      if(!active)return
      if(!api.subscribeVisibility){fallback();return}
      subscription.current=api.subscribeVisibility(latest.current,structuredClone(item.visibility!), (status,error)=>{
        if(!active)return
        set(!error&&status==='visible')
        if(error)fallback()
      },{entity_id:item.entity})
    }).catch(()=>{if(active)fallback()})
    return ()=>{
      active=false
      const off=subscription.current
      subscription.current=null
      off?.unsubscribe()
    }
  },[item.visibility,item.entity,helpers,fallback])
  // Hide pending as well as denied items. No protected card is created until HA says yes.
  return allowed?children:null
}

// card-mod hooks the first render, including nested cards and entity rows.
// HA can expose its factories before dashboard resources finish loading.
function usesCardMod(value:unknown):boolean {
  return !!value&&typeof value==='object'&&('card_mod' in value||Object.values(value).some(usesCardMod))
}

function Native({config,badge=false,panel=false}:{config:Card;badge?:boolean;panel?:boolean}) {
  const hass=useContext(NativeHass)!,{helpers,fallback}=useContext(Runtime)!
  const latest=useRef(hass),root=useRef<HTMLDivElement>(null)
  const [revision,rebuild]=useState(0)
  const [unsupported,setUnsupported]=useState(false)
  useLayoutEffect(()=>{
    latest.current=hass
    const el=root.current?.firstElementChild as Embedded|null
    if(el)try{el.hass=hass}catch{fallback()}
  },[hass,fallback])
  useLayoutEffect(()=>{
    let active=true, el:Embedded|undefined, timer:number|undefined
    const mount=root.current!
    const upgrade=(event:Event)=>{
      event.stopPropagation()
      if(!el||!active)return
      try{
        if(panel)el.layout='panel'
        el.preview=false
        el.hass=latest.current
      }catch{fallback()}
    }
    const retry=(event:Event)=>{
      event.stopPropagation()
      if(active)rebuild(v=>v+1)
    }
    const unavailable=()=>{if(active)setUnsupported(true)}
    setUnsupported(false)
    helpers().then(async api=>{
      if(!customElements.get('card-mod')&&usesCardMod(config)){
        // Styling is optional: an absent resource should not hide usable controls.
        // Avoid retaining a whenDefined callback indefinitely on missing resources.
        for(let i=0;i<30&&active&&!customElements.get('card-mod');i++){
          await new Promise(resolve=>setTimeout(resolve,100))
        }
      }
      if(!active)return
      const copy=structuredClone(config)
      try {el=badge?api.createBadgeElement?.(copy):api.createCardElement(copy)}
      catch {unavailable();return}
      if(!el){unavailable();return}
      // A lazy custom element can start as a hidden error card. HA emits ll-rebuild on
      // registration, and ll-upgrade when a built-in element receives its implementation.
      el.addEventListener('ll-rebuild',retry,{once:true})
      el.addEventListener('ll-upgrade',upgrade,{once:true})
      if(el.localName==='hui-error-card'||el.localName==='hui-error-badge'){
        if(el.style.display==='none')timer=window.setTimeout(unavailable,6000)
        else unavailable()
        return
      }
      if(panel)el.layout='panel'
      el.preview=false
      el.hass=latest.current
      mount.replaceChildren(el)
    }).catch(()=>{if(active)fallback()})
    return ()=>{
      active=false
      clearTimeout(timer)
      el?.removeEventListener('ll-rebuild',retry)
      el?.removeEventListener('ll-upgrade',upgrade)
      mount.replaceChildren()
    }
  },[config,badge,panel,revision,helpers,fallback])
  const extra=picture(config)?' importPhoto':config.type==='markdown'?' importMarkdown':''
  return <>
    <div className={badge?'importBadge':'nativeCard importNative'+extra} hidden={unsupported} ref={root}/>
    {unsupported&&<div className="card item" role="status">
      {badge?'Badge':'Card'} unavailable: {config.type}. <button className="link" onClick={original}>Open original</button>
    </div>}
  </>
}

function Badges({items,scroll=false}:{items?:Badge[];scroll?:boolean}) {
  const badges=useMemo<Card[]>(()=>items?.filter(Boolean).map(b=>typeof b==='string'?
    {type:'entity',entity:b,show_name:true}:{...b,type:b.type||'entity'})||[],[items])
  if(!badges.length)return null
  return <div className={'importBadges'+(scroll?' scrolling':'')} role="group" aria-label="Badges">
    {badges.map((b,i)=><Gate key={i} item={b}><Native config={b} badge/></Gate>)}
  </div>
}

function CardView({card,panel=false}:{card:Card;panel?:boolean}) {
  const {hass}=usePage(),kind=convert(card)
  let content:ReactNode
  if(kind==='heading')content=<h2 className="groupTitle">{card.heading}</h2>
  else if(kind==='conditional')content=<Conditional item={{visibility:card.conditions}}>
    <CardView card={card.card!}/>
  </Conditional>
  else if(kind==='group'){
    const stacked=card.type==='vertical-stack'
    const columns=card.type==='horizontal-stack'?card.cards!.length:Number(card.columns)||3
    content=<div className={stacked?'stack importStack':'importCards'}
      style={stacked?undefined:{gridTemplateColumns:'repeat('+Math.max(1,Math.min(12,Math.floor(columns)))+',minmax(0,1fr))'}}>
      {card.title&&<h2 className="groupTitle">{card.title}</h2>}
      {card.cards!.map((child,i)=>child&&<CardView key={i} card={child}/>)}
    </div>
  } else if(kind==='single'||kind==='list'){
    const rows=kind==='list'?card.entities!.map(r=>typeof r==='string'?{entity:r}:r):[card]
    if(rows.every(r=>r.entity&&hass.states[r.entity]))content=<Section title={card.title}>
      {rows.map((row,i)=><EntityRow key={i} entity={hass.states[row.entity!]} label={row.name} readOnly={card.type==='entity'}/>)}
    </Section>
  }
  return <Gate item={card}>{content||<Native config={card} panel={panel}/>}</Gate>
}

function Groups({items}:{items:Group[]}) {
  return items.map((s,i)=><Gate key={i} item={s}><div className="stack importGroup">
    {s.title&&<h2>{s.title}</h2>}
    <Badges items={s.badges}/>
    {s.cards?.map((c,j)=>c&&<CardView card={c} key={j}/>)}
    {!!s.sections?.length&&<Groups items={s.sections}/>}
  </div></Gate>)
}

function ViewNav({views,id,current}:{views:View[];id:string;current:number}) {
  const {hass}=usePage()
  const nav=useRef<HTMLElement>(null)
  const view=views[current]
  const links=views.map((v,i)=>({v,i})).filter(({v})=>!v.subview&&visible(v,hass))
  useLayoutEffect(()=>{
    const el=nav.current, active=el?.querySelector<HTMLElement>('[aria-current]')
    if(!el||!active)return
    const r=el.getBoundingClientRect(), a=active.getBoundingClientRect()
    if(a.left<r.left||a.right>r.right)el.scrollLeft+=a.left-r.left-(r.width-a.width)/2
  },[current])
  if(view.subview){
    const back=view.back_path&&/^\/(?![\/\\])/.test(view.back_path)?view.back_path:'/'+id
    return <div><button className="link" onClick={()=>navigate(back)}><ChevronLeft aria-hidden/>Back to dashboard</button></div>
  }
  if(links.length<2)return null
  return <nav ref={nav} className="tabs importTabs" aria-label="Dashboard views">
    {links.map(({v,i})=><button key={i} aria-current={current===i?'page':undefined}
      onClick={()=>navigate(viewPath(id,v,i))}>{viewTitle(v,i)}</button>)}
  </nav>
}

type Show=(v:boolean)=>void
export function KeepPanel({show}:{show:Show}){
  useLayoutEffect(()=>{show(true);return ()=>show(false)},[show])
  return null
}

function DashboardView({views,id,current,title,show}:{views:View[];id:string;current:number;title:string;show:Show}) {
  const [failed,setFailed]=useState(false)
  const view=views[current],{header,footer,sidebar}=view
  const runtime=useMemo(()=>{
    let request:Promise<Helpers>|undefined
    return {helpers:()=>request??=loadHelpers(),fallback:()=>setFailed(true)}
  },[])
  const safe=useMemo(()=>supported(view),[view])
  if(failed||!safe)return <KeepPanel show={show}/>
  const panel=panelView(view),gallery=panel&&view.cards?.some(containsPhoto)
  const badges=<Badges items={view.badges} scroll={header?.badges_wrap==='scroll'}/>
  const body=<div className={panel?'importPanel'+(gallery?' importGallery':''):'importGrid'}>
    {view.sections?.length?<Groups items={view.sections}/>:view.cards?.map((c,i)=>c&&<CardView card={c} panel={panel} key={i}/>)}
  </div>
  return <Runtime.Provider value={runtime}>
    <div className="importPage stack">
      {panel||header?.card?<h1 className="importTitle">{title}</h1>:<Heading title={title}/>}
      <ViewNav views={views} id={id} current={current}/>
      {(header?.card||!!view.badges?.length)&&<div className={'importHeader '+(header?.layout||'responsive')}>
        {header?.badges_position==='top'&&badges}
        {header?.card&&<CardView card={header.card}/>}
        {header?.badges_position!=='top'&&badges}
      </div>}
      {sidebar?.sections?.length?<div className="dashboard">
        <div className="stack">{sidebar.content_label&&<h2>{sidebar.content_label}</h2>}{body}</div>
        <Gate item={sidebar}><div className="stack">{sidebar.sidebar_label&&<h2>{sidebar.sidebar_label}</h2>}<Groups items={sidebar.sections}/></div></Gate>
      </div>:body}
      {footer?.card&&<div className="importFooter" style={{maxWidth:footer.max_width||600}}><CardView card={footer.card}/></div>}
      {!view.cards?.length&&!view.sections?.length&&!header?.card&&!view.badges?.length&&!footer?.card&&!sidebar?.sections?.length&&
        <Section><p>This view has no cards.</p><button className="link" onClick={original}>Edit in Home Assistant</button></Section>}
    </div>
  </Runtime.Provider>
}

export function Imported({panel,path,title,hass,show,classic}:PageProps & {show:Show;classic:string[]}) {
  const id=panel.url_path
  const result=useLoad(id+':'+hass.connected,()=>fetchDashboard(hass,id))
  useEffect(()=>{
    let done=false,stop:(()=>void)|undefined
    const conn=hass.connection as typeof hass.connection & {subscribeEvents?:(cb:(ev:{data?:{url_path?:string}})=>void,event:string)=>Promise<()=>void>}
    conn.subscribeEvents?.(e=>{if((e.data?.url_path??'lovelace')===id)result.retry()},'lovelace_updated')
      .then(off=>{if(done)off();else stop=off}).catch(()=>{})
    return ()=>{done=true;stop?.()}
  },[id,hass.connection])
  const keep=<KeepPanel show={show}/>
  if(result.failed)return keep
  return <State result={result}>{data=>{
    if(!data?.views?.length||data.strategy||path.split('/').length>3)return keep
    const views=data.views.filter(Boolean)
    let slug:string
    try{slug=decodeURIComponent(path.split('/')[2]||'')}catch{return keep}
    let current=!slug?views.findIndex(v=>!v.subview&&visible(v,hass)):views.findIndex(v=>v.path===slug)
    if(current<0&&/^\d+$/.test(slug))current=Number(slug)
    const view=views[current]
    if(!view||!visible(view,hass)||classic.includes(viewPath(id,view,current)))return keep
    return <DashboardView key={current} views={views} id={id} current={current} title={title} show={show}/>
  }}</State>
}
