/*
 * Chakra UI v3 on the design system's tokens (design-system/DESIGN_SYSTEM.md 4.9). Every value here is a var() of a
 * token from design-system/tokens.css or the active brand pack; there are no colour, radius, shadow or font literals.
 * Light and dark come from the tokens themselves (light-dark() keyed on <html data-theme>), so the semantic tokens
 * below need no _light/_dark pair.
 *
 * Chakra name -> design token (system 4.9 mapping, plus the ones Chakra's recipes also read):
 *   bg.canvas --bg        bg / bg.surface / bg.panel --surface     bg.subtle / bg.muted --sunk     bg.emphasized --hover
 *   fg --ink   fg.muted --muted   fg.subtle --faint   fg.body --ink-2   fg.disabled --disabled
 *   border --line   border.emphasized --ctl   border.floating --line-2
 *   brand.solid --accent   brand.fg --accent-text   brand.subtle --accent-soft   brand.contrast --on-accent
 *   danger / success / warning / info: the status tokens (--danger, --good, --warn, --info and their -bg)
 * Buttons are neutral (outline) unless given colorPalette="brand" (primary) or "danger" (Delete).
 */
import { createSystem, defaultConfig, defineConfig, defineRecipe, defineSlotRecipe } from '@chakra-ui/react'

const v = (name: string) => ({ value: `var(--${name})` })
// A Chakra colour palette (the keys its recipes read) from design tokens.
const palette = (p: { solid: string; contrast: string; fg: string; subtle: string; muted?: string; emphasized?: string; border?: string; focus?: string }) => ({
  solid: v(p.solid), contrast: v(p.contrast), fg: v(p.fg), subtle: v(p.subtle), muted: v(p.muted || p.subtle),
  emphasized: v(p.emphasized || p.muted || p.subtle), border: v(p.border || p.fg), focusRing: v(p.focus || 'ring'),
})
const tones = {
  danger: palette({ solid: 'danger', contrast: 'on-danger', fg: 'danger', subtle: 'danger-bg' }),
  success: palette({ solid: 'good', contrast: 'surface', fg: 'good', subtle: 'good-bg' }),
  warning: palette({ solid: 'warn', contrast: 'surface', fg: 'warn', subtle: 'warn-bg' }),
  info: palette({ solid: 'info', contrast: 'surface', fg: 'info', subtle: 'info-bg' }),
}

