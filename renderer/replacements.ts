import {maySee,type HomeAssistant,type Panel} from './api'
import {isClassic,type Preferences} from './prefs'

export type LinkedView = {tab:string;title:string;path:string;detailPrefix?:string}
type Replacement = {source:string;views:LinkedView[]}
const key=/^[a-zA-Z0-9_-]+$/
export function replacement(panel:Panel,hass:HomeAssistant):Replacement|undefined {
  const config=panel.config?.home_reactor
  if(!maySee(hass,panel)||panel.component_name!=='custom'||!config||
    typeof config.source!=='string'||!/^\/[\w-]+$/.test(config.source)) return
  const old=hass.panels[config.source.slice(1)]
  if(!maySee(hass,old)||old.component_name!=='lovelace'||!Array.isArray(config.views)||!config.views.length)return
  if(config.views.some((v:LinkedView)=>!v||typeof v.title!=='string'||typeof v.tab!=='string'||typeof v.path!=='string'||!key.test(v.tab)||!key.test(v.path)||(v.detailPrefix&&!key.test(v.detailPrefix))))return
  return config
}
export function editing(path:string) {
  const params=new URLSearchParams(location.search)
  return ['edit','edit_mode','edit_dashboard','edit_view'].some(k=>params.has(k))||
    /\/(edit|new|create|duplicate|editor)(\/|$)/.test(path)
}
// A local app can have a companion dashboard with the same slug. Only opt in if its
// owner has explicitly labeled the accessible Lovelace panel as the classic version.
export function localOriginal(h:HomeAssistant, panel:Panel){
  if(!maySee(h,panel)||!/^local_[a-z0-9_]+$/.test(panel.url_path)||panel.component_name==='lovelace')return
  const old=h.panels[panel.url_path.slice(6).replaceAll('_','-')]
  if(maySee(h,old)&&old.component_name==='lovelace'&&/\(classic\)\s*$/i.test(old.title||''))return '/'+old.url_path
}

function viewFor(map:Replacement,path:string) {
  const slug=path.slice(map.source.length+1)
  return slug?map.views.find(v=>v.path===slug||!!v.detailPrefix&&slug.startsWith(v.detailPrefix)):map.views[0]
}

// A direct bookmark to a disabled view must not fall through to automatic import.
export function useOriginalSource(h:HomeAssistant,path:string,prefs:Preferences) {
  const source=h.panels[path.split('/')[1]]
  if(source?.component_name!=='lovelace')return false
  for(const panel of Object.values(h.panels)){
    if(localOriginal(h,panel)==='/'+source.url_path)return true
    const map=replacement(panel,h)
    if(map?.source!=='/'+source.url_path)continue
    const v=viewFor(map,path)
    if(v&&isClassic(prefs,'/'+panel.url_path+'/'+v.tab))return true
  }
  return false
}
export function mappedRoute(h:HomeAssistant,path:string,prefs:Preferences) {
  if(!prefs.enabled||editing(path))return
  const args=new URLSearchParams(location.search)
  if(args.has('home_reactor')||location.hash)return
  const owner=h.panels[path.slice(1)]
  const legacy=owner&&localOriginal(h,owner)
  if(legacy&&isClassic(prefs,path)&&!args.size)return legacy+'?home_reactor=off'
  for(const panel of Object.values(h.panels)) {
    const map=replacement(panel,h)
    if(!map)continue
    const base='/'+panel.url_path
    if(path===map.source||path.startsWith(map.source+'/')) {
      const slug=path.slice(map.source.length+1)
      const v=viewFor(map,path)
      if(!v||isClassic(prefs,base+'/'+v.tab)||isClassic(prefs,path))return
      args.set('tab',v.tab)
      if(v.detailPrefix&&slug.startsWith(v.detailPrefix))args.set('item',slug.slice(v.detailPrefix.length))
      return base+'?'+args
    }
    if(path===base){
      const v=map.views.find(v=>v.tab===args.get('tab'))||map.views[0]
      if(!isClassic(prefs,base+'/'+v.tab))return
      const detail=args.get('item')
      const target=v.detailPrefix&&detail&&key.test(detail)?v.detailPrefix+detail:v.path
      args.delete('tab');args.set('home_reactor','off')
      return map.source+'/'+target+'?'+args
    }
  }
}
