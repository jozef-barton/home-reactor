# Home Reactor renderer guide

[Quickstart and installation](../README.md) · [Contributing](../CONTRIBUTING.md)

## Rollout and recovery

Both the setup screen and an empty YAML entry start with the original interface. Each signed-in user can opt in from Profile → Renderer on this browser. Only `default_for_all: true` changes the initial policy. Preferences are local to the browser, origin and account.

For an upgrade, back up the integration directory, configuration and any custom pages. Replace the whole `custom_components/home_reactor` directory, restart Core and refresh the browser. The Python loader and **all** of `www/` must come from the same build. The script and font paths share a version derived from their contents. For an earlier pre-release with a different domain, remove its registration, update extension IDs and reinstall. To roll back, restore the old directory and configuration as a unit and restart.

On a fresh load of an ordinary dashboard, an opted-out account downloads only `home-reactor.js` and its shared helper `suspend.js` (about 3.6 kB combined before compression in 0.4.1). The loader checks navigation, storage and account changes. Opening Profile, Settings or the renderer options loads the React bundle so you can inspect compatibility or opt in. Sidebar subscriptions and summary requests start only on opt-in.

Use **Open original** on a redesigned page to visit Home Assistant’s version. For emergency recovery, load `/config?home_reactor=off` directly in a fresh tab. This skips startup until the next full page load and leaves your preferences intact. To remove the integration, remove its config entry or its YAML key, restart and refresh. Remove the directory after disabling it.

## Content security policy

The production preview runs under `default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'none'; font-src 'self'; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'`. This is a test fixture, not a policy to apply to a Home Assistant server.

The loader needs same-origin module scripts. Three Geist WOFF2 files load beside the module; blocking same-origin fonts leaves system fallbacks. Static CSS is installed through `CSSStyleSheet` and `adoptedStyleSheets`, with layout changes through CSSOM. The renderer does not require inline script, inline style elements or `data:` fonts. A policy blocking the module prevents startup. Home Assistant itself needs its own assets and WebSocket connection; third-party cards, custom pages and the optional Chakra kit have separate requirements. Do not weaken your server policy to accommodate an untrusted card.

## Dashboard compatibility

Before enabling the renderer, open **Profile → Renderer** and select **Check** beside a dashboard. This requests only that dashboard's configuration through your existing session. It lists card counts and unique types by visible view, without loading card code, changing preferences or sending device commands. It counts leaf cards, not stack containers. Disabled items are skipped, gated content is not listed, and a generated or unsupported layout is marked for the original. It predicts routing, not whether a third-party resource is installed or working.

For the separate isolated Core run using published community resources and recorder history, see [real card checks](cards.md). The table below describes production-bundle tests with fictional dashboard configurations and a **simulated** host. Here native means the card configuration reached the host helper intact. See [dashboard corpus](../tests/corpus.mjs) and [interaction tests](../tests/run.mjs).

| Configuration | Observed behavior |
| --- | --- |
| Generated strategy (`original-states`), unsupported custom layout | Original panel remains available; no attempt to recreate the generator or layout. |
| Sections with headings, simple tiles and simple entity lists | React sections and rows. Unsupported controls, structured names and unrecognized actions stay with HA. |
| Manual dashboard with multiple views | React tabs navigate between visible views. A view restricted to a different account is absent. |
| Panel with a picture entity and markdown, header and badge | React layout with plain Markdown; badges and unsupported picture options use HA. |
| Masonry view with history graph, energy distribution, map, calendar and a thermostat with extra features | Native card factories, in a responsive grid. Placement, spans, view themes and square sizing can differ. |
| Mushroom light with `show_brightness_control`, Button Card and Mini Graph Card | HA renders these configurations using installed resources. The basic Mushroom light example below uses React. No community bundles are redistributed. |
| Native element after a state update | The same element receives the new authenticated `hass` object. |
| State-based conditional card | Absent initially, mounts on match and unmounts when false. Other visibility rules require HA support; if the helper is absent the view stays native. |
| Missing custom card returning an error element | Inline unavailable message with **Open original**. Sibling cards stay visible. The original may also need the missing resource. |

The importer handles literal `state` and `state_not` comparisons against available entities. Entity references and uncertain rules need a visibility helper; pending content stays absent. If the helper is unavailable, the view returns to the original panel. A single failing card gets inline recovery. A lazy resource can request a rebuild even after the six-second unavailable message appears. To recover even if the renderer cannot start, load `/config?home_reactor=off` in a fresh tab.

## Editable cards

The importer turns a supported configuration into a typed model at runtime. It does not generate a source file per card or change YAML. To customize the installed renderer, edit [ReactCard and its children](../renderer/cards.tsx), then rebuild. `ReadingRow` receives a reading, a callback and a busy flag. The [adapter](../renderer/card-binding.ts) owns formatting, service calls, more-info, navigation and data subscriptions. For a standalone React or Chakra view use `interpret(config, bindings)` from `home-reactor/cards`; an undefined result means the card needs another renderer. The packaged examples use local state.

For plain HTML load [vanilla-cards.js](../src/vanilla-cards.js) as a classic script. Put an element with `id="reading"` in the page and run this in your own script:

