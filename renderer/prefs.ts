export type Preferences = {
  enabled: boolean
  classic: string[]
  theme:'light'|'dark'|'auto'
  compact:boolean
  collapsed:boolean
}
export const defaults:Preferences={enabled:false,classic:[],theme:'auto',compact:false,collapsed:false}
const key=(user:string)=>'home-reactor:v1:'+user
export function read(user:string,initial=false):Preferences {
  try {
    const raw = JSON.parse(localStorage.getItem(key(user)) || '{}')
    return {
      enabled:raw.enabled===undefined?initial:raw.enabled===true,collapsed:raw.collapsed===true,compact:raw.compact===true,
      theme:['dark','light'].includes(raw.theme)?raw.theme:'auto',
      classic:Array.isArray(raw.classic)?raw.classic.filter((s:unknown)=>typeof s==='string'):[]
    }
  } catch {return {...defaults,enabled:initial}}
}
export function save(user:string,prefs:Preferences) {
  try {localStorage.setItem(key(user),JSON.stringify(prefs));return true}
  catch {return false}
}
export function switched(prefs:Preferences,path:string) {
  return prefs.classic.includes(path)?prefs.classic.filter(p=>p!==path):[...prefs.classic,path]
}
export const isClassic=(prefs:Preferences,path:string) => prefs.classic.some(p=>p===path || path.startsWith(p+'/'))

