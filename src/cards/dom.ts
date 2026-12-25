import {bindGestures,service,type Actions,type Command,type Fields} from './actions'
import {interpret,setBrightness,type Bindings} from './model'

export type DomBindings = Bindings & {
  camera?:(id:string)=>HTMLElement
  customRow?:(config:Fields)=>HTMLElement
  dispatch?:(command:Command)=>void|Promise<void>
  history?:number[]
  forecast?:{datetime:string;condition:string;temperature:number}[]
  tasks?:{uid:string;summary:string;status:string}[]
}
const cleanup=new WeakMap<HTMLElement,()=>void>()

// Classic-script entry point: a caller supplies state and decides how to handle
// commands. No credentials, framework, shadow DOM or implicit network requests.
export function renderCard(root:HTMLElement, config:Fields, bindings:DomBindings):boolean {
  cleanup.get(root)?.()
  cleanup.delete(root)
  const model=interpret(config,bindings)
  if(!model||config.disabled||config.visibility||(model.camera&&!bindings.camera)||(model.customRows&&!bindings.customRow)){
    root.replaceChildren()
    return false
  }
  const {title,type,image,actions={},blocks,controls,rows,scale,detail,headerToggle}=model
  const card=document.createElement('section')
  card.className='hr-card'
  card.dataset.card=type
  if(model.color)card.style.color=model.color
  const dispose:(()=>void)[]=[]
  cleanup.set(root,()=>dispose.forEach(stop=>stop()))
  function add<K extends keyof HTMLElementTagNameMap>(tag:K,text='',parent:HTMLElement=card){
    const el=document.createElement(tag)
    el.textContent=text
    parent.append(el)
    return el
  }
  let busy=false
  async function run(command:Command) {
    if(busy||!bindings.dispatch||!card.isConnected)return
    if(command.kind==='service'&&bindings.connected===false)return
    if(command.confirm&&!window.confirm(command.confirm))return
    busy=true
    card.querySelector('[role=alert]')?.remove()
    try {await bindings.dispatch(command)}
    catch {add('p','Action failed.').setAttribute('role','alert')}
    finally {busy=false}
  }
  function button(label:string,commands:Actions,disabled=false){
    const el=add('button',label)
    el.type='button'
    el.disabled=disabled||(!bindings.dispatch&&!Object.values(commands).some(c=>c.kind==='event'))
    dispose.push(bindGestures(el,()=>commands,run))
    return el
  }
  const interactive=(a:Actions)=>!!(a.tap||a.hold||a.double)
  if(title)add('h2',title)
  if(model.camera){
    card.append(bindings.camera!(model.camera))
  }
  if(image){
    const events=type==='picture-entity'?rows[0].actions:actions
    const img=add('img','',interactive(events)?button('',events):card)
    img.alt=title||rows[0]?.name||'Dashboard picture'
    img.src=image
  }
  for(const block of blocks||[]){
    const line=add(block.level?'h3':'p')
    for(const part of block.parts)add(part.bold?'strong':'span',part.text,line)
  }
  if(!image&&interactive(actions))button('Run action',actions)
  if(headerToggle)button(headerToggle.service==='turn_on'?'Turn all on':'Turn all off',{tap:headerToggle})
  for(let i=0,j=0;i<rows.length+(model.customRows?.size||0);i++){
    const custom=model.customRows?.get(i)
    if(custom){card.append(bindings.customRow!(structuredClone(custom)));continue}
    const row=rows[j++]
    const label=[row.name,row.text].filter(Boolean).join(' · ')
    if(interactive(row.actions))button(label,row.actions)
    else add('p',label)
    if(row.toggle)button(row.state==='on'?'Turn off':'Turn on',{tap:row.toggle},!row.online)
  }
  if(model.brightness!==undefined){
    const input=add('input')
    input.type='range';input.value=String(model.brightness)
    input.setAttribute('aria-label',`${rows[0].name} brightness`)
    input.disabled=!rows[0].online||!bindings.dispatch
    input.onchange=()=>{if(!input.disabled)void run(setBrightness(rows[0].id,input.valueAsNumber))}
  }
  if(model.subtitle)add('p',model.subtitle)
  if(scale){
    const meter=add('meter')
    meter.min=scale.min;meter.max=scale.max;meter.value=scale.value
    meter.setAttribute('aria-label',rows[0].name)
    if(scale.tone)meter.dataset.tone=scale.tone
  }
  for(const control of controls)button(control.label,{tap:control.command},!rows[0].online)
  if(rows[0]?.online&&detail){
    const id=rows[0].id
    if(detail.kind==='history'){
      const values=bindings.history?.filter(Number.isFinite)
      if(!values||values.length<2)add('p','History unavailable.')
      else {
        const canvas=add('canvas')
        canvas.width=480;canvas.height=110
        let low=Infinity,high=-Infinity
        for(const v of values){low=Math.min(low,v);high=Math.max(high,v)}
        canvas.setAttribute('role','img')
        canvas.setAttribute('aria-label',`${rows[0].name}: low ${low}, high ${high} ${detail.unit}`)
        const ctx=canvas.getContext('2d')!
        ctx.strokeStyle='#5089bd';ctx.lineWidth=3
        values.forEach((v,i)=>ctx.lineTo(480*i/(values.length-1),high===low?55:104-(v-low)*98/(high-low)))
        ctx.stroke()
      }
    }else if(detail.kind==='forecast'){
      if(!bindings.forecast?.length)add('p','Forecast unavailable.')
      for(const f of bindings.forecast?.slice(0,5)||[])add('p',`${f.datetime} · ${f.condition} · ${f.temperature}${detail.unit}`)
    }else{
      if(!bindings.tasks)add('p','List unavailable.')
      else {
        for(const task of bindings.tasks){
          const done=task.status==='completed'
          const el=button(task.summary,{tap:service(id,'update_item',{item:task.uid,status:done?'needs_action':'completed'})},!detail.canEdit)
          el.setAttribute('role','checkbox');el.setAttribute('aria-checked',String(done))
        }
        if(detail.canAdd){
          const form=add('form'),input=add('input','',form)
          input.setAttribute('aria-label','New item')
          add('button','Add',form).disabled=!bindings.dispatch
          form.onsubmit=e=>{
            e.preventDefault()
            if(input.value.trim())void run(service(id,'add_item',{item:input.value.trim()}))
          }
        }
      }
    }
  }
  root.replaceChildren(card)
  return true
}
