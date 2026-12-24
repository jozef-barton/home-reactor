---
name: home-reactor
description: Build or review a React page for Home Reactor using the fictional Home Assistant preview. Use for page overrides, theme choices, native card fallback, or verification in a Home Reactor checkout.
---

# Work on one page

1. Confirm the target route and the task it should support. Use an existing route from `preview/sample.js`, such as `/light`. Use fictional entities and the local preview. Never ask for a live token or dashboard export.
2. Read `renderer/api.tsx`, `renderer/components.tsx` and `examples/garden.tsx`. Create a TSX module beside the example and import it once from `renderer/pages.ts`. Register one unique absolute route with `registerPage({path, title, render})`. Do not change the built-in routing table for a page override.
3. Accept `PageProps`. Filter the current `hass.states`, allow for empty or unavailable data and hidden entities, and render text through React. Provide an `Original` button and a useful heading. Keep complex card actions, confirmations and permissions with Home Assistant. Never operate a device on page load.
4. Reuse the theme tokens and accessible controls. Try `npm ci` and `npm run dev`, then open the existing route in the preview. Check keyboard access, both themes, a narrow layout, a non-admin session (`?member`) and the original page.
5. Run `npm run build` and `npm test`. Report the route, files changed and actual results. For an experiment remove the temporary import and rebuild. Keep deployment and live actions out of this workflow.
