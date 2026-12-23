// Toasts (DESIGN_SYSTEM.md 6.16): bottom left of the content area, at most two, the newest on top. Errors are
// role="alert", the rest role="status".
import { Toaster as ChakraToaster, Portal, Stack, Toast, createToaster } from '@chakra-ui/react'

export const toaster = createToaster({ placement: 'bottom-start', pauseOnPageIdle: true, max: 2, offsets: { left: '16px', bottom: '16px', right: '16px', top: '16px' } })

// Every toast goes through here: a new one shows at once and pushes out the oldest, rather than waiting in a queue.
export function showToast(opts: Parameters<typeof toaster.create>[0]) {
  const shown = toaster.getVisibleToasts()
  if (shown.length >= 2) toaster.remove(shown[shown.length - 1].id)
  return toaster.create(opts)
}

export function Toaster() {
  return (
    <Portal>
      {/* Above dialogs and the drawer (modal, 1400), below picker lists and menus (popover, 1500): on a phone a toast
          would otherwise lie over a list's last options and swallow the tap. */}
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: '4' }} css={{ zIndex: '1450 !important' }}>
        {(toast) => (
          <Toast.Root width={{ md: 'sm' }} role={toast.type === 'error' ? 'alert' : 'status'} aria-live={toast.type === 'error' ? 'assertive' : 'polite'}>
            <Stack gap="1" flex="1" maxWidth="100%">
              {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
              {toast.description && <Toast.Description>{toast.description}</Toast.Description>}
            </Stack>
            {toast.action && <Toast.ActionTrigger minH={{ base: '10', md: '8' }}>{toast.action.label}</Toast.ActionTrigger>}
            {toast.closable && <Toast.CloseTrigger aria-label="Close" minW={{ base: '10', md: '8' }} minH={{ base: '10', md: '8' }} top="1" insetEnd="1" />}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  )
}