// Buttons (system 6.1): primary = brand solid; secondary = surface + --ctl hairline; ghost; danger = outline in
// --danger, solid only to confirm a delete. 40px on a phone, 32px from md up; 24px extra-small (2xs) for rows.
const button = defineRecipe({
  base: { fontWeight: '500', borderRadius: 'l2', transitionDuration: 'fast', transitionTimingFunction: 'ease' },
  variants: {
    size: {
      '2xs': { h: '6', minW: '6', px: '2', textStyle: 'caption', borderRadius: 'l1' },
      xs: { h: { base: '10', md: '8' }, minW: { base: '10', md: '8' }, px: '3', textStyle: 'control' },
      sm: { h: { base: '10', md: '8' }, minW: { base: '10', md: '8' }, px: '3', textStyle: 'control' },
      md: { h: { base: '10', md: '8' }, minW: { base: '10', md: '8' }, px: '3', textStyle: 'control', _icon: { width: '4', height: '4' } },
    },
    variant: {
      solid: { bg: 'colorPalette.solid', color: 'colorPalette.contrast', _hover: { bg: 'colorPalette.hover' }, _active: { bg: 'colorPalette.active' } },
      outline: {
        bg: 'bg.surface', borderColor: 'border.emphasized', color: 'fg', '--outline-color': 'colors.border.emphasized',
        _hover: { bg: 'bg.emphasized', borderColor: 'fg.subtle' },
      },
      ghost: { color: 'fg', _hover: { bg: 'bg.emphasized' } },
    },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
})

const config = defineConfig({
  globalCss: {
    // html keeps the browser's 16px, so rem-based sizes (control heights, spacing) come out as specified; the body
    // text is 14/20 (a length: a bare '5' is no line-height token and would mean five times the font size). Chakra's preflight already sets antialiased font smoothing on html.
    html: { bg: 'bg.canvas' },
    body: { bg: 'bg.canvas', color: 'fg', fontFamily: 'body', fontSize: 'sm', lineHeight: '20px' },
    'h1, h2, h3': { textWrap: 'balance' },
    'svg.lucide': { strokeWidth: '1.5' },
    // Numbers line up wherever they're tabular.
    '.tabular': { fontVariantNumeric: 'tabular-nums' },
    '*, *::before, *::after': {
      '@media (prefers-reduced-motion: reduce)': { animationDuration: '0.01ms !important', animationIterationCount: '1 !important', transitionDuration: '0.01ms !important', scrollBehavior: 'auto !important' },
    },
  },
  theme: {
    breakpoints: { sm: '480px', md: '768px', lg: '980px', xl: '1280px', '2xl': '1440px' },
    tokens: {
      fonts: { body: v('sans'), heading: v('sans'), mono: v('mono') },
      // Nothing under 12px (system 4.3): the two smallest Chakra sizes are clamped to 12.
      fontSizes: {
        '2xs': { value: '12px' }, xs: { value: '12px' }, sm: { value: '14px' }, md: { value: '16px' }, lg: { value: '16px' },
        xl: { value: '20px' }, '2xl': { value: '28px' }, '3xl': { value: '28px' }, '4xl': { value: '28px' },
      },
      fontWeights: { normal: { value: '400' }, medium: { value: '500' }, semibold: { value: '600' }, bold: { value: '600' }, extrabold: { value: '600' }, black: { value: '600' } },
      radii: {
        '2xs': v('r-sm'), xs: v('r-sm'), sm: v('r-sm'), md: v('r-md'), lg: v('r-lg'), xl: v('r-xl'), '2xl': v('r-xl'), '3xl': v('r-xl'),
        '4xl': v('r-xl'), full: v('r-pill'),
      },
      durations: { fastest: v('dur-fast'), faster: v('dur-fast'), fast: v('dur-fast'), moderate: v('dur-base'), slow: v('dur-slow'), slower: v('dur-slow'), slowest: v('dur-slow') },
      easings: { ease: v('ease'), 'ease-in': v('ease'), 'ease-out': v('ease'), 'ease-in-out': v('ease'), default: v('ease') },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: v('surface'), canvas: v('bg'), surface: v('surface'), panel: v('surface'), subtle: v('sunk'), muted: v('sunk'),
          emphasized: v('hover'), raised: v('raised'), inverted: v('ink-fill'), scrim: v('scrim'),
          error: v('danger-bg'), warning: v('warn-bg'), success: v('good-bg'), info: v('info-bg'),
        },
        fg: {
          DEFAULT: v('ink'), body: v('ink-2'), muted: v('muted'), subtle: v('faint'), disabled: v('disabled'), inverted: v('on-ink'),
          error: v('danger'), warning: v('warn'), success: v('good'), info: v('info'),
        },
        border: {
          DEFAULT: v('line'), muted: v('line'), subtle: v('line'), emphasized: v('ctl'), floating: v('line-2'), inverted: v('strong'),
          error: v('danger'), warning: v('warn'), success: v('good'), info: v('info'),
        },
        brand: { ...palette({ solid: 'accent', contrast: 'on-accent', fg: 'accent-text', subtle: 'accent-soft', muted: 'tint', emphasized: 'tint-2', border: 'accent' }), hover: v('accent-hover'), active: v('accent-active') },
        // Neutral: Chakra's default palette for controls (checked switches and sliders are told colorPalette="brand").
        gray: { ...palette({ solid: 'ink-fill', contrast: 'on-ink', fg: 'ink', subtle: 'raised', muted: 'hover', emphasized: 'ctl', border: 'ctl' }), hover: v('ink-2'), active: v('ink') },
        danger: { ...tones.danger, hover: v('danger'), active: v('danger') },
        success: tones.success, warning: tones.warning, info: tones.info,
        // Chakra's own status palettes (field errors, toasts, alerts) point at the same tokens.
        red: tones.danger, green: tones.success, orange: tones.warning, yellow: tones.warning, blue: tones.info,
      },
      radii: { l1: v('r-sm'), l2: v('r-md'), l3: v('r-lg') },
      // Shadows: floating layers only (system 4.6). Cards have none.
      shadows: { xs: v('s1'), sm: v('s2'), md: v('s3'), lg: v('s3'), xl: v('s3'), '2xl': v('s3'), inner: { value: 'none' }, inset: { value: 'none' } },
    },
    textStyles: {
      caption: { value: { fontSize: '12px', lineHeight: '16px', fontWeight: '500' } },
      small: { value: { fontSize: '13px', lineHeight: '18px' } },
      body: { value: { fontSize: '14px', lineHeight: '20px' } },
      control: { value: { fontSize: '14px', lineHeight: '20px', fontWeight: '500' } },
      section: { value: { fontSize: '16px', lineHeight: '24px', fontWeight: '600', letterSpacing: '-0.01em' } },
      title: { value: { fontSize: '20px', lineHeight: '28px', fontWeight: '600', letterSpacing: '-0.01em' } },
      mono: { value: { fontFamily: 'mono', fontSize: '13px', lineHeight: '18px' } },
    },
    recipes: { button },
    slotRecipes: {
      // Toasts (system 6.16): the surface with a hairline; success and error mark their left edge.
      toast: defineSlotRecipe({
        slots: ['root', 'title', 'description', 'indicator', 'closeTrigger', 'actionTrigger'],
        base: {
          root: {
            bg: 'bg.surface', color: 'fg', borderWidth: '1px', borderColor: 'border.floating', borderRadius: 'l3', boxShadow: 'lg',
            textStyle: 'control', maxW: '420px',
            '&[data-type=warning]': { bg: 'bg.surface', color: 'fg', borderInlineStartWidth: '3px', borderInlineStartColor: 'fg.warning' },
            '&[data-type=success]': { bg: 'bg.surface', color: 'fg', borderInlineStartWidth: '3px', borderInlineStartColor: 'fg.success' },
            '&[data-type=error]': { bg: 'bg.surface', color: 'fg', borderInlineStartWidth: '3px', borderInlineStartColor: 'fg.error' },
          },
          actionTrigger: { color: 'brand.fg', borderColor: 'border.emphasized', fontWeight: '500' },
        },
      }),
      // Cards (6.10): hairline, radius 10, padding 20 (16 on a phone), no shadow.
      card: defineSlotRecipe({
        slots: ['root', 'header', 'body', 'footer', 'title', 'description'],
        base: { root: { bg: 'bg.surface', borderColor: 'border', borderRadius: 'l3', boxShadow: 'none' } },
        variants: {
          size: {
            md: { root: { '--card-padding': { base: 'spacing.4', md: 'spacing.5' } } },
          },
        },
      }),
      // Dialogs (6.12): up to 480px, hairline --line-2, radius 10, --s3; a bottom sheet on a phone.
      dialog: defineSlotRecipe({
        slots: ['backdrop', 'positioner', 'content', 'header', 'body', 'footer', 'title', 'description', 'closeTrigger', 'trigger'],
        base: {
          backdrop: { bg: 'bg.scrim' },
          content: { bg: 'bg.surface', borderWidth: '1px', borderColor: 'border.floating', borderRadius: 'l3', boxShadow: 'lg' },
          title: { textStyle: 'section' },
        },
      }),
      // Underline tabs (6.7): active --ink 600 with a 2px --accent underline; inactive --muted 500.
      tabs: defineSlotRecipe({
        slots: ['root', 'list', 'trigger', 'content', 'contentGroup', 'indicator'],
        base: {
          trigger: { color: 'fg.muted', fontWeight: '500', _selected: { color: 'fg', fontWeight: '600' } },
        },
        variants: {
          variant: {
            line: { trigger: { _selected: { color: 'fg', '--indicator-color': 'colors.brand.solid' } } },
          },
        },
      }),
    },
  },
})

export const system = createSystem(defaultConfig, config)
