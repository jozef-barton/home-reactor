import {isClassic,read} from './prefs'
import {suspend} from './suspend'
import type {HomeAssistant} from './api'

// Wait for the signed-in account before fetching React. The original panel
// remains usable even when the optional bundle cannot load.
function watch(){
  const initial=new URL(import.meta.url).searchParams.get('default')==='all'
  const controller=new AbortController()
  let timer:number|undefined
  function check(){
    clearTimeout(timer)
    const main=document.querySelector('home-assistant')?.shadowRoot
      ?.querySelector<HTMLElement & {hass?:HomeAssistant}>('home-assistant-main')
    const h=main?.hass
    if(main&&h?.user&&!h.kioskMode){
      const panel=h.panels?.[location.pathname.split('/')[1]]
      const prefs=read(h.user.id,initial)
      if(prefs.enabled||['profile','config'].includes(panel?.component_name)||
          new URLSearchParams(location.search).get('home_reactor')==='settings'){
        controller.abort()
        // Don't give the dashboard a head start while React downloads. A
        // stalled download must give control back to the original automatically.
        const resume=prefs.enabled&&panel?.component_name==='lovelace'&&!isClassic(prefs,location.pathname)?
          suspend(main):undefined
        const timeout=window.setTimeout(()=>resume?.(),4000)
        void import('./host').then(({install})=>install(initial,handoff=>{
          clearTimeout(timeout)
          resume?.(handoff)
        })).catch(()=>{clearTimeout(timeout);resume?.()})
        return
      }
    }
    // HA may replace the signed-in account without a navigation event.
    timer=window.setTimeout(check,h?.user?2000:performance.now()<15000?16:250)
  }
  for(const event of ['location-changed','popstate','pageshow','storage','visibilitychange']){
    window.addEventListener(event,check,{signal:controller.signal})
  }
  check()
}
if(window===window.top&&window.CSS?.supports('color','light-dark(white, black)')&&
   new URLSearchParams(location.search).get('home_reactor')!=='off')watch()
