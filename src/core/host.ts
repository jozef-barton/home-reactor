// Hosting: the page runs in its own document, inside Home Assistant (an iframe the panel element opens with
// ?host=ha&theme=light|dark) or on its own (a preview or a dev server). The host tells it HA's light/dark and whether
// HA's sidebar makes the screen narrow, and may change both at any time.
import { useSyncExternalStore } from 'react'

export const hosted = () => /[?&]host=ha\b/.test(location.search)

// The theme lives on <html data-theme>, which the tokens key on (the page's own <head> script sets it from ?theme=
// before the first paint, so there's no flash of the other theme).
export const setTheme = (t?: string) => {
  const dark = t === 'dark'
  const html = document.documentElement
  html.dataset.theme = dark ? 'dark' : 'light'
  html.classList.toggle('dark', dark)
  html.classList.toggle('light', !dark)
}

// Narrow (HA's sidebar collapsed to a menu button, or a phone): a tiny store the page reads with useNarrow().
let narrow = false
const listeners = new Set<() => void>()
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f) } }
export const setNarrow = (v: boolean) => { v = !!v; if (v !== narrow) { narrow = v; listeners.forEach((f) => f()) } }
export const useNarrow = () => useSyncExternalStore(subscribe, () => narrow)
