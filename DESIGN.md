# Home Reactor

Use the neutral pack and the supplied design system. The renderer runs in a shadow root. The host selector replaces the document root for tokens and system theme. The independent component kit remains available for panels with their own document.

* A page is a Home Assistant panel or dashboard view. Original opens the existing page with its full controls. Imported uses live dashboard configuration. Integrated pages keep the original contents in the React navigation frame. A custom page is a trusted React component registered against an existing route.
* The Home page leads with occupancy, comfort, lighting and room controls. Active states use the accent. Green means connected or complete, amber needs attention, red means an error. Idle readings stay neutral.
* Shared patterns are Shell, Dialog, Switch, EntityRow, EntityList, Page, State, Search, and Trend. The sidebar collapses at 980 px. Touch targets grow to 44 px. Factual charts use a single series and a text alternative.
* Settings follow the account on this browser. Keep security, system changes, sign-out, third-party cards and editors with Home Assistant. Respect its own account, routing, edited panels, kiosk mode and server permissions. A direct original link is available for each redesign.
* Search terms stay in memory so private names do not enter URLs. The host owns dashboard paths and query strings. Entry into settings uses a dedicated parameter. Opening an original page once uses a temporary query parameter.
