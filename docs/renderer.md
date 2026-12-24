# Home Reactor renderer guide

[Quickstart and installation](../README.md) · [Contributing](../CONTRIBUTING.md)

## Rollout and recovery

Both the setup screen and an empty YAML entry start with the original interface. Each signed-in user can opt in from Profile → Renderer on this browser. Only `default_for_all: true` changes the initial policy. Preferences are local to the browser, origin and account.

For an upgrade, back up the integration directory, configuration and any custom pages. Replace the whole `custom_components/home_reactor` directory, restart Core and refresh the browser. The Python loader, fonts and `www/home-reactor.js` must come from the same build. For an earlier pre-release with a different domain, remove its registration, update extension IDs and reinstall. To roll back, restore the old directory and configuration as a unit and restart.

Use **Open original** on a redesigned page to visit Home Assistant’s version. For emergency recovery, load `/config?home_reactor=off` directly in a fresh tab. When that parameter is present at startup the module does nothing for the lifetime of the tab. To remove the integration, remove its config entry or its YAML key, restart and refresh. Remove the directory after disabling it.

## Content security policy

The production preview runs under `default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; font-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'`. This is a test fixture, not a policy to apply to a Home Assistant server.

The loader needs same-origin module scripts. Three Geist WOFF2 files load beside the module; blocking same-origin fonts leaves system fallbacks. Static CSS is installed through `CSSStyleSheet` and `adoptedStyleSheets`, with layout changes through CSSOM. The renderer does not require inline script, inline style elements or `data:` fonts. A policy blocking the module prevents startup. Home Assistant itself needs its own assets and WebSocket connection; third-party cards, custom pages and the optional Chakra kit have separate requirements. Do not weaken your server policy to accommodate an untrusted card.

## Dashboard compatibility

Before enabling the renderer, open **Profile → Renderer** and select **Check** beside a dashboard. This requests only that dashboard's configuration through your existing session. It lists card counts and unique types by visible view, without loading card code, changing preferences or sending device commands. It counts leaf cards, not stack containers. Disabled items are skipped, gated content is not listed, and a generated or unsupported layout is marked for the original. It predicts routing, not whether a third-party resource is installed or working.

These are production-bundle tests with fictional dashboard configurations and a **simulated** Home Assistant host. Native means the card configuration reached the host helper intact. It does not mean a third-party bundle, history database, map or live device was tested. See [dashboard corpus](../tests/corpus.mjs) and [interaction tests](../tests/run.mjs).

| Configuration | Observed behavior |
| --- | --- |
| Generated strategy (`original-states`), unsupported custom layout | Original panel remains available; no attempt to recreate the generator or layout. |
| Sections with headings, simple tiles and simple entity lists with header toggle disabled | React sections and rows; cards with custom actions go to HA. |
| Manual dashboard with multiple views | React tabs navigate between visible views. A view restricted to a different account is absent. |
| Panel with a picture entity and markdown, header and badge | React wrapper with native elements; the picture action is preserved. |
| Masonry view with history graph, energy distribution, map, calendar and thermostat | Native card factories, in a responsive grid. No guarantee of pixel-identical masonry placement. |
| Mushroom light, Button Card and Mini Graph Card configurations | Native factory handoff only. Install the corresponding resources in HA. No community bundles are redistributed. |
| Native element after a state update | The same element receives the new authenticated `hass` object. |
| State-based conditional card | Absent initially, mounts on match and unmounts when false. Other visibility rules require HA support; if the helper is absent the view stays native. |
| Missing custom card returning an error element | Inline unavailable message with **Open original**. Sibling cards stay visible. The original may also need the missing resource. |

The importer handles simple `state` and `state_not` comparisons against available entities. Unknown rules are not treated as permission to display a card. If the entire helper API fails, the renderer returns to the original panel. An individual lazy error element can request a rebuild before the six-second timeout. To recover even if the renderer cannot start, load `/config?home_reactor=off` in a fresh tab.

## What changes

