import {maySee,type HomeAssistant,type Panel} from './api'

// Optional panel providers can return a signed-in user's navigation labels and
// dashboard aliases. They must check access to the actual data on their server.
type PersonalPage = {title:string;source:string;views:unknown[];primary?:boolean}
export type Profiles = Map<string, PersonalPage>
function provider(p:Panel){
  const name=p.config?.home_reactor?.provider
  if(p.component_name==='custom'&&typeof name==='string'&&/^[a-z][a-z0-9_]*\/home_reactor_pages$/.test(name))return name
}
export function sources(h:HomeAssistant){
  return [...new Set(Object.values(h.panels).filter(p=>maySee(h,p)).map(provider).filter((v):v is string=>!!v))]
}
export async function loadProfiles(h:HomeAssistant,names:string[],current:()=>boolean):Promise<Profiles>{
  const pages:Profiles=new Map()
  await Promise.all(names.map(async type=>{
    for(let attempt=0;attempt<3&&current();attempt++)try{
      const result=await h.connection.sendMessagePromise({type})
      if(!result||typeof result!=='object')return
      for(const [id,item] of Object.entries(result) as [string,PersonalPage][]){
        const panel=h.panels[id]
        if(!item||!maySee(h,panel)||provider(panel)!==type||typeof item.title!=='string'||!item.title.trim()||
          !Array.isArray(item.views)||typeof item.source!=='string'||!/^\/[a-z0-9_-]+$/.test(item.source))continue
        const source=h.panels[item.source.slice(1)]
        if(!maySee(h,source)||source.component_name!=='lovelace')continue
        pages.set(id,item)
      }
      return
    }catch{
      if(attempt<2&&current())await new Promise(resolve=>setTimeout(resolve,1000*(attempt+1)))
    }
  }))
  return pages
}
export function personalized(h:HomeAssistant,pages:Profiles):HomeAssistant{
  if(!pages.size&&!Object.values(h.panels).some(provider))return h
  const panels:HomeAssistant['panels']={}
  for(const [id,p] of Object.entries(h.panels)){
    if(!provider(p)){panels[id]=p;continue}
    const item=pages.get(id)
    if(!item||!maySee(h,p))continue
    panels[id]={...p,title:item.title,show_in_sidebar:true,default_visible:true,
      config:{...p.config,home_reactor:{source:item.source,views:item.views,primary:item.primary===true}}}
  }
  for(const p of Object.values(h.panels)){
    const info=p.config?.home_reactor?.display
    if(!provider(p)||!maySee(h,p)||!info||typeof info.path!=='string'||!/^\/[a-z0-9_-]+$/.test(info.path)||typeof info.title!=='string')continue
    const id=info.path.slice(1),old=panels[id]
    if(maySee(h,old)&&old.component_name==='lovelace'&&info.title.trim())panels[id]={...old,title:info.title}
  }
  return {...h,panels}
}
export function defaultPanel(h:HomeAssistant) {
  const chosen=h.userData?.default_panel||h.systemData?.default_panel
  const primary=Object.values(h.panels).find(p=>p.config?.home_reactor?.primary&&maySee(h,p))
  if(primary&&(!chosen||chosen===primary.config?.home_reactor?.source?.slice(1)))return primary.url_path
  return chosen||'home'
}
