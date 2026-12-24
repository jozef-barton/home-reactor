import React from 'react'
import { plural } from 'home-reactor'
import { KitProvider, Section } from 'home-reactor/kit'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  return <KitProvider>
    <main className="hr-page">
      <h1>Workshop</h1>
      <Section title="Lights">{plural(2, 'light')}</Section>
    </main>
  </KitProvider>
}
