export type Fields = Record<string, unknown>
export type Command = (
  | {kind:'info'; id:string}
  | {kind:'navigate'; path:string}
  | {kind:'event'; detail:Fields}
  | {kind:'service'; domain:string; service:string; data?:Fields; target?:Fields}
) & {confirm?:string}
export type Dispatch = (command:Command)=>Promise<void>
export type Actions = {tap?:Command; hold?:Command; double?:Command}
export const gestures = ['tap_action','hold_action','double_tap_action']
export const record = (v:unknown):v is Fields => !!v && typeof v==='object' && !Array.isArray(v)
export const only = (v:Fields, keys:string[]) => Object.keys(v).every(k=>keys.includes(k))
export const canToggle = (id:string) => /^(light|switch|input_boolean|fan|automation)\./.test(id)
export const service = (id:string, name:string, data?:Fields):Command =>
  ({kind:'service', domain:id.split('.')[0], service:name, data, target:{entity_id:id}})
export const info = (id:string):Command => ({kind:'info',id})

// Undefined (omitted) uses a default. An unknown action rejects the whole
// interpretation: never silently turn an explicit gesture into a default one.
export function actions(config:Fields, id:string, defaults:Actions):Actions|null {
  const result = {...defaults}
  for (const key of ['tap','hold','double'] as const) {
    const field = key==='double'?'double_tap_action':`${key}_action`
    if (!(field in config)) continue
    const a = config[field]
    if (!record(a)) return null
    const allowed = ['action','confirmation']
    let command:Command
    switch (a.action) {
      case 'fire-dom-event':
        command={kind:'event',detail:a}
        break
      case 'none':
        if (!only(a,['action'])) return null
        delete result[key]
        continue
      case 'more-info': {
        const entity = a.entity ?? id
        if (!only(a,[...allowed,'entity']) || typeof entity!=='string' || !entity) return null
        command = info(entity)
        break
      }
      case 'toggle':
        if (!only(a,allowed) || !canToggle(id)) return null
        command = service(id,'toggle')
        break
      case 'navigate':
        if (!only(a,[...allowed,'navigation_path']) || typeof a.navigation_path!=='string' ||
            !/^\/(?![\\/])/.test(a.navigation_path) || /[\t\r\n]/.test(a.navigation_path)) return null
        command = {kind:'navigate',path:a.navigation_path}
        break
      case 'perform-action':
      case 'call-service': {
        if (!only(a,[...allowed,'service','perform_action','data','service_data','target'])) return null
        if (('service' in a && 'perform_action' in a) || ('data' in a && 'service_data' in a)) return null
        const name = a.perform_action ?? a.service
        const data = a.data ?? a.service_data
        if (a.data===null || a.service_data===null || typeof name!=='string' || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(name) ||
            (data!==undefined && !record(data)) || (a.target!==undefined && !record(a.target))) return null
        const [domain, service] = name.split('.')
        command = {kind:'service',domain,service,data,target:a.target}
        break
      }
      default:return null
    }
    if (a.confirmation!==undefined && a.confirmation!==false) {
      const c = a.confirmation
      if (c!==true && (!record(c) || !only(c,['text']) || (c.text!==undefined && typeof c.text!=='string'))) return null
      command.confirm = c!==true && typeof c.text==='string' && c.text ? c.text : 'Run this action?'
    }
    result[key] = command
  }
  return result
}

// Shared by React and plain DOM buttons. One gesture produces at most one
// command. A scroll, cancelled pointer or unmount must not fire a late tap.
export function bindGestures(el:HTMLButtonElement, read:()=>Actions, run:(command:Command)=>void) {
  const controller = new AbortController()
  const options = {signal:controller.signal}
  let hold:number|undefined, tap:number|undefined, suppress=false
  let down:PointerEvent|undefined
  const cancel = () => {
    clearTimeout(hold)
    down=undefined
  }
  const fire = (key:keyof Actions) => {
    const command=read()[key]
    if (!command || !el.isConnected || el.disabled) return
    if(command.kind==='event'){
      if(!command.confirm||window.confirm(command.confirm)){
        el.dispatchEvent(new CustomEvent('ll-custom',{bubbles:true,composed:true,detail:structuredClone(command.detail)}))
      }
    }else run(command)
  }
  el.addEventListener('pointerdown',e=>{
    if (e.button!==0 || !e.isPrimary) return
    cancel()
    suppress=false
    down=e
    if (read().hold) hold=window.setTimeout(()=>{
      suppress=true
      clearTimeout(tap); tap=undefined
      fire('hold')
    },500)
  },options)
  el.addEventListener('pointermove',e=>{
    if (down && Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>10) {
      suppress=true
      cancel()
    }
  },options)
  el.addEventListener('pointerup',cancel,options)
  el.addEventListener('pointercancel',()=>{suppress=true;cancel()},options)
  el.addEventListener('pointerleave',cancel,options)
  el.addEventListener('contextmenu',e=>{if(read().hold)e.preventDefault()},options)
  el.addEventListener('keydown',e=>{
    if (e.key!=='Enter' || !(e.altKey || e.shiftKey)) return
    e.preventDefault()
    if (!e.repeat) fire(e.altKey?'hold':'double')
  },options)
  el.addEventListener('click',e=>{
    cancel()
    if (e.detail && suppress) {suppress=false;return}
    if (!read().double || !e.detail) {clearTimeout(tap);tap=undefined;fire('tap');return}
    if (tap!==undefined) {
      clearTimeout(tap);tap=undefined
      fire('double')
    } else tap=window.setTimeout(()=>{tap=undefined;fire('tap')},300)
  },options)
  return ()=>{cancel();clearTimeout(tap);controller.abort()}
}
