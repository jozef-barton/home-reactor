// The kit's root: Chakra with the design system's theme, plus the toaster.
import type { ReactNode } from 'react'
import { ChakraProvider } from '@chakra-ui/react'
import { system } from './theme'
import { Toaster } from './toaster'

export function KitProvider(props: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      {props.children}
      <Toaster />
    </ChakraProvider>
  )
}
