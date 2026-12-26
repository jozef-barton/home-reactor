import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {common,complex} from './common.mjs'

const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
  const {inventory}=await server.ssrLoadModule('/renderer/importer.tsx')
  const {interpret}=await server.ssrLoadModule('/src/cards/model.ts')
  const {bindings}=await server.ssrLoadModule('/renderer/card-binding.ts')
  const ids=['light.kitchen','sensor.kitchen','weather.home','media_player.studio','climate.main',
    'script.run','cover.blind','todo.shopping','todo.shopping_list']
  const states=Object.fromEntries(ids.map(entity_id=>[entity_id,{entity_id,state:'20',attributes:{}}]))
  states['light.kitchen'].attributes.supported_color_modes=['brightness']
  states['camera.bench']={entity_id:'camera.bench',state:'idle',attributes:{}}
  const h={states,entities:{'todo.shopping_list':{platform:'shopping_list'}}}
  const tile=common.find(c=>c.type==='tile')
  const customRow=type=>({type:'entities',entities:[{type,entity:'light.kitchen'}]})
  const styled=style=>({type:'entity',entity:'light.kitchen',card_mod:{style}})
  const manyHyphens='custom:a'+'-'.repeat(65536)
  const spaces=' '.repeat(65536)
  const cases=[
    ...common.map(c=>[c,'react']),
    ...complex.map(c=>[c,'react']),
    [{...complex[0],features:[{type:'light-brightness',extra:true}]},'native'],
    [{...complex[1],entities:[{type:'custom:example-row',entity:'light.kitchen',extra:true}]},'native'],
    [{...complex[2],tap_action:{action:'fire-dom-event',confirmation:{exemptions:[]}}},'native'],
    [{...complex[3],camera_view:'auto'},'native'],
    [{...complex[4],content:'{{ states("light.kitchen") | upper }}'},'native'],
    [{...complex[5],card_mod:{style:'ha-card {color:red; background:url(/x)}'}},'native'],
    [{...complex[6],show_brightness_control:true},'native'],
    [customRow('custom:a--'),'react'],
    [customRow('custom:a_1-b-c_2-'),'react'],
    [customRow('custom:a-'),'native'],
    [customRow('custom:a_b'),'native'],
    [customRow('custom:A-b'),'native'],
    [customRow(manyHyphens),'react'],
    [customRow(manyHyphens+'!'),'native'],
    [styled(`ha-card{color:red${spaces}}`),'react'],
    [styled(`ha-card{color:red${spaces};${spaces}}`),'react'],
    [styled(`ha-card{color:red${spaces}`),'native'],
    [styled(`ha-card{{color:red${spaces}}`),'native'],
    [styled('ha-card{color:red;;}'),'native'],
    [styled('ha-card{color:#1234}'),'native'],
    [styled('ha-card{color:{{ states("light.kitchen") }}}'),'native'],
    ...['script.run','cover.blind'].map(id=>[{type:'entities',entities:[id],show_header_toggle:false},'native']),
    ...[{name:{type:'device'}},{entity:'sensor.missing'},{tap_action:{action:'navigate',navigation_path:'//example.org'}},
      {tap_action:{action:'toggle',confirmation:{exemptions:[]}}},{double_tap_action:{action:'unknown'}},
      {hold_action:{action:'call-service',service:'light.turn_on',data:{},service_data:{}}}
    ].map(fields=>[{...tile,...fields},'native']),
    [{type:'custom:opaque',options:{visibility:'text',condition:'view_columns'}},'native'],
    [{type:'markdown',content:'<img src=x>'},'native']
  ]
  for(const [card,route] of cases){
    assert.equal(!!interpret(card,bindings(h)),route==='react',card.type)
    const plan=inventory({cards:[{type:'vertical-stack',cards:[card]}]},h)
    assert.deepEqual(plan[route],[card.type])
    assert.equal(plan.react.length+plan.native.length,1)
  }
  assert.equal(interpret(customRow(manyHyphens),bindings(h)).customRows.get(0).type,manyHyphens)
  for(const color of ['ReD','#aB3','#aBc123']){
    assert.equal(interpret(styled(` HA-CARD { COLOR: ${color}\t; \n} `),bindings(h)).color,color)
  }
  for(const view of [null,{cards:{}},{cards:[{type:{}}]},{strategy:{}},{type:'custom:grid-layout'},
    {cards:[{...tile,visibility:'text'}]},{cards:[{...tile,visibility:[{condition:'view_columns'}]}]},
    {sections:[{disabled:'false'}]},{sidebar:{content_label:{}}}]){
    assert.equal(inventory(view,h),null)
  }
  const gated=inventory({cards:[{...tile,visibility:[{condition:'user'}]},{...tile,disabled:true}]},h)
  assert(gated.gated&&!gated.react.length&&!gated.native.length)
  console.log('Classifier:',cases.length,'leaf routes, malformed layouts and visibility passed')
} finally {
  await server.close()
}
