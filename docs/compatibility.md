# Compatibility and test coverage

To check your own dashboard, open **Profile → Renderer → Check compatibility** in Home Assistant and select the dashboard. You can do this before enabling the renderer. The results below describe the configurations we tested.

## Dashboard cards in 0.4.1

React rendered all 25 layouts in the [fixed test set](renderer.md#editable-cards). Of those, 23 required no native visual component. The other two used an installed custom entity row or Home Assistant’s camera player. The camera test checked an offline binding only. Live playback remains unverified.

Vanilla renders 23 of the same layouts on its own and all 25 when you supply both elements.

The importer supports a standalone `states()` lookup and one supported `ha-card` text color. It does not evaluate general templates or apply arbitrary card-mod CSS.

For card-specific details, see the [dashboard matrix](renderer.md#dashboard-compatibility) and [eight community resource checks](cards.md).

## Home Assistant

Isolated checks with Python 3.14 covered empty YAML, explicit enablement and setup through a config entry. They verified the frontend module URL, file serving and config entry unload.

| Core | Frontend | Build that passed |
| --- | --- | --- |
| 2026.12.2 | 20261125.5 | 0.4.1 with split loader and versioned assets |
| 2026.12.3 | 20261125.7 | Earlier single-module build |
| 2026.11.3 | 20261028.8 | Earlier single-module build |
| 2026.10.4 | 20260930.5 | Earlier single-module build |

On **Home Assistant Green** with Core 2026.12.2 and frontend 20261125.5, we tested 0.4.1 in a signed-in session with `default_for_all: true`. We checked imported views, native fallback, saved preferences, **Open original** and the recovery URL (`/config?home_reactor=off`). Saved dashboard files stayed unchanged.

The distributed component does not migrate pre-release keys. Back up your configuration before switching.

## Browsers

The English interface requires CSS `light-dark()`, constructable stylesheets, native dialogs and shadow DOM.

- **Automated checks** run in Chromium, Firefox and WebKit with a simulated host at widths of 390, 820 and 1440 px in both light and dark modes.
- **Safari 26.5 on macOS 26.5.1** passed desktop checks against the production build of the fictional preview. These covered opt-in, all 25 card layouts, selected interactions, recovery, bypass and the Garden override.

[Back to the README](../README.md)
