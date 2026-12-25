// HA's router and hui-root replace their last child on navigation and write
// fresh inputs to it between navigations. Leave a lightweight slot there.
// Keep Lovelace's config host for resources and dashboard-scoped templates,
// but disconnect the view itself so its cards release their subscriptions.
type Inputs={hass?:unknown;narrow?:boolean;route?:unknown;panel?:unknown;lovelace?:unknown}
type Slot=HTMLElement & Inputs
const parked=new WeakMap<Slot,Slot>()

export function suspend(main:HTMLElement){
  let active=true
  let previous:Slot|undefined
  const observer=new MutationObserver(sync)
  function restore(slot:Slot){
    const original=parked.get(slot)
    if(!original||!slot.parentNode)return
    for(const key of ['hass','narrow','panel','route','lovelace'] as const){
      if(Object.hasOwn(slot,key))Object.assign(original,{[key]:slot[key]})
    }
    slot.replaceWith(original)
  }
  function watch(root:Node|null|undefined){
    if(root)observer.observe(root,{childList:true})
  }
  function sync(){
    observer.disconnect()
    const host=main.shadowRoot
    const drawer=host?.querySelector('ha-drawer')
    const router=drawer?.querySelector('partial-panel-resolver')
    const panel=router?.lastElementChild
    const dashboard=panel?.localName==='ha-panel-lovelace'?panel.shadowRoot:null
    const root=dashboard?.querySelector('hui-root')?.shadowRoot
    const view=root?.getElementById('view')
    const el=(dashboard?view:router)?.lastElementChild as Slot|null
    if(previous&&previous!==el)restore(previous)
    previous=undefined
    if(el){
      if(!active)restore(el)
      else if(parked.has(el))previous=el
      else if(el.localName==='hui-view'||/^ha-panel-(home|config|profile|history|logbook|energy|light|climate|security|maintenance|media-browser|map|calendar|todo)$/.test(el.localName)){
        const slot=document.createElement('div')
        parked.set(slot,el)
        el.replaceWith(slot)
        previous=slot
      }
    }
    if(active){
      for(const node of [host,drawer,router,dashboard,root,view])watch(node)
    }
  }
  sync()
  return (handoff=false)=>{
    if(!active)return
    active=false
    if(handoff)observer.disconnect()
    else sync()
  }
}
