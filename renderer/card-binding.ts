import {display, ws, type HomeAssistant, type PageProps} from './api'
import type {Bindings} from '../src/cards/model'
import type {Dispatch} from '../src/cards/actions'
import type {CardData, Forecast, Task} from './cards'

// The sole bridge between the signed-in dashboard session and interpreted cards.
export function bindings(host:HomeAssistant):Bindings {
  return {
    states:host.states, connected:host.connected,
    format:id=>display(host.states[id],host),
    get shoppingList(){
      const lists=Object.keys(host.states).filter(id=>id.startsWith('todo.')&&!host.entities?.[id]?.hidden)
      const shopping=lists.filter(id=>host.entities?.[id]?.platform==='shopping_list')
      return shopping.length===1?shopping[0]:lists.length===1?lists[0]:undefined
    }
  }
}

export function dispatchFor({hass:host,moreInfo,navigate}:PageProps):Dispatch {
  return async command=>{
    if (command.confirm && !window.confirm(command.confirm)) return
    switch (command.kind) {
      case 'info':return moreInfo(command.id)
      case 'navigate':return navigate(command.path)
      case 'service':
        if (host.connected===false) throw Error('Disconnected')
        await host.callService(command.domain,command.service,command.data,command.target)
    }
  }
}

export function dataFor(host:HomeAssistant):CardData {
  return {
    async history(id,hours) {
      const data=await ws(host,'history/history_during_period',{
        entity_ids:[id],start_time:new Date(Date.now()-hours*36e5).toISOString(),
        end_time:new Date().toISOString(),minimal_response:true,no_attributes:true
      })
      return (data[id]||[]).flatMap((item:{s:string;lu?:number;lc?:number})=>{
        const value=Number(item.s)
        return Number.isFinite(value)?[{value,time:item.lu??item.lc}]:[]
      })
    },
    async tasks(id) {
      const data=await ws(host,'todo/item/list',{entity_id:id})
      return data.items as Task[]
    },
    forecast(id,period,update) {
      return host.connection.subscribeMessage((m:{forecast?:Forecast[]})=>update(m.forecast||[]),
        {type:'weather/subscribe_forecast',entity_id:id,forecast_type:period})
    }
  }
}
