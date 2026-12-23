/*
 * Changes and questions, the same way on every screen:
 *   run()     a change: its key is busy meanwhile (no double submit); then a toast (with Undo when it can be undone)
 *             or "Couldn't <what>." through errMsg
 *   busy()    whether a key is running
 *   confirm() the one confirmation dialog (title = the question, Cancel + the verb); a bottom sheet on a phone
 *   flash()   a toast; done(): the success toast, with Undo
 */
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { Button, Dialog, Portal, Text } from '@chakra-ui/react'
import { errMsg as defaultErrMsg } from '../core/errors'
import { showToast } from './toaster'

export type Ask = { title: string; body?: string; ok: string; danger?: boolean }
type Asking = Ask & { resolve: (v: boolean) => void }
export type RunOpts = { what: string; ok?: string; undo?: () => Promise<unknown>; undoWhat?: string }
export type Actions = {
  run: (key: string, fn: () => Promise<unknown>, opts: RunOpts) => Promise<boolean>
  busy: (key: string) => boolean
  confirm: (ask: Ask) => Promise<boolean>
  flash: (text: string, type?: 'info' | 'success' | 'error') => void
  done: (text: string, undo?: () => Promise<unknown>, undoWhat?: string) => void
}

const Ctx = createContext<Actions | null>(null)
export const useActions = () => {
  const a = useContext(Ctx)
  if (!a) throw new Error('useActions outside ActionsProvider')
  return a
}

export function ActionsProvider(props: { children: ReactNode; errMsg?: (what: string, err: unknown) => string }) {
  const errMsg = props.errMsg || defaultErrMsg
  const [busySet, setBusy] = useState<Set<string>>(new Set())
  const busyRef = useRef(busySet)
  busyRef.current = busySet
  const [ask, setAsk] = useState<Asking | null>(null)

  // Toasts (system 6.16): info and success about 4 s, errors 6 s, with an action 9 s.
  const flash = useCallback((text: string, type: 'info' | 'success' | 'error' = 'info') => {
    showToast({ description: text, type, closable: true, duration: type === 'error' ? 6000 : 4000 })
  }, [])
  const done = useCallback((text: string, undo?: () => Promise<unknown>, undoWhat?: string) => {
    showToast({
      description: text, type: 'success', closable: true, duration: undo ? 9000 : 4000,
      action: undo ? {
        label: 'Undo',
        onClick: () => { void (async () => { try { await undo(); flash('Undone', 'info') } catch (e) { flash(errMsg(undoWhat || 'undo that', e), 'error') } })() },
      } : undefined,
    })
  }, [flash, errMsg])
  const run = useCallback(async (key: string, fn: () => Promise<unknown>, opts: RunOpts) => {
    if (busyRef.current.has(key)) return false
    setBusy((s) => new Set(s).add(key))
    let ok = false
    try {
      await fn()
      ok = true
      if (opts.ok) done(opts.ok, opts.undo, opts.undoWhat)
    } catch (err) {
      flash(errMsg(opts.what, err), 'error')
    }
    setBusy((s) => { const n = new Set(s); n.delete(key); return n })
    return ok
  }, [flash, done, errMsg])
  const confirm = useCallback((a: Ask) => new Promise<boolean>((resolve) => setAsk({ ...a, resolve })), [])
  const answer = (yes: boolean) => { if (ask) ask.resolve(yes); setAsk(null) }
  const value = useMemo<Actions>(() => ({ run, busy: (k) => busySet.has(k), confirm, flash, done }), [run, busySet, confirm, flash, done])

  return (
    <Ctx.Provider value={value}>
      {props.children}
      <Dialog.Root open={!!ask} onOpenChange={(e) => { if (!e.open) answer(false) }} role="alertdialog" placement={{ base: 'bottom', md: 'center' }}
        motionPreset={{ base: 'slide-in-bottom', md: 'scale' }}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content maxW={{ base: 'full', md: '480px' }} w="full" mx={{ base: '0', md: '4' }} mb={{ base: '0', md: 'auto' }}
              borderBottomRadius={{ base: '0', md: 'l3' }} pb={{ base: 'env(safe-area-inset-bottom)', md: '0' }}>
              <Dialog.Header p="5" pb="2"><Dialog.Title>{ask?.title}</Dialog.Title></Dialog.Header>
              {ask?.body && <Dialog.Body px="5" py="0"><Text color="fg.body">{ask.body}</Text></Dialog.Body>}
              <Dialog.Footer p="5" gap="2">
                <Button variant="ghost" onClick={() => answer(false)}>Cancel</Button>
                <Button variant="solid" colorPalette={ask?.danger ? 'danger' : 'brand'} onClick={() => answer(true)}>{ask?.ok}</Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Ctx.Provider>
  )
}
