/*
 * The kit's shared components (DESIGN_SYSTEM.md 6): one look for sections, rows, switches, pickers, fields, chips and
 * the empty, error and loading states, so no screen restyles a control locally. Values come from the theme
 * (theme.ts -> the design tokens) only.
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Box, Button, Card, Combobox, Flex, HStack, Heading, HoverCard, IconButton, Input, Portal, Select, Skeleton, Slider, Stack, Switch, Text,
  Tooltip, createListCollection, useFilter, useListCollection,
} from '@chakra-ui/react'
import { CircleAlert, Info, RefreshCw, type LucideIcon } from 'lucide-react'

// ---------- layout ----------

export function Section(props: { title: ReactNode; icon?: LucideIcon; actions?: ReactNode; description?: ReactNode; children?: ReactNode; id?: string; busy?: boolean; label?: string }) {
  const Icon = props.icon
  return (
    <Card.Root variant="outline" id={props.id} minW="0" aria-busy={props.busy || undefined} aria-label={props.label}>
      <Card.Header pb="0" gap="1">
        <Flex align="center" gap="2" wrap="wrap" minH="8">
          {Icon && <Box color="fg.subtle" display="flex"><Icon size={16} aria-hidden /></Box>}
          <Heading as="h2" textStyle="control" fontWeight="600" flex="1" minW="0">{props.title}</Heading>
          {props.actions}
        </Flex>
        {props.description && <Text color="fg.muted" textStyle="small">{props.description}</Text>}
      </Card.Header>
      <Card.Body pt="3" gap="0">{props.children}</Card.Body>
    </Card.Root>
  )
}

export const SubHeading = (props: { children: ReactNode }) => (
  <Heading as="h3" textStyle="small" fontWeight="600" mt="4" mb="1" color="fg">{props.children}</Heading>
)
export const Hint = (props: { children: ReactNode; id?: string }) => <Text color="fg.muted" textStyle="small" id={props.id}>{props.children}</Text>

// A row: label (and hint) on the left, the control on the right; the control drops below on a narrow screen.
export function Row(props: { label: ReactNode; hint?: ReactNode; children?: ReactNode; htmlFor?: string; hintId?: string; info?: ReactNode }) {
  return (
    <Flex align="center" gap="3" py="2" wrap="wrap" minH="10" borderTopWidth="1px" borderColor="border" _first={{ borderTopWidth: '0' }}>
      <Box flex="1 1 200px" minW="0">
        <HStack gap="1">
          {props.htmlFor ? <Text asChild textStyle="control"><label htmlFor={props.htmlFor}>{props.label}</label></Text> : <Text textStyle="control">{props.label}</Text>}
          {props.info && <InfoTip>{props.info}</InfoTip>}
        </HStack>
        {props.hint && <Hint id={props.hintId}>{props.hint}</Hint>}
      </Box>
      {props.children && <HStack gap="2" flex={{ base: '1 1 100%', sm: '0 1 auto' }} maxW="100%" wrap={{ base: 'nowrap', sm: 'wrap' }} justify={{ base: 'flex-start', sm: 'flex-end' }}
        css={{ '@media (max-width: 479px)': { '& > [data-scope=select], & > [data-scope=combobox]': { flex: '1' } } }}>{props.children}</HStack>}
    </Flex>
  )
}

// ---------- explanations (system 6.15) ----------

export function Tip(props: { label: string; children: ReactNode; disabled?: boolean }) {
  return (
    <Tooltip.Root openDelay={300} closeDelay={100} disabled={props.disabled} positioning={{ placement: 'top' }}>
      <Tooltip.Trigger asChild>{props.children}</Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content bg="bg.inverted" color="fg.inverted" textStyle="caption" borderRadius="l2" px="2" py="1.5">{props.label}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  )
}

// A circled "i" that opens a longer explanation; reachable by keyboard (it's a button).
export function InfoTip(props: { children: ReactNode; label?: string }) {
  return (
    <HoverCard.Root openDelay={200} closeDelay={150} positioning={{ placement: 'top' }}>
      <HoverCard.Trigger asChild>
        <IconButton aria-label={props.label || 'More about this'} variant="ghost" size="2xs" color="fg.subtle" minW={{ base: '10', md: '8' }} h={{ base: '10', md: '8' }} my={{ base: '-2', md: '-1' }}><Info size={16} aria-hidden /></IconButton>
      </HoverCard.Trigger>
      <Portal>
        <HoverCard.Positioner>
          <HoverCard.Content bg="bg.surface" borderWidth="1px" borderColor="border.floating" borderRadius="l3" boxShadow="lg" p="3" maxW="320px" textStyle="small" color="fg.body">
            {props.children}
          </HoverCard.Content>
        </HoverCard.Positioner>
      </Portal>
    </HoverCard.Root>
  )
}

// ---------- controls ----------

// When the owner of a switch declines a change (a cancelled "are you sure?"), its value stays, but the browser has
// already ticked the hidden checkbox. Put the checkbox back, or the next tap reads as "no change" and is lost.
export function useSwitchInStep(checked: boolean) {
  const input = useRef<HTMLInputElement>(null)
  const want = useRef(checked)
  want.current = checked
  const settle = () => { setTimeout(() => { const el = input.current; if (el && el.checked !== want.current) el.checked = want.current }, 0) }
  return { input, settle }
}

// A setting that applies at once. `extra` (say "Use the default") sits under the label, outside it.
export function SwitchRow(props: { label: ReactNode; hint?: ReactNode; checked: boolean; disabled?: boolean; onChange: (v: boolean) => void; busy?: boolean; extra?: ReactNode }) {
  const hintId = useId()
  const step = useSwitchInStep(props.checked)
  return (
    <Box py="2" borderTopWidth="1px" borderColor="border" _first={{ borderTopWidth: '0' }}>
      <Switch.Root checked={props.checked} disabled={props.disabled || props.busy} onCheckedChange={(e) => { props.onChange(e.checked); step.settle() }} colorPalette="brand"
        display="flex" alignItems="center" justifyContent="space-between" flexDirection="row-reverse" gap="3" aria-describedby={props.hint ? hintId : undefined} minH="10">
        <Switch.HiddenInput ref={step.input} />
        <Switch.Control><Switch.Thumb /></Switch.Control>
        <Switch.Label flex="1" fontWeight="500">
          <Text as="span" display="block" textStyle="control">{props.label}</Text>
          {props.hint && <Text as="span" display="block" color="fg.muted" textStyle="small" fontWeight="400" id={hintId}>{props.hint}</Text>}
        </Switch.Label>
      </Switch.Root>
      {props.extra && <HStack gap="2" mt="1" wrap="wrap">{props.extra}</HStack>}
    </Box>
  )
}

export type Option = { value: string; label: string; icon: LucideIcon; hint?: string }

// The one select (system 6.3): an icon on every option; a search box when there are more than 8 options or they're
// dynamic (searchable). Never a native <select>.
export function Picker(props: { value: string; options: Option[]; onChange: (v: string) => void; label: string; disabled?: boolean; searchable?: boolean; width?: any; id?: string }) {
  if (props.searchable || props.options.length > 8) return <SearchPicker {...props} />
  return <ListPicker {...props} />
}

const width = (w: any) => w || { base: 'full', sm: '56' }
function ListPicker(props: { value: string; options: Option[]; onChange: (v: string) => void; label: string; disabled?: boolean; width?: any; id?: string }) {
  const collection = useMemo(() => createListCollection({ items: props.options, itemToString: (o) => o.label, itemToValue: (o) => o.value }), [props.options])
  const cur = props.options.find((o) => o.value === props.value)
  const Icon = cur?.icon
  return (
    <Select.Root collection={collection} value={[props.value]} onValueChange={(e) => { if (e.value[0] && e.value[0] !== props.value) props.onChange(e.value[0]) }}
      disabled={props.disabled} width={width(props.width)} positioning={{ strategy: 'fixed', sameWidth: false, placement: 'bottom-end' }} lazyMount unmountOnExit
      ids={props.id ? { trigger: props.id } : undefined}>
      <Select.Control>
        <Select.Trigger aria-label={props.label} bg="bg.surface" borderColor="border.emphasized" minH={{ base: '10', md: '8' }} textStyle="body">
          <HStack gap="2" minW="0">
            {Icon && <Box color="fg.subtle" display="flex"><Icon size={16} aria-hidden /></Box>}
            <Text truncate>{cur ? cur.label : 'Choose' + '…'}</Text>
          </HStack>
        </Select.Trigger>
        <Select.IndicatorGroup><Select.Indicator /></Select.IndicatorGroup>
      </Select.Control>
      <Select.Positioner>
        <Select.Content bg="bg.surface" borderWidth="1px" borderColor="border.floating" borderRadius="l3" boxShadow="lg" p="1" maxH="360px" minW="56">
          {props.options.map((o) => (
            <Select.Item item={o} key={o.value} minH={{ base: '11', md: '8' }} borderRadius="l2" textStyle="body" gap="2">
              <Box color="fg.subtle" display="flex"><o.icon size={16} aria-hidden /></Box>
              <Box flex="1"><Text>{o.label}</Text>{o.hint && <Text color="fg.muted" textStyle="small">{o.hint}</Text>}</Box>
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  )
}

function SearchPicker(props: { value: string; options: Option[]; onChange: (v: string) => void; label: string; disabled?: boolean; width?: any; id?: string }) {
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter, set } = useListCollection({ initialItems: props.options, filter: contains, itemToString: (o) => o.label, itemToValue: (o) => o.value })
  useEffect(() => set(props.options), [props.options])
  const cur = props.options.find((o) => o.value === props.value)
  const Icon = cur?.icon
  return (
    <Combobox.Root collection={collection} value={[props.value]} defaultInputValue={cur?.label} disabled={props.disabled} width={width(props.width)} openOnClick
      onInputValueChange={(e) => filter(e.inputValue)} onValueChange={(e) => { if (e.value[0] && e.value[0] !== props.value) props.onChange(e.value[0]) }}
      onOpenChange={(e) => { if (e.open) filter('') }} positioning={{ strategy: 'fixed', sameWidth: true }} lazyMount unmountOnExit
      ids={props.id ? { input: props.id } : undefined}>
      <Combobox.Control>
        {Icon && <Box position="absolute" insetStart="2.5" top="50%" transform="translateY(-50%)" color="fg.subtle" display="flex" zIndex="1" pointerEvents="none"><Icon size={16} aria-hidden /></Box>}
        <Combobox.Input aria-label={props.label} placeholder={'Search' + '…'} bg="bg.surface" borderColor="border.emphasized" ps={Icon ? '8' : '2.5'}
          minH={{ base: '10', md: '8' }} textStyle="body" />
        {/* The whole field opens the list (openOnClick) and the arrow keys do from the keyboard: the arrow is a picture. */}
        <Combobox.IndicatorGroup pointerEvents="none"><Combobox.Trigger aria-hidden tabIndex={-1} /></Combobox.IndicatorGroup>
      </Combobox.Control>
      <Combobox.Positioner>
        <Combobox.Content bg="bg.surface" borderWidth="1px" borderColor="border.floating" borderRadius="l3" boxShadow="lg" p="1" maxH="360px">
          <Combobox.Empty px="2" py="2" color="fg.muted" textStyle="small">No matches</Combobox.Empty>
          {collection.items.map((o) => (
            <Combobox.Item item={o} key={o.value} minH={{ base: '11', md: '8' }} borderRadius="l2" textStyle="body" gap="2">
              <Box color="fg.subtle" display="flex"><o.icon size={16} aria-hidden /></Box>
              <Text flex="1">{o.label}</Text>
              <Combobox.ItemIndicator />
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox.Positioner>
    </Combobox.Root>
  )
}

// A field that saves when you leave it or press Enter (then the screen offers Undo); Escape puts the saved value back.
// Validation on leaving: check() returns the message shown under the field, or '' when the value is fine.
export function SaveField(props: { value: string; onSave: (v: string) => void; label: string; id?: string; disabled?: boolean; placeholder?: string;
  maxLength?: number; type?: 'text' | 'number' | 'time'; min?: number; max?: number; step?: number; width?: any; check?: (v: string) => string }) {
  const [val, setVal] = useState(props.value)
  const [error, setError] = useState('')
  const errId = useId()
  useEffect(() => { setVal(props.value); setError('') }, [props.value])
  const commit = (e: { currentTarget: { value: string } }) => {
    const now = e.currentTarget.value
    if (now === props.value) { setError(''); return }
    const msg = props.check ? props.check(now) : ''
    setError(msg)
    if (!msg) props.onSave(now)
  }
  return (
    <Box width={props.width || (props.type === 'number' ? '28' : props.type === 'time' ? '32' : 'full')}>
      <Input id={props.id} aria-label={props.label} value={val} disabled={props.disabled} placeholder={props.placeholder} maxLength={props.maxLength}
        type={props.type || 'text'} min={props.min} max={props.max} step={props.step} inputMode={props.type === 'number' ? 'decimal' : undefined}
        bg="bg.surface" borderColor={error ? 'border.error' : 'border.emphasized'} h={{ base: '10', md: '8' }} aria-invalid={!!error || undefined}
        aria-describedby={error ? errId : undefined} className={props.type === 'number' ? 'tabular' : undefined}
        onChange={(e) => setVal(e.currentTarget.value)} onBlur={commit}
        onKeyDown={(e) => { if (e.key === 'Enter') (e.currentTarget as HTMLInputElement).blur(); if (e.key === 'Escape') { setVal(props.value); setError('') } }} />
      {error && <HStack gap="1" mt="1" color="fg.error" id={errId}><CircleAlert size={14} aria-hidden /><Text textStyle="small">{error}</Text></HStack>}
    </Box>
  )
}

// A 1-10 slider that saves when let go; the value shows beside it and is read out.
export function Level(props: { value: number; min: number; max: number; onCommit: (v: number) => void; disabled?: boolean; label: string }) {
  const [val, setVal] = useState(props.value)
  useEffect(() => setVal(props.value), [props.value])
  return (
    <HStack gap="3" width={{ base: 'full', sm: '64' }}>
      <Slider.Root flex="1" min={props.min} max={props.max} step={1} value={[val]} disabled={props.disabled} colorPalette="brand"
        onValueChange={(e) => setVal(e.value[0])} onValueChangeEnd={(e) => { if (e.value[0] !== props.value) props.onCommit(e.value[0]) }} aria-label={[props.label]}>
        <Slider.Control>
          <Slider.Track bg="border.emphasized"><Slider.Range /></Slider.Track>
          <Slider.Thumb index={0} boxSize="5" borderColor="brand.solid"><Slider.HiddenInput /></Slider.Thumb>
        </Slider.Control>
      </Slider.Root>
      <Text textStyle="control" minW="6" textAlign="right" className="tabular" aria-hidden>{val}</Text>
    </HStack>
  )
}

// ---------- status ----------

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'
const TONE: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: 'bg.raised', fg: 'fg.muted' }, success: { bg: 'bg.success', fg: 'fg.success' }, warning: { bg: 'bg.warning', fg: 'fg.warning' },
  danger: { bg: 'bg.error', fg: 'fg.error' }, info: { bg: 'bg.info', fg: 'fg.info' },
}
export type Statuses = Record<string, [Tone, string]>
// A chip in one of the tones. An app keeps its statuses in one place, so a status has the same tone and words on
// every screen: createStatusChip(map) gives a StatusChip that looks a status up there (unknown ones: neutral, as is).
export function Chip(props: { tone?: Tone; children: ReactNode }) {
  const t = TONE[props.tone || 'neutral']
  return (
    <Box as="span" display="inline-flex" alignItems="center" h="5" px="2" borderRadius="l1" bg={t.bg} color={t.fg} textStyle="caption" whiteSpace="nowrap" flexShrink="0">
      {props.children}
    </Box>
  )
}
export function createStatusChip(statuses: Statuses) {
  return function StatusChip(props: { status: string; label?: string }) {
    const [tone, text] = statuses[props.status] || ['neutral', props.status]
    return <Chip tone={tone}>{props.label || text}</Chip>
  }
}
// Pill count; never 0. "attention" only for a queue someone works through.
export function CountBadge(props: { n: number; attention?: boolean; label?: string }) {
  if (!props.n) return null
  return (
    <Box as="span" display="inline-flex" alignItems="center" justifyContent="center" minW="5" h="5" px="1.5" borderRadius="full" fontFamily="mono" textStyle="caption"
      className="tabular" bg={props.attention ? 'brand.solid' : 'bg.subtle'} color={props.attention ? 'brand.contrast' : 'fg.muted'} aria-label={props.label}>
      {props.n.toLocaleString('en-US')}
    </Box>
  )
}

