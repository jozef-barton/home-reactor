# Home Reactor

**Build Home Assistant dashboards the way you build websites.**

Start with the dashboard you already use. Home Reactor renders supported views in React and leaves your saved Lovelace configuration intact. Try a new layout on your phone while the kitchen tablet keeps its familiar controls. Choose **Open original** to switch back.

[**Try the live demo**](https://home-reactor-demo.ingeniousgrape64.chatgpt.site/) · [Run locally](#one-minute-quickstart) · [Install in Home Assistant](#install-in-home-assistant) · [Check compatibility](#compatibility)

[![Build with Vite 8](https://img.shields.io/badge/build-Vite_8-646cff)](.github/workflows/check.yml)
[![Tests with Playwright](https://img.shields.io/badge/tests-Playwright-18794e)](tests/run.mjs)
[![MIT license](https://img.shields.io/badge/license-MIT-3451d1)](LICENSE)

## Why Home Reactor?

- **Mix layouts.** Turn React on or off for individual pages and dashboard views. Each browser remembers your choices by account.
- **Reuse your dashboard.** Start with your existing cards and entities. [Check compatibility](#compatibility) before you opt in.
- **Bring your own components.** Use your design system for [shared cards](renderer/cards.tsx) or [replace one page](#replace-one-page). The [Home Assistant adapter](renderer/card-binding.ts) handles state and actions.
- **AI is optional.** Run and edit Home Reactor by hand, or use the [coding assistant guide](#customize-with-an-ai-assistant). No AI subscription or tokens required.

The integration uses React. If you’re building a separate page, you can also use [plain HTML, CSS and JavaScript](#adopt-it-in-your-app).

![Willow House before and after the Garden import. The Lights page goes from six lights to a single working Patio lights switch.](docs/garden.gif)

[See all six lights](https://home-reactor-demo.ingeniousgrape64.chatgpt.site/?lights) · [Try the Garden version](https://home-reactor-demo.ingeniousgrape64.chatgpt.site/?garden) · [Make this change locally](#replace-one-page)

## Can I do this with Lovelace?

You can build a similar layout in Home Assistant. The difference is how you make the next change.

| If you want to… | Start with |
| --- | --- |
| Arrange cards and manage your dashboard in Home Assistant’s editor | Native Lovelace |
| Keep your current dashboard and customize how supported views render in code | Home Reactor |
| Build a new React interface from individual Home Assistant components | [HA Component Kit (HAKit)](https://github.com/shannonhochkins/ha-component-kit) |

Home Reactor [reads the saved configuration at runtime](docs/renderer.md#editable-cards). Supported cards share React components, so you can change how a reading looks across several views in one edit. It doesn’t generate a separate source file for each card.

For other approaches, Tunet and Glance offer ready-made dashboard designs. Dashboard Studio lets you write JSX inside Home Assistant and import existing dashboards into its editor.

## One-minute quickstart

[Explore Willow House in your browser](https://home-reactor-demo.ingeniousgrape64.chatgpt.site/). All devices are simulated. The demo needs no Home Assistant server, login or installation.

[![Open the fictional Willow House demo, shown on desktop and phone](docs/preview.png)](https://home-reactor-demo.ingeniousgrape64.chatgpt.site/)

To run the preview locally, use Git, Node.js 24 or 26 and npm.

```sh
git clone https://github.com/jozef-barton/home-reactor.git
cd home-reactor
npm ci
npm run dev
```

Open the local URL printed by Vite. Here are three things to try in Willow House.

1. Toggle **Living room lights** and watch the light count change.
2. Press **Ctrl+K** or **⌘K** to search for a room or device. Press **Esc** to close search.
3. Open **Downstairs → Kitchen** and choose **Open original**. The demo shows a placeholder for the native panel. Use your browser’s Back button to return.

## Install in Home Assistant

Home Reactor is a community integration. It uses your signed-in session. **Controls on your installation operate real devices.**

1. Back up your configuration. From a checkout or an extracted **Code → Download ZIP** archive, copy [the entire `home_reactor` folder](custom_components/home_reactor) to `/config/custom_components/home_reactor/`. The JavaScript and fonts are included. No Node.js or build step is needed on Home Assistant.
2. Restart Core, then choose **Settings → Devices & services → Add integration → Home Reactor**. For YAML setup, skip the setup screen and add the following to `configuration.yaml` before restarting.

   ```yaml
   home_reactor:
     default_for_all: false
   ```

3. Refresh your browser. **The renderer starts off.** Open **Profile → Renderer**. Under **Check compatibility**, select your dashboard (for example, **Check Downstairs**) to preview its card types. Turn on **Use React renderer** to enable all supported pages for this account in this browser. Under **Pages**, turn off any page to keep its original layout, or expand a dashboard to choose individual views.

Set `default_for_all: true` only if you want every account to start enabled. Saved browser choices take priority.

**Upgrading?** Back up local changes, replace the whole integration folder from one build, restart Core and refresh the browser. See [upgrade, rollback and removal](docs/renderer.md#rollout-and-recovery).

**Need the native interface?** Choose **Open original** on the page. If the renderer won’t start, open `/config?home_reactor=off` on your Home Assistant server in a new tab.

## Replace one page

Willow House has six lights. The [Garden example](examples/garden.tsx) narrows the **Lights** page to outdoor lights while keeping the same controls.

To try it locally, add this line to [`renderer/pages.ts`](renderer/pages.ts) and reload **Lights** in the preview.

```ts
import '../examples/garden'
```

Garden looks for “garden”, “patio” or “outdoor” in the names of visible lights. In Willow House, you’ll see just the **Patio lights** switch. Remove the import and reload to restore all six lights.

To build your own version, follow the [page recipe](docs/renderer.md#write-a-page). For a change across several pages, edit the [shared card components](renderer/cards.tsx) instead.

**To use your changes in Home Assistant**, run `npm run build` on your development machine, then follow the [upgrade steps](docs/renderer.md#rollout-and-recovery). Everyone using that build gets the same code. Each account and browser can still choose the original view.

## Customize with an AI assistant

This step is optional. Point a coding assistant at [SKILL.md](skills/home-reactor/SKILL.md), or copy the entire `skills/home-reactor/` directory, including `assets/`, into your assistant's skills directory. Both Full and Lite include it at `node_modules/home-reactor/skills/home-reactor/`. Vanilla users can use the checkout directly.

Try one of these prompts to get started.

> “Use the Home Reactor skill to make a no-build workshop page with a theme selector and a temperature reading. Show what happens when the sensor goes offline.”

> “Try the Garden override on Lights in the fictional preview. Check it as a member and confirm I can get back to the original.”

The skill guides local edits and testing with copyable Vanilla, Lite and Full templates. It needs no credentials or connection to your home.

To verify the recipes in a checkout, run `npm ci`, `npx playwright install chromium` and `npm run test:skill`. This checks the Garden override, opens the vanilla template offline, and builds and opens both React templates from fresh package installs.

## Adopt it in your app

These options are for building a separate page or app. The drop-in integration always uses the bundled React renderer.

<details>
<summary>Examples for vanilla JavaScript, React Lite and the full React kit</summary>

### Small · Vanilla HTML, CSS and JavaScript

For a CSS-only start, copy [starter.css](design-system/starter.css) and [tokens.css](design-system/tokens.css) together and link `starter.css`. [Open the HTML example](examples/starter.html) locally to try it without React.

Add [vanilla.js](src/vanilla.js) for two native web components. Open the [working example](examples/vanilla.html) directly in a browser. No Node, React, build, server or third-party scripts. Put the three files together and include them in your page.

```html
<link rel="stylesheet" href="starter.css">
<script defer src="vanilla.js"></script>
<main class="hr-page">
  <h1>Workshop</h1>
  <hr-theme></hr-theme>
  <section class="hr-card"><h2>Temperature</h2><hr-state entity="sensor.workshop"></hr-state></section>
</main>
```

`hr-theme` switches this document between system, light and dark. `hr-state` is read-only. In a signed-in custom panel's `set hass(hass)` callback, pass every update to the elements: `this.querySelectorAll('hr-state').forEach(el => { el.hass = hass })` (use `this.shadowRoot` for a shadow panel). It uses the host's state formatter when available. An offline example, missing entity or disconnected host shows **Unavailable**. The script does not sign in, open a second WebSocket or import an existing dashboard. Full-package consumers can also `import 'home-reactor/vanilla'`.

To turn a card configuration into HTML, add the classic script [vanilla-cards.js](src/vanilla-cards.js). Call `HomeReactorCards.renderCard(element, config, bindings)` with your own state and optional command handler. It returns `false` when the caller needs to provide a fallback.

### Medium · React Lite

For Vite + React 19, run `npm run pack:lite` in this checkout (Node and npm only). In a neighboring app, install `npm install ../home-reactor/home-reactor-0.4.1-lite.0.tgz`. This private archive contains the core helpers, plain React components and starter styles. It uses your app's React and needs no UI provider.

```tsx
import { useState } from 'react'
import { Page, Grid, Card, Toggle } from 'home-reactor/lite'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  const [on, setOn] = useState(false)
  return <Page title="Workshop"><Grid>
    <Card title="Lighting"><Toggle label="Demo lamp" checked={on} onChange={setOn} /></Card>
    <Card title="Temperature">21 °C</Card>
  </Grid></Page>
}
```

The grid stacks on narrow screens. The stylesheet sets document-wide tokens and follows the OS color scheme. Set `data-theme="light"` or `"dark"` on `<html>` to override it. Both React packages expose `interpret` from `home-reactor/cards`. See the [Lite toggle](skills/home-reactor/assets/lite.jsx) and [Chakra button](skills/home-reactor/assets/full.jsx).

### Large · Full React kit

Run `npm install --install-links ../home-reactor` in your Vite + React 19 app. Import helpers from `home-reactor` and `KitProvider`, `Section`, pickers, toasts and more from [home-reactor/kit](src/kit/index.ts). The full install also exposes `home-reactor/lite`. Changing an import does **not** remove installed dependencies. Choose the Lite archive for a smaller install. Both packages ship source for a bundler and are not published to npm.

`npm run test:consumers` packs both variants, installs them in clean apps, builds them and opens both in Chromium. On Windows with Vite 8.4.6 and React/React DOM 19.3.1, npm installed 19 packages for the base app, 20 with Lite and 175 with Full. Counts include the app's toolchain and vary by platform. Lite added only Home Reactor. Full included Chakra, Emotion, icons and fonts.

</details>

## FAQ

**Can I make changes inside Home Assistant?** Yes. Open **Profile → Renderer** to choose pages, individual dashboard views, theme and spacing. Use the original editor to change your saved dashboard. Custom React layouts require [editing and rebuilding the code](#replace-one-page).

**Do I need AI to make changes?** No. You can edit and test locally by hand. A [coding assistant](#customize-with-an-ai-assistant) is optional.

**Does enabling it on my phone change the wall tablet?** By default, the choice applies only to your account in that browser. The tablet can keep its original view. Both still control the same devices.

**Does the original dashboard keep running underneath?** Home Reactor detaches the original view while rendering an imported dashboard and restores it on return. In [isolated startup checks](docs/cards.md#history-cost), one hosted history graph opened one stream. A React sensor line made one history query and opened no streams.

**Which name goes where?** Use `home_reactor` in Home Assistant and YAML, `home-reactor` for the package, and `window.homeReactor` for extensions. Version 0.4 changes all pre-release identifiers. Back up before switching. There are no compatibility aliases.

## Compatibility

Before enabling Home Reactor, open **Profile → Renderer** and select a dashboard under **Check compatibility**. The check shows how Home Reactor expects to handle each visible view. It does not test whether third-party resources are installed or working.

Home Reactor renders supported cards, asks Home Assistant to display others and keeps unsupported views in the original panel. Custom cards may still need their installed resources. General templates and arbitrary card-mod CSS are outside the importer’s scope.

See the [dashboard matrix](docs/renderer.md#dashboard-compatibility), [community card checks](docs/cards.md) and [tested versions and limits](docs/compatibility.md).

## Security

Only load trusted pages and custom cards. They run with the signed-in browser’s privileges. Enforce access on the server. The renderer uses local fonts and constructed stylesheets. See [content security policy](docs/renderer.md#content-security-policy) for limits. Keep private dashboard exports, credentials and real screenshots out of issues and bundles. [Report vulnerabilities privately](SECURITY.md).

## Contribute

Run `npm run build` then `npm test`. For the browser matrix, run `npx playwright install chromium firefox webkit` and set `BROWSER` to each engine name before running the tests. See [Contributing](CONTRIBUTING.md) and the [release checks](docs/renderer.md#verify-a-release).

## License

[MIT](LICENSE). Bundled dependencies and fonts retain their [third-party notices](custom_components/home_reactor/THIRD_PARTY_NOTICES.txt).
