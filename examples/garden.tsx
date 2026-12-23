// Import this module in renderer/pages.ts to try the demo on the existing Lights page.
import { registerPage, type PageProps } from '../renderer/api'
import { EntityList, Heading, Original, Section } from '../renderer/components'

function Garden({hass}:PageProps) {
  const lights=Object.values(hass.states).filter(e=>
    e.entity_id.startsWith('light.') && !hass.entities?.[e.entity_id]?.hidden &&
    /garden|patio|outdoor/i.test(e.attributes.friendly_name||''))
  return <>
    <Heading title="Garden"><Original/></Heading>
    <Section title="Outdoor lights"><EntityList list={lights} empty="No outdoor lights to show."/></Section>
  </>
}
registerPage({ path:'/light', title:'Garden', render:Garden })
