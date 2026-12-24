import {read} from './prefs'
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
    if(h?.user&&!h.kioskMode){
      const panel=h.panels?.[location.pathname.split('/')[1]]
      if(read(h.user.id,initial).enabled||['profile','config'].includes(panel?.component_name)||
          new URLSearchParams(location.search).get('home_reactor')==='settings'){
        controller.abort()
        void import('./host').then(({install})=>install(initial)).catch(()=>{})
        return
      }
    }
    // HA may replace the signed-in account without a navigation event.
    timer=window.setTimeout(check,h?.user?2000:250)
  }
  for(const event of ['location-changed','popstate','pageshow','storage','visibilitychange']){
    window.addEventListener(event,check,{signal:controller.signal})
  }
  check()
}
if(window===window.top&&window.CSS?.supports('color','light-dark(white, black)')&&
   new URLSearchParams(location.search).get('home_reactor')!=='off')watch()
