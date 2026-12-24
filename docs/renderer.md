# Home Reactor renderer guide

[Quickstart and installation](../README.md) · [Contributing](../CONTRIBUTING.md)

## Rollout and recovery

Both the setup screen and an empty YAML entry enable React by default for every account. Choose `default_for_all: false` for an opt-in rollout. Legacy sites with an explicit `default_for_admins` and no `default_for_all` keep their old policy. Saved opt-outs and per-view choices take precedence.

For an upgrade, back up the old integration directory and any custom pages. Replace the whole `custom_components/ui_layer` directory, restart Core and refresh the browser. The integration ID is unchanged, but the Python loader and `www/home-reactor.js` must come from the same build. To roll back, restore the old directory as a unit and restart.

Use **Open original** on a redesigned page to visit Home Assistant’s version. For emergency recovery, load `/config?ui_layer=off` directly in a fresh tab. When that parameter is present at startup the module does nothing for the lifetime of the tab. To remove the integration, remove its config entry or its YAML key, restart and refresh. Remove the directory after disabling it.

## What changes

* The shell provides navigation, quick search, notifications, appearance, density and a page list. Search includes device names and panel titles. Desktop has a collapsible sidebar. Narrow screens use a drawer.
* Home, areas, lighting, climate, security, maintenance, sensors, activity, calendars, tasks and settings use live data. Admins can browse devices, integrations, areas, system information, updates, repairs, dashboards, apps, backups, tags, blueprints and voice assistants. Some screens provide a summary with a link to the full native workflow. Examples include media browsing, location maps, account management, energy analysis and automation editing.
* The importer reads the active dashboard via the signed-in browser's connection. It converts plain headings, tiles, entities and simple groups. Complex actions, custom cards and formatting use Home Assistant card helpers. Panel and section layouts can include badges, headers, footers and visibility rules. Generated strategies, unsupported structures and views with unavailable visibility helpers stay with Home Assistant. Core editing screens retain their built-in workflow. For original custom and ingress panels, turning a page off restores the native navigation around it.
* The host uses Home Assistant’s current frontend layout and shadow DOM. It does not replace Core files. Future frontend releases may change the layout. Missing host elements leave the original interface available. Always test on a secondary browser after an update.
* Native dialogs and panels follow the Home Assistant theme. The renderer’s theme setting changes its own surfaces. Embedded same-origin panels can follow the effective theme with `window.parent.uiLayer?.theme?.()` and the `ui-layer-change` event. This version has English copy. The browser must support CSS light-dark(), dialog and shadow DOM.

## Write a page

Run `npm ci` and `npm run dev` on a development machine. The preview contains fictional entities only. Add `import '../examples/garden'` to `renderer/pages.ts` and open Lights for the example. The route must already exist for the signed-in account.

To replace Home instead, create `renderer/my-home.tsx` and add `import './my-home'` to `renderer/pages.ts`. Reload after changing registrations. Remove the import to revert.

~~~tsx
import {registerPage, type PageProps} from './api'

function MyHome({hass,original}:PageProps) {
  const count = Object.values(hass.states).filter(
    e => e.entity_id.startsWith('light.') && e.state === 'on'
  ).length
  return <section className="card">
    <h1>Lights on · {count}</h1>
    <button className="outline" onClick={original}>Open original</button>
  </section>
}
registerPage({path:'/home',title:'Home',render:MyHome})
~~~

The plugin exposes `window.uiLayer` with React, registerPage, useEntity and usePage. A trusted same-origin module can also listen for `ui-layer-ready` and call registerPage. The return value unregisters the override. The host supplies the live hass object, panel, path, title, navigate, moreInfo and original. Never distribute entity IDs, user identifiers, private URLs, access tokens or private state in a public bundle. Treat extension code as trusted code with the same capabilities as the active browser user. The shadow root separates styles and provides no security boundary.

Custom panels that redesign another dashboard can declare `config.ui_layer` with a source path and view aliases. For example, a panel at /modern can set the following metadata.

~~~json
{"source":"/downstairs","views":[{"tab":"room","path":"living","title":"Living room"}]}
~~~

When both pages are available to the current user, /downstairs/living opens /modern?tab=room with the renderer enabled. Turning that view off returns to its original. The source must be a Lovelace panel.

For a local app with a classic Lovelace counterpart, use matching slugs such as `local_garden_tools` and `garden-tools`. Give the Lovelace dashboard a title ending with `(classic)`. Both must be available to the current account. Switching off the app in Renderer then opens the classic dashboard instead. Explicit links into the app with query parameters still reach the requested app workflow.

## Personal dashboards

An optional panel provider can set `config.ui_layer.provider` to a read-only WebSocket command named `<integration>/ui_layer_pages`. The response is keyed by the custom panel's existing URL slug. For each allowed dashboard, return `title`, `source`, `views` (same structure as above) and optionally `primary: true`. Register the personal panel without a native sidebar label. Enforce access both at the navigation endpoint and every time the page's data is read. Never send user lists, private configuration values, or another user's records in the public panel metadata. The community build ships with sample data only. Household-specific companion applications and credentials are separate.

## Verify a release

Run `npm run build` and `npm test`. The tests use local Chrome or Chromium through Playwright. Set CHROME to the browser executable if necessary. They exercise the production file at three widths in two themes, card fallback, user changes, linked pages, navigation and recovery. The optional Chakra component kit is separate from the React shell bundle.

Check that the package and integration versions match, rebuild the committed bundle, and test both a clean installation and an upgrade on the target Home Assistant version. Verify opt-in, rollback, a non-admin account and a dashboard with custom cards. Record the tested versions and limitations in the release notes.
