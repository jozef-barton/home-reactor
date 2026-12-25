import {useEffect,useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {bindGestures,service,type Actions,type Command,type Dispatch} from '../src/cards/actions'
import {setBrightness,type Block,type Detail,type ForecastType,type Model,type Reading} from '../src/cards/model'
import {Icon,Switch,Trend,type Sample} from './components'
import {State,useLoad} from './api'

export type Task={uid:string;summary:string;status:string}
export type Forecast={datetime:string;condition?:string;temperature?:number;templow?:number}
export type CardData={
  history:(id:string,hours:number)=>Promise<Sample[]>
  tasks:(id:string)=>Promise<Task[]>
  forecast:(id:string,period:ForecastType,update:(values:Forecast[])=>void)=>Promise<()=>void>
}
type Run=(command:Command)=>void
type TriggerProps={actions:Actions;run:Run;children:ReactNode;className:string;label?:string}

function Trigger({actions,run,children,className,label}:TriggerProps) {
  const ref=useRef<HTMLButtonElement>(null)
  const current=useRef({actions,run})
  const active=!!(actions.tap||actions.hold||actions.double)
  useLayoutEffect(()=>{current.current={actions,run}})
  useLayoutEffect(()=>{
    if(ref.current)return bindGestures(ref.current,()=>current.current.actions,c=>current.current.run(c))
  },[active])
  if(!active)return <div className={className}>{children}</div>
  const shortcuts=[actions.hold?'Alt+Enter':'',actions.double?'Shift+Enter':''].filter(Boolean).join(' ')
  return <button ref={ref} className={className} aria-label={label} aria-keyshortcuts={shortcuts||undefined}>
    {children}
  </button>
}

function Markdown({blocks}:{blocks:Block[]}) {
  return blocks.map(({level,parts},i)=>{
    const Tag=level===1?'h2':level===2?'h3':level===3?'h4':'p'
    return <Tag key={i}>{parts.map(({bold,text},j)=>bold?<strong key={j}>{text}</strong>:text)}</Tag>
  })
}

export function ReadingRow({reading,run,busy}:{reading:Reading;run:Run;busy:boolean}) {
  const {name,state,icon,text,actions,toggle,online}=reading
  return <div className="entity"><div className="row">
    <Trigger className="rowMain" actions={actions} run={run}>
      <span className={'symbol '+(state==='on'?'active':'')}><Icon item={icon}/></span>
      <strong className="grow">{name}</strong>
      {text&&<span className="value">{text}</span>}
    </Trigger>
    {toggle&&<Switch label={name} value={state==='on'} disabled={busy||!online} onChange={()=>run(toggle)}/>}
  </div></div>
}

function Weather({id,period,unit,subscribe}:{id:string;period:ForecastType;unit:string;subscribe:CardData['forecast']}) {
  const [rows,set]=useState<Forecast[]>(),[failed,fail]=useState(false)
  useEffect(()=>{
    let closed=false,stop:(()=>void)|undefined
    set(undefined);fail(false)
    subscribe(id,period,values=>{if(!closed)set(values)})
      .then(off=>{if(closed)off();else stop=off}).catch(()=>{if(!closed)fail(true)})
    return ()=>{closed=true;stop?.()}
  },[id,period,subscribe])
  if(failed||rows?.length===0)return <p>Forecast unavailable.</p>
  if(!rows)return <p role="status">Loading forecast…</p>
  return <ul className="forecast">{rows.slice(0,5).map((f,i)=><li key={i}>
    <time dateTime={f.datetime}>{new Date(f.datetime).toLocaleString(undefined,period==='daily'?
      {weekday:'short'}:{weekday:'short',hour:'numeric'})}</time>
    <span>{f.condition?.replaceAll('-',' ')}</span>
    <strong>{[f.templow,f.temperature].filter(n=>n!=null).map(n=>`${n}${unit}`).join(' / ')}</strong>
  </li>)}</ul>
}

function History({reading,hours,unit,load}:{reading:Reading;hours:number;unit:string;load:CardData['history']}) {
  const result=useLoad(`${reading.id}:${hours}`,()=>load(reading.id,hours),load,{interval:120000})
  return <State result={result}>{values=><Trend values={values} unit={unit} label={reading.name}/>}</State>
}

type TaskProps={id:string;detail:Extract<Detail,{kind:'tasks'}>;load:CardData['tasks'];dispatch:Dispatch}
export function TaskList({id,detail,load,dispatch}:TaskProps) {
  const [text,setText]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(false)
  const result=useLoad(id,()=>load(id),detail.revision,{interval:60000})
  async function update(item?:Task) {
    if(busy||(!item&&!text.trim()))return
    setBusy(true);setError(false)
    try {
      await dispatch(item?service(id,'update_item',{item:item.uid,status:item.status==='completed'?'needs_action':'completed'}):
        service(id,'add_item',{item:text.trim()}))
      if(!item)setText('')
      result.retry()
    }catch{setError(true)}finally{setBusy(false)}
  }
  return <>
    {detail.canAdd&&<form className="toolbar" onSubmit={e=>{e.preventDefault();void update()}}>
      <input placeholder="New item" aria-label="New item" value={text} disabled={busy} onChange={e=>setText(e.target.value)}/>
      <button className="primary" disabled={busy||!text.trim()}>Add</button>
    </form>}
    {error&&<p role="alert">Couldn’t update the list. Try again.</p>}
    <State result={result}>{items=>items.length?[false,true].map(done=>{
      const group=items.filter(item=>(item.status==='completed')===done)
      return group.length?<div key={String(done)}><h3>{done?'Completed':'To do'} · {group.length}</h3>
        {group.map(item=><button key={item.uid} className="rowMain item" role="checkbox" aria-checked={done}
          disabled={busy||!detail.canEdit} onClick={()=>update(item)}><span aria-hidden>{done?'✓':'○'}</span>{item.summary}</button>)}
      </div>:null
    }):<p className="empty">Nothing on this list yet.</p>}</State>
  </>
}

function Brightness({value,reading,run,busy}:{value:number;reading:Reading;run:Run;busy:boolean}){
  const ref=useRef<HTMLInputElement>(null)
  useLayoutEffect(()=>{ref.current!.value=String(value)},[value,reading.id])
  useLayoutEffect(()=>{
    const input=ref.current!
    const commit=()=>{if(!input.disabled)run(setBrightness(reading.id,input.valueAsNumber))}
    input.addEventListener('change',commit)
    return ()=>input.removeEventListener('change',commit)
  },[reading.id,run])
  return <input ref={ref} type="range" min="0" max="100" disabled={busy||!reading.online}
    aria-label={`${reading.name} brightness`}/>
}

export type CardProps={model:Model;dispatch:Dispatch;data:CardData;camera?:ReactNode;customRows?:Map<number,ReactNode>}
export function ReactCard({model,dispatch,data,camera,customRows}:CardProps) {
  const {type,title,rows,controls,actions={},blocks,image,scale,detail,headerToggle}=model
  const first=rows[0]
  const [busy,setBusy]=useState(false),[failed,fail]=useState(false)
  const pending=useRef(false)
  const run:Run=command=>{
    if(pending.current)return
    pending.current=true;setBusy(true);fail(false)
    dispatch(command).catch(()=>fail(true)).finally(()=>{pending.current=false;setBusy(false)})
  }
  const error=failed&&<p role="alert">Action failed. Check the connection and permissions.</p>
  if(type==='heading')return <h2 className="groupTitle" data-react-card={type}>
    <Trigger actions={actions} className="cardHeading" run={run}>{title}</Trigger>{error}
  </h2>
  const grid=type==='glance'||type==='picture-glance'
  const items:ReactNode[]=rows.map((reading,i)=><ReadingRow key={reading.id+':'+i} reading={reading} run={run} busy={busy}/>)
  customRows?.forEach((node,i)=>items.splice(i,0,node))
  return <section className="card interpreted" data-react-card={type} style={model.color?{color:model.color}:undefined}>
    {(title||headerToggle)&&<div className="sectionHead">
      {title&&<h2>{title}</h2>}
      {headerToggle&&<button className="outline" disabled={busy} onClick={()=>run(headerToggle)}>
        {headerToggle.service==='turn_on'?'Turn all on':'Turn all off'}
      </button>}
    </div>}
    {camera&&<Trigger className="cardImage" run={run} actions={first.actions} label={first.name}>{camera}</Trigger>}
    {image&&<Trigger className="cardImage" run={run} actions={type==='picture-entity'?first.actions:actions}>
      <img src={image} alt={title||first?.name||'Dashboard picture'}/>
    </Trigger>}
    {blocks&&<div className="markdown"><Markdown blocks={blocks}/>
      {(actions.tap||actions.hold||actions.double)&&<Trigger actions={actions} run={run} className="outline">Run action</Trigger>}
    </div>}
    <div className={grid?'cardGlance':undefined} style={model.columns?{gridTemplateColumns:`repeat(${model.columns},minmax(0,1fr))`}:undefined}>
      {items}
    </div>
    {model.subtitle&&<p>{model.subtitle}</p>}
    {model.brightness!==undefined&&<Brightness reading={first} value={model.brightness} run={run} busy={busy}/>}
    {scale&&<meter aria-label={first.name} min={scale.min} max={scale.max} value={scale.value} data-tone={scale.tone}/>}
    {!!controls.length&&<div className="cardControls">{controls.map(({label,command})=>
      <button key={label} className="outline" disabled={busy||!first.online} onClick={()=>run(command)}>{label}</button>)}</div>}
    {first?.online&&detail?.kind==='forecast'&&<Weather id={first.id} period={detail.period} unit={detail.unit} subscribe={data.forecast}/>}
    {first?.online&&detail?.kind==='history'&&<History reading={first} hours={detail.hours} unit={detail.unit} load={data.history}/>}
    {first?.online&&detail?.kind==='tasks'&&<TaskList id={first.id} detail={detail} load={data.tasks} dispatch={dispatch}/>}
    {error}
  </section>
}
