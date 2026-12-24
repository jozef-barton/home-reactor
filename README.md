# Home Reactor

**Give an existing Home Assistant page a React view. Keep the original one click away.**

[![Build with Vite 8](https://img.shields.io/badge/build-Vite_8-646cff)](.github/workflows/check.yml)
[![Tests with Playwright](https://img.shields.io/badge/tests-Playwright-18794e)](tests/run.mjs)
[![MIT license](https://img.shields.io/badge/license-MIT-3451d1)](LICENSE)

![The fictional Willow House dashboard on a light desktop and a dark phone](docs/preview.png)

Home Reactor is a community integration. It reads the current dashboard through your signed-in browser, renders supported views and leaves the saved dashboard intact. On a real installation, controls still operate real devices.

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

1. Back up your configuration. Copy [the entire `ui_layer` folder](custom_components/ui_layer) to `/config/custom_components/ui_layer/`. The built JavaScript is included.
2. **Choose one** setup method. For an opt-in trial, add this to `configuration.yaml` before restarting:

   ```yaml
   ui_layer:
     default_for_all: false
   ```

   To start enabled for **every account**, skip YAML, restart Core and choose **Settings → Devices & services → Add integration → Home Reactor**.
3. Restart Core if you used YAML. Refresh your browser. In **Profile → Renderer**, turn on **Use React renderer**. Choose Auto, Light or Dark and expand a dashboard to switch individual views.

**Need the native interface?** Open `/config?ui_layer=off` directly in a new tab. [Recovery, removal and upgrade notes](docs/renderer.md#rollout-and-recovery)

## Replace one page

Add this line to `renderer/pages.ts` and reload **Lights** in the preview:

```ts
import '../examples/garden'
```

The [Garden example](examples/garden.tsx) filters the current account’s lights and uses the built-in controls. Remove the import to undo it. For your own view, follow the [page recipe and extension API](docs/renderer.md#write-a-page). Rebuild before copying changes to Home Assistant.

## Adopt it in your app

For a CSS-only start, copy [starter.css](design-system/starter.css) and [tokens.css](design-system/tokens.css) together and link `starter.css`. [Open the HTML example](examples/starter.html) locally to try it without React.

For a Vite + React 19 app beside this clone, run `npm install --install-links ../home-reactor` in the app. The package exports TypeScript source, an optional [Chakra kit](src/kit/index.ts) and CSS. It is not published to npm. The Home Assistant renderer is separate.

```tsx
import { plural } from 'home-reactor'
import 'home-reactor/design-system/starter.css'

export default function Workshop() {
  return <main className="hr-page">
    <h1>Workshop</h1>
    <div className="hr-grid">
      <section className="hr-card"><h2>Lighting</h2>{plural(2, 'light')} on</section>
      <section className="hr-card"><h2>Temperature</h2>21 °C</section>
    </div>
  </main>
}
```

The grid stacks on narrow screens. The stylesheet sets document-wide tokens and follows the OS color scheme. Set `data-theme="light"` or `"dark"` on `<html>` to override it.

## FAQ

**Will all my cards look different?** Simple tiles, headings and groups can be converted. Complex cards go through Home Assistant’s helpers. Unsupported views stay native. [Compatibility details](docs/renderer.md#what-changes)

**Why `ui_layer`?** That’s the original integration ID. Keeping it preserves YAML, page links, browser preferences and the `window.uiLayer` API. Preferences are per account and browser.

**What’s tested?** The sample runs in Chromium at 390, 820 and 1440 px in both themes. It exercises navigation, account changes, permissions and recovery against a simulated host. This is not a compatibility guarantee for a particular Core version. The interface is English and uses modern CSS `light-dark()`, native dialogs and shadow DOM.

## Security

Only load trusted pages and custom cards. They run with the signed-in browser’s privileges. Enforce access on the server. Strict content security policies may block injected styles or embedded fonts. Keep private dashboard exports, credentials and real screenshots out of issues and bundles.

## Contribute

Run `npm run build` then `npm test`. Use Chrome or Chromium, or install the Playwright browser with `npx playwright install chromium`. See [Contributing](CONTRIBUTING.md) and the [release checks](docs/renderer.md#verify-a-release).

## License

[MIT](LICENSE). Bundled dependencies and fonts retain their [third-party notices](custom_components/ui_layer/THIRD_PARTY_NOTICES.txt).