```js
const root = document.getElementById('reading')
const config = { type: 'gauge', entity: 'sensor.bench', min: 0, max: 40 }
const states = { 'sensor.bench': { state: '21', attributes: { unit_of_measurement: '°C' } } }
if (!HomeReactorCards.renderCard(root, config, { states })) {
  root.textContent = 'Open the original dashboard.'
}
```

Supply fresh bindings on each render. Vanilla creates ordinary DOM nodes and accepts optional `dispatch`, `history`, `forecast`, `tasks` and `shoppingList` inputs. It makes no connection and cannot mount an HA fallback by itself. Service controls need a dispatcher. `camera(id)` and `customRow(config)` may supply host elements; without them those configurations return `false`. To customize the generated script in this repository edit [dom.ts](../src/cards/dom.ts) and run `npm run build`. Using the shipped script requires no build.

The [fixed test set](../tests/common.mjs) includes 18 common examples (one per family) and seven advanced configurations. React renders **25/25 layouts**. **23/25** need no native visual component; the other two host a custom row or camera player. Vanilla handles the same 23 alone and all 25 with caller-supplied elements. These counts describe the examples below, not usage statistics or full feature parity.

| Examples | Scope |
| --- | --- |
| Heading, tile, entity, entities, button, glance | Text, state, simple toggles, supported actions. Special rows such as covers and scripts in Entities use HA. |
| Gauge, sensor | Meter with thresholds; numeric line history. React uses timestamps and keeps extrema per horizontal pixel. |
| Light, media-control, thermostat | Brightness presets, supported playback controls, single target temperature steps and HVAC modes. Use the original for richer controls. |
| Weather-forecast, todo-list, shopping-list | Up to five forecast entries; add and complete tasks where supported. Ambiguous shopping lists stay with HA. |
| Picture, picture-entity, picture-glance, Markdown | Local static images; plain text, headings and bold. HTML and rich formatting stay with HA. |

Tap, hold (Alt+Enter) and double-tap (Shift+Enter) support more-info, toggle, local navigation and services with data and targets. Simple confirmations require acceptance. Exemptions and unrecognized options stay with HA.

| Advanced example | What the importer handles |
| --- | --- |
| Light tile | One `light-brightness` slider on a dimmable light. Commit a percentage or turn off at zero. |
| Custom Entities row | React owns the list and header. HA creates the installed row from `type` and `entity`. The test supplies an example row; missing resources still need installation. |
| Button action | `fire-dom-event` emits a bubbling, composed `ll-custom` with the configured detail. The consumer must listen for it. |
| Live picture-entity | React owns the card and gestures. HA's `hui-image` owns authenticated playback. Tested with an offline camera in Core, not a live video feed. |
| Markdown | One standalone `{{ states("domain.object") }}` lookup, updated as literal text. Richer templates stay with HA. |
| Styled entity | A single `ha-card` foreground color from a limited named or hex palette. Other card-mod styles use the installed resource. |
| Mushroom light | Basic light state and brightness, toggle on tap and more-info on hold. Cards requesting extra controls still use Mushroom. |

Before opt-in the compatibility check reports reasons and simplified layouts. On an imported dashboard, **Page settings → Check current view** counts mounted cards, hosted parts, the original view and available history-graph subscription handles. This snapshot is not a network trace. See [history measurements](cards.md#history-cost).

## What changes

* The shell provides navigation, quick search, notifications, appearance, density and a page list. Search includes device names and panel titles. Desktop has a collapsible sidebar. Narrow screens use a drawer.
* Home, areas, lighting, climate, security, maintenance, sensors, activity, calendars, tasks and settings use live data. Admins can browse devices, integrations, areas, system information, updates, repairs, dashboards, apps, backups, tags, blueprints and voice assistants. Some screens provide a summary with a link to the full native workflow. Examples include media browsing, location maps, account management, energy analysis and automation editing.
* The importer reads the active dashboard via the signed-in browser's connection. Panel and section layouts can include badges, headers, footers and visibility rules. Generated strategies, unsupported structures and views with unavailable visibility helpers stay with Home Assistant. Core editing screens retain their built-in workflow. For original custom and ingress panels, turning a page off restores the native navigation around it.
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

## Verify a release

Run `npm run build` and `npm test`. The default uses local Chrome or Playwright Chromium. Install Playwright's browser binaries and repeat with `BROWSER` set to `chromium`, `firefox` and `webkit` for the matrix. The tests exercise the production file at three widths in two themes, card fallback, user changes, linked pages, navigation and recovery. `npm run test:consumers` separately installs, builds and opens the Lite and Full packages.

To repeat one Core/frontend pair from the [support matrix](compatibility.md#home-assistant), create an empty Linux Python 3.14 virtual environment and install the matching `homeassistant` and `home-assistant-frontend` versions. From the checkout, run `python tests/ha_smoke.py off`, `python tests/ha_smoke.py all` and `python tests/ha_smoke.py flow` in separate processes. Each boots a temporary configuration on loopback, checks the default and compares served assets with the build. The flow case also unloads the entry.

Check that the package and integration versions match, rebuild the committed bundle, and test both a clean installation and an upgrade on the target Home Assistant version. Verify opt-in, rollback, a non-admin account and a dashboard with custom cards. Record the tested versions and limitations in the release notes.
