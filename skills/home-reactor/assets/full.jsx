import React from 'react'
import { plural } from 'home-reactor'
import { KitProvider, Section } from 'home-reactor/kit'
import { interpret } from 'home-reactor/cards'
import { Button } from '@chakra-ui/react'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  const [on, setOn] = React.useState(false)
  const states = { 'light.desk': { state: on ? 'on' : 'off' } }
  const card = interpret({ type: 'button', name: 'Desk lamp', entity: 'light.desk', show_state: true }, { states })
  const lamp = card.rows[0]
  return <KitProvider>
    <main className="hr-page">
      <h1>Workshop</h1>
      <Section title="Lights">
        <Button aria-pressed={on} onClick={() => setOn(!on)}>{lamp.name} · {lamp.text}</Button>
        <output>{plural(Number(on), 'light')}</output>
      </Section>
    </main>
  </KitProvider>
}