* The shell provides navigation, quick search, notifications, appearance, density and a page list. Search includes device names and panel titles. Desktop has a collapsible sidebar. Narrow screens use a drawer.
* Home, areas, lighting, climate, security, maintenance, sensors, activity, calendars, tasks and settings use live data. Admins can browse devices, integrations, areas, system information, updates, repairs, dashboards, apps, backups, tags, blueprints and voice assistants. Some screens provide a summary with a link to the full native workflow. Examples include media browsing, location maps, account management, energy analysis and automation editing.
* The importer reads the active dashboard via the signed-in browser's connection. It converts plain headings, tiles, entities and simple groups. Complex actions, custom cards and formatting use Home Assistant card helpers. Panel and section layouts can include badges, headers, footers and visibility rules. Generated strategies, unsupported structures and views with unavailable visibility helpers stay with Home Assistant. Core editing screens retain their built-in workflow. For original custom and ingress panels, turning a page off restores the native navigation around it.
* The host uses Home Assistant’s current frontend layout and shadow DOM. It does not replace Core files. Future frontend releases may change the layout. Missing host elements leave the original interface available. Always test on a secondary browser after an update.
* Native dialogs and panels follow the Home Assistant theme. The renderer’s theme setting changes its own surfaces. Embedded same-origin panels can follow the effective theme with `window.parent.homeReactor?.theme?.()` and the `home-reactor-change` event. This version has English copy. The browser must support CSS light-dark(), dialog and shadow DOM.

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

The plugin exposes `window.homeReactor` with React, registerPage, useEntity and usePage. A trusted same-origin module can also listen for `home-reactor-ready` and call registerPage. The return value unregisters the override. The host supplies the live hass object, panel, path, title, navigate, moreInfo and original. Never distribute entity IDs, user identifiers, private URLs, access tokens or private state in a public bundle. Treat extension code as trusted code with the same capabilities as the active browser user. The shadow root separates styles and provides no security boundary.

Custom panels that redesign another dashboard can declare `config.home_reactor` with a source path and view aliases. For example, a panel at /modern can set the following metadata.

~~~json
{"source":"/downstairs","views":[{"tab":"room","path":"living","title":"Living room"}]}
~~~

When both pages are available to the current user, /downstairs/living opens /modern?tab=room with the renderer enabled. Turning that view off returns to its original. The source must be a Lovelace panel.

For a local app with a classic Lovelace counterpart, use matching slugs such as `local_garden_tools` and `garden-tools`. Give the Lovelace dashboard a title ending with `(classic)`. Both must be available to the current account. Switching off the app in Renderer then opens the classic dashboard instead. Explicit links into the app with query parameters still reach the requested app workflow.

## Personal dashboards

An optional panel provider can set `config.home_reactor.provider` to a read-only WebSocket command named `<integration>/home_reactor_pages`. The response is keyed by the custom panel's existing URL slug. For each allowed dashboard, return `title`, `source`, `views` (same structure as above) and optionally `primary: true`. Register the personal panel without a native sidebar label. Enforce access both at the navigation endpoint and every time the page's data is read. Never send user lists, private configuration values, or another user's records in the public panel metadata. The community build ships with sample data only. Household-specific companion applications and credentials are separate.

## Verify a release

Run `npm run build` and `npm test`. The default uses local Chrome or Playwright Chromium. Install Playwright's browser binaries and repeat with `BROWSER` set to `chromium`, `firefox` and `webkit` for the matrix. The tests exercise the production file at three widths in two themes, card fallback, user changes, linked pages, navigation and recovery. `npm run test:consumers` separately installs, builds and opens the Lite and Full packages.

To repeat one Core/frontend pair from the [support matrix](../README.md#compatibility), create an empty Linux Python 3.14 virtual environment and install the matching `homeassistant` and `home-assistant-frontend` versions. From the checkout, run `python tests/ha_smoke.py off`, `python tests/ha_smoke.py all` and `python tests/ha_smoke.py flow` in separate processes. Each boots a temporary configuration on loopback, checks the default and compares served assets with the build. The flow case also unloads the entry.

Check that the package and integration versions match, rebuild the committed bundle, and test both a clean installation and an upgrade on the target Home Assistant version. Verify opt-in, rollback, a non-admin account and a dashboard with custom cards. Record the tested versions and limitations in the release notes.
