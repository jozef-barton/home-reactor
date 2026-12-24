import React from 'react'
import { plural } from 'home-reactor'
import { Page, Grid, Card, Toggle } from 'home-reactor/lite'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  const [on, setOn] = React.useState(false)
  return <Page title="Workshop">
    <Grid>
      <Card title="Lights">
        <Toggle label="Desk lamp" checked={on} onChange={setOn} />
        <output>{plural(Number(on), 'light')}</output>
      </Card>
    </Grid>
  </Page>
}
