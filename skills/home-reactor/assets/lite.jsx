import React from 'react'
import { plural } from 'home-reactor'
import { Page, Grid, Card, Toggle } from 'home-reactor/lite'
import { interpret } from 'home-reactor/cards'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  const [on, setOn] = React.useState(false)
  const states = { 'light.desk': { state: on ? 'on' : 'off' } }
  const card = interpret({ type: 'tile', name: 'Desk lamp', entity: 'light.desk' }, { states })
  const lamp = card.rows[0]
  return <Page title="Workshop">
    <Grid>
      <Card title="Lights">
        <Toggle label={lamp.name} checked={lamp.state === 'on'} onChange={setOn} />
        <output>{plural(Number(on), 'light')}</output>
      </Card>
    </Grid>
  </Page>
}
