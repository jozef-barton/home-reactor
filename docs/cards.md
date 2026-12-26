# Community cards: real bundle checks

On 2026-12-24 the production renderer ran in an isolated Core **2026.12.2**, frontend **20261125.5**, Chromium **161.0.8219.4**. A temporary YAML dashboard used the published modules below, a signed-in test user and synthetic entities with real recorder history. This tests these configurations, not every option, browser, version or HACS installation workflow.

## What passed

The heading and simple entity row were React controls. Home Assistant created the following native elements inside the React layout. **None of these third-party implementations was rewritten in React.** All eight hosts retained their element identity at 1440, 390 and 820 px. Each received the same updated `hass` object as the host on both changes, without a repeat `setConfig` call. The state sequence was 20 → 27 → 18 °C and off → on → off. The checks included nonzero geometry and horizontal overflow.

| Project and tagged project license | Tested configuration and result |
| --- | --- |
| [Mushroom 5.5.1](https://github.com/piitaya/lovelace-mushroom/tree/v5.5.1) · Apache-2.0 | Light card with brightness control: off, 63%, off. |
| [Bubble Card 3.4.3](https://github.com/Clooos/Bubble-Card/tree/v3.4.3) · MIT | State button updated. Optional module service absent; the card read an empty local modules file. No popup or external modules tested. |
| [button-card 7.1.1](https://github.com/custom-cards/button-card/tree/v7.1.1) · MIT | Dashboard template resolved, state updated, tap opened the real more-info dialog. |
| [mini-graph-card 0.14.0](https://github.com/kalkih/mini-graph-card/tree/v0.14.0) · MIT | Numeric state updated; recorded history drew a non-flat SVG line. |
| [apexcharts-card 3.2.0](https://github.com/RomRider/apexcharts-card/tree/v3.2.0) · MIT | One series with state header and recorded history. The header follows the configured refresh delay. |
| [auto-entities 1.16.1](https://github.com/thomasloven/lovelace-auto-entities/tree/v1.16.1) · MIT | Filtered Entities card added and removed a matching sensor. |
| [layout-card 2.4.7](https://github.com/thomasloven/lovelace-layout-card/tree/v2.4.7) · MIT | Two child cards stayed side by side. A full `custom:grid-layout` view used the original HA panel, not the importer. |
| [card-mod 4.2.1](https://github.com/thomasloven/lovelace-card-mod/tree/v4.2.1) · MIT | Styling resource, not a card. A native Entities card kept a computed 7 px colored border even with deliberately delayed loading. No theme-wide styling claim. |

**Loading order matters.** A cold start could mount the Entities card before card-mod installed its first-render hooks. Native cards with `card_mod` (including nested rows) wait for registration for up to three seconds. If that resource is absent or slower, the card can still be used without the requested styling. The [single foreground color example](renderer.md#editable-cards) is handled directly by the importer.

**Recovery:** An unregistered custom card produced an inline message alongside a working heading. **Open original** restored the same dashboard and selected view. HA still reports the missing resource until it is installed. A custom view type stayed with HA automatically. Opening the working dashboard with `?home_reactor=off` loaded the original cards without mounting Home Reactor. See also [recovery and the simulated corpus](renderer.md#dashboard-compatibility).

## History cost

In a separate view the gauge, button, glance, sensor line and plain Markdown rendered as five React cards, with zero hosted elements in the overlay. The meter read 18, recorder data drew the React line and the button opened HA's more-info dialog.

The renderer disconnects the original `hui-view` while importing a dashboard. The Lovelace configuration host remains available to helpers and dashboard templates. Unsupported views, editing and **Open original** restore the native view. Fresh Chromium tabs sent these commands at startup on the Core/frontend pair above:

| Fixture | Original only (`?home_reactor=off`) | Hybrid |
| --- | --- | --- |
| One hosted `history-graph` | 1 HA graph, 1 `history/stream` | 1 HA graph, 1 `history/stream` |
| One reinterpreted sensor line | 1 HA graph, 1 `history/stream` | 0 HA graphs, 0 streams, 1 `history/history_during_period` |

These counts measure startup requests, not ongoing bandwidth. The React history query refreshes every two minutes while visible. The loader releases the original view immediately on a download error or after four seconds if the download stalls. If the original starts first, its stream may open before the view disconnects.

## Repeat locally

Use Node 24+, `npm ci`, `npx playwright install chromium` and `npm run build`. In a disposable Linux Python 3.14 environment with C/C++ build tools and Python headers, install:

```sh
python -m pip install homeassistant==2026.12.2 home-assistant-frontend==20261125.5 \
  SQLAlchemy==2.1.9 fnv-hash-fast==2.0.3 psutil-home-assistant==0.0.1 \
  pymicro-vad==1.0.1 pyspeex-noise==1.0.2
```

From the repository root run `npm run test:cards`. Set `HA_PYTHON` to the absolute Python executable if it is not `python3`. On Windows the test launches Python through the default WSL distribution; use a Linux executable path. Core can install additional requirements during bootstrap.

This integration test runs [the browser checks](../tests/cards.mjs) against [temporary Core](../tests/ha_cards.py). It downloads the first five release assets and last three tagged JS files directly from upstream, verifies all eight SHA-256 pins, then serves them on loopback. To reuse local copies set `CARD_FIXTURES` in the Python environment to a directory outside the checkout with those exact filenames and bytes. The test uses no existing HA session. No community bundles are included in the repository or packages. Project licenses above refer to the tagged repositories, not a grant to redistribute embedded dependencies.
