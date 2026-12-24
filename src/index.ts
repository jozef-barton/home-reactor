// The layer's core: hosting, Home Assistant access, the address as view state, formatters and errors for people.
// No style system, no components: a panel can use plain HTML + the design tokens (design-system/tokens.css) with
// only this. The optional kit (home-reactor/kit) adds components.
export { hosted, setTheme, setNarrow, useNarrow } from './core/host'
export { hassAccess, type Hass, type HassAccess } from './core/hass'
export { getParam, setParams, viewHref, goTo, onGo } from './core/url'
export { DOT, DASH, plural, words, toDate, date, dateTime, ago, sameJSON } from './core/format'
export { createErrors, reason, errMsg, type ErrorWords } from './core/errors'