// ---------- states (system 6.18) ----------

export function EmptyState(props: { icon: LucideIcon; title: string; children?: ReactNode; action?: ReactNode }) {
  const Icon = props.icon
  return (
    <Stack align="center" textAlign="center" gap="2" py="8" px="4" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="l3">
      <Flex boxSize="14" borderRadius="full" bg="bg.subtle" color="fg.subtle" align="center" justify="center"><Icon size={32} aria-hidden /></Flex>
      <Heading as="h3" textStyle="section">{props.title}</Heading>
      {props.children && <Text color="fg.muted" maxW="46ch">{props.children}</Text>}
      {props.action && <Box mt="2">{props.action}</Box>}
    </Stack>
  )
}
export function ErrorState(props: { thing: string; onRetry: () => void; reason?: string; busy?: boolean }) {
  return (
    <Stack align="center" textAlign="center" gap="2" py="8" px="4" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="l3" role="alert">
      <Flex boxSize="14" borderRadius="full" bg="bg.error" color="fg.error" align="center" justify="center"><CircleAlert size={32} aria-hidden /></Flex>
      <Heading as="h3" textStyle="section">{props.thing} didn{'’'}t load</Heading>
      {props.reason && <Text color="fg.muted" maxW="46ch">{props.reason}</Text>}
      <Button mt="2" onClick={props.onRetry} loading={props.busy}><RefreshCw aria-hidden />Try again</Button>
    </Stack>
  )
}
export function RowsSkeleton(props: { rows?: number; label: string }) {
  return (
    <Stack gap="3" aria-busy="true" aria-label={props.label}>
      {Array.from({ length: props.rows || 3 }, (_, i) => <Skeleton key={i} h="14" borderRadius="l3" css={{ '--start-color': 'colors.bg.subtle', '--end-color': 'colors.bg.emphasized' }} />)}
    </Stack>
  )
}
