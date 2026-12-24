# Home Reactor

**Give an existing Home Assistant page a React view. Keep the original one click away.**

[![Build with Vite 8](https://img.shields.io/badge/build-Vite_8-646cff)](.github/workflows/check.yml)
[![Tests with Playwright](https://img.shields.io/badge/tests-Playwright-18794e)](tests/run.mjs)
[![MIT license](https://img.shields.io/badge/license-MIT-3451d1)](LICENSE)

![The fictional Willow House dashboard on a light desktop and a dark phone](docs/preview.png)

Home Reactor is a community integration. It reads the current dashboard through your signed-in browser, renders supported views and leaves the saved dashboard intact. On a real installation, controls still operate real devices.

For supported cards, you can edit [ordinary React components](renderer/cards.tsx) with typed readings and callbacks. The [Home Assistant adapter](renderer/card-binding.ts) handles the signed-in connection. The same [card interpreter](src/cards/model.ts) works in a plain JavaScript page or a Chakra app. See [examples, measured coverage and limits](docs/renderer.md#editable-cards).

## How is this different from HAKit?

HAKit is an excellent React toolkit for developers creating custom Home Assistant interfaces - choose it when you want to design a new React application. home-reactor takes a different starting point: the Home Assistant dashboard you already have. It brings a React rendering to your existing views, lets you try it on your own account, and keeps the original one click away.

Tunet and Glance offer polished alternative dashboards you configure anew. Dashboard Studio lets you author JSX dashboards inside Home Assistant and import existing dashboards into its editor and preview.

Try a view in your signed-in session, switch back with **Open original**, or use the [recovery link](#install-in-home-assistant) if the renderer won't start. For a new page, the [CSS starter](#adopt-it-in-your-app) needs no build.

## One-minute quickstart

Try the fictional home first. You need Git, Node.js 24 or 26 and npm. No Home Assistant server or credentials required.

```sh
git clone https://github.com/jozef-barton/home-reactor.git
cd home-reactor
npm ci
npm run dev
```

Open the local URL printed by Vite. Toggle **Living room lights**, press **Ctrl+K** or **⌘K** to search, then open **Downstairs → Kitchen**. Choose **Open original** to see the simulated native panel.

## Install in Home Assistant

1. Back up your configuration. Copy [the entire `home_reactor` folder](custom_components/home_reactor) to `/config/custom_components/home_reactor/`. The built JavaScript is included.
2. Restart Core, then choose **Settings → Devices & services → Add integration → Home Reactor**. Or, instead of using the setup screen, add this to `configuration.yaml` before restarting:

   ```yaml
   home_reactor:
     default_for_all: false
   ```

3. Refresh your browser. **The renderer starts off.** In **Profile → Renderer**, choose **Check compatibility** for a dashboard to preview its card types, then turn on **Use React renderer** for this account and browser. Choose Auto, Light or Dark and expand a dashboard to switch individual views.

Set `default_for_all: true` only if you want every account to start enabled. Saved browser choices take priority.

**Need the native interface?** Open `/config?home_reactor=off` directly in a new tab. [Recovery, removal and upgrade notes](docs/renderer.md#rollout-and-recovery)

## Replace one page

Add this line to `renderer/pages.ts` and reload **Lights** in the preview:

```ts
import '../examples/garden'
```

The [Garden example](examples/garden.tsx) filters the current account’s lights and uses the built-in controls. Remove the import to undo it. For your own view, follow the [page recipe and extension API](docs/renderer.md#write-a-page). Rebuild before copying changes to Home Assistant.

## Customize with an AI assistant

Point a coding assistant at [SKILL.md](skills/home-reactor/SKILL.md), or copy the entire `skills/home-reactor/` directory, including `assets/`, into your assistant's skills directory. Both Full and Lite include it at `node_modules/home-reactor/skills/home-reactor/`. Vanilla users can use the checkout directly.

Try asking: **“Use the Home Reactor skill to make a no-build workshop page with a theme selector and a temperature reading. Show what happens when the sensor goes offline.”** Or: **“Try the Garden override on Lights in the fictional preview. Check it as a member and confirm I can get back to the original.”**

The skill guides local edits and testing with copyable Vanilla, Lite and Full templates. It needs no credentials or connection to your home.

To verify the recipes in a checkout, run `npm ci`, `npx playwright install chromium` and `npm run test:skill`. This checks the Garden override, opens the vanilla template offline, and builds and opens both React templates from fresh package installs.

## Adopt it in your app

Choose a tier for **building a page**. The drop-in integration for existing dashboards always uses the bundled React renderer. It needs no npm install on Home Assistant.

### Small · Vanilla HTML, CSS and JavaScript

For a CSS-only start, copy [starter.css](design-system/starter.css) and [tokens.css](design-system/tokens.css) together and link `starter.css`. [Open the HTML example](examples/starter.html) locally to try it without React.

Add [vanilla.js](src/vanilla.js) for two native web components. Open the [working example](examples/vanilla.html) directly in a browser. No Node, React, build, server or third-party scripts. With all three files together:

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

Run `npm install --install-links ../home-reactor` in your Vite + React 19 app. Import helpers from `home-reactor` and `KitProvider`, `Section`, pickers, toasts and more from [home-reactor/kit](src/kit/index.ts). The full install also exposes `home-reactor/lite`. Changing an import does **not** remove installed dependencies: choose the Lite archive for a smaller install. Both packages ship source for a bundler and are not published to npm.

`npm run test:consumers` packs both variants, installs them in clean apps, builds them and opens both in Chromium. On Windows with Vite 8.4.6 and React/React DOM 19.3.1, npm installed 19 packages for the base app, 20 with Lite and 175 with Full. Counts include the app's toolchain and vary by platform. Lite added only Home Reactor; Full included Chakra, Emotion, icons and fonts.

## FAQ

**Will every card work?** No guarantee. Home Reactor converts supported cards, asks Home Assistant to render complex cards and keeps unsupported views in the original panel. See the [dashboard matrix](docs/renderer.md#dashboard-compatibility) and [eight real community resource checks](docs/cards.md).

**Which name goes where?** Use `home_reactor` in Home Assistant and YAML, `home-reactor` for the package, and `window.homeReactor` for extensions. Version 0.4 changes all pre-release identifiers. Back up before switching; there are no compatibility aliases.

## Compatibility

These Core/frontend pairs passed isolated Python 3.14 startup checks with empty YAML, explicit enablement and setup through a config entry. The checks verify the frontend module URL, HTTP asset bytes and config-entry unload. The split loader and versioned cache paths were retested on **2026.12.2** only. The other rows refer to the earlier single-module build.

| Core | Frontend | Isolated checks |
| --- | --- | --- |
| 2026.12.3 | 20261125.7 | Passed |
| 2026.12.2 | 20261125.5 | Passed |
| 2026.11.3 | 20261028.8 | Passed |
| 2026.10.4 | 20260930.5 | Passed |

On Home Assistant Green with Core 2026.12.2 and frontend 20261125.5, a signed-in check of **0.4.0** covered dashboard navigation and the native recovery URL with explicit `default_for_all: true`. The distributed component does not migrate pre-release keys.

The browser suite uses a simulated host at 390, 820 and 1440 px in light and dark. CI targets Chromium, Firefox and WebKit. WebKit is not a physical Safari test. The English interface needs CSS `light-dark()`, constructable stylesheets, native dialogs and shadow DOM.

## Security

Only load trusted pages and custom cards. They run with the signed-in browser’s privileges. Enforce access on the server. The renderer uses local fonts and constructed stylesheets. See [content security policy](docs/renderer.md#content-security-policy) for limits. Keep private dashboard exports, credentials and real screenshots out of issues and bundles.

## Contribute

Run `npm run build` then `npm test`. For the browser matrix, run `npx playwright install chromium firefox webkit` and set `BROWSER` to each engine name before running the tests. See [Contributing](CONTRIBUTING.md) and the [release checks](docs/renderer.md#verify-a-release).

## License

[MIT](LICENSE). Bundled dependencies and fonts retain their [third-party notices](custom_components/home_reactor/THIRD_PARTY_NOTICES.txt).
