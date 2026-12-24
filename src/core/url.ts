// The page's view state in the address (DESIGN_SYSTEM.md 7.3). Inside Home Assistant the view lives in the outer
// page's query (/my-panel?tab=x&item=y), which is what the person sees, copies and refreshes; the panel's iframe is
// same-origin so it can write it. Outside Home Assistant: this page's own query. replaceState only: HA's router must
// not see a navigation.
import { hosted } from './host'

const target = (): Window => {
  try {
    if (hosted() && window.parent !== window && window.parent.location.origin === location.origin) return window.parent
  } catch { /* cross-origin: our own URL */ }
  return window
}
// A hosted preview copy (<html data-preview>) is reloaded at its original address, so it keeps the view for the
// browser session (sessionStorage of that page only).
const PREVIEW_KEY = 'home-reactor-preview-view'
const preview = () => typeof document !== 'undefined' && document.documentElement.hasAttribute('data-preview')
try {
  if (preview() && !location.search) {
    const kept = window.sessionStorage.getItem(PREVIEW_KEY)
    if (kept && kept.startsWith('?')) history.replaceState(history.state, '', location.pathname + kept + location.hash)
  }
} catch { /* no storage in this frame */ }

export const getParam = (k: string): string | null => {
  try { return new URL(target().location.href).searchParams.get(k) } catch { return null }
}
export const setParams = (o: Record<string, string | null | undefined>) => {
  try {
    const w = target()
    const u = new URL(w.location.href)
    for (const [k, val] of Object.entries(o)) { if (val == null || val === '') u.searchParams.delete(k); else u.searchParams.set(k, val) }
    if (u.href !== w.location.href) w.history.replaceState(w.history.state, '', u.pathname + u.search + u.hash)
    if (preview()) { try { window.sessionStorage.setItem(PREVIEW_KEY, u.search) } catch { /* no storage */ } }
  } catch { /* no URL to write */ }
}
// A link to the same view (for real <a href> on rows, so Ctrl-click opens it in a new tab).
export const viewHref = (o: Record<string, string | null>) => {
  try {
    const w = target()
    const u = new URL(w.location.href)
    for (const [k, val] of Object.entries(o)) { if (val == null) u.searchParams.delete(k); else u.searchParams.set(k, val) }
    return u.pathname + u.search
  } catch { return '#' }
}

// Moving to another view of the same page without leaving it: the app's shell listens with onGo. Links to it keep a
// real href (viewHref) for Ctrl-click and copying.
const GO = 'home-reactor-go'
export const goTo = (o: Record<string, string | null>) => { window.dispatchEvent(new CustomEvent(GO, { detail: o })) }
export const onGo = (f: (o: Record<string, string | null>) => void) => {
  const on = (e: Event) => f((e as CustomEvent).detail || {})
  window.addEventListener(GO, on)
  return () => window.removeEventListener(GO, on)
}
