# Internal apps: design system

Version 1.0 (brand-neutral edition), 2026-12-13.

This is the design foundation for internal web apps. It covers visual design, user experience, interaction and copy. It does not cover architecture, hosting or security controls.

It is brand-neutral on purpose. It contains no company name, no logo and no brand colour. Those come from a **brand pack**: a small folder that plugs in beside the system (section 3). Swapping or updating a brand never changes this document, the tokens or any app code.

Give this whole folder to any coding agent before it writes or changes UI. An app is "design compliant" when it passes the checklist in section 14.

| File | What it is |
|---|---|
| `DESIGN_SYSTEM.md` | this document: the rules |
| `tokens.css` | the system's tokens (source of truth for values) |
| `brand/active.css` | one line that picks the brand pack in use |
| `brand/packs/neutral/` | the placeholder brand pack (colour, logo, name) |
| `tools/check_brand.py` | checks any brand pack against the contrast rules |

---
## 0. How to read this document

**Rule words.** MUST and NEVER are requirements. SHOULD is the default: deviate only with a reason written in the app's own `DESIGN.md`. MAY is optional.

**Precedence**, highest first:

1. What the product owner says in the current session.
2. The app's own `DESIGN.md` (its glossary, its domain colours, its component names).
3. This document.
4. The framework's defaults (Chakra, shadcn, MUI and so on).

**Every app MUST have its own `DESIGN.md`** next to its frontend code. It holds only what this file cannot know: the app's glossary, its domain status mappings, its shared component names, and any approved deviation. If a screen needs a rule that neither file has, add the rule to the app's `DESIGN.md` first, then build.

**When this file is silent**, copy the closest existing pattern in the same app. If the app has none, pick the simplest option that satisfies section 2 and record it in the app's `DESIGN.md`. Do not invent a new pattern when one exists.

**Never hardcode a value that has a token.** No hex colours, pixel radii, shadows or font names in page or component code. They live in `tokens.css` and the brand pack (sections 3 and 4).

---

## 1. How the pieces fit

```
tokens.css            the system: neutrals, status colours, type, radii, motion,
   |                  and an accent family DERIVED from one brand colour
   v
brand/active.css      one line: which brand pack is in use
   |
   v
brand/packs/<name>/   brand.css   --brand-accent, logo rules, optional overrides
                      brand.json  name, stage (demo or official), alt text, file names
                      logo.svg, mark.svg, favicon.svg
                      BRAND.md    rules that belong to that brand only
```

- **The system never names a brand.** Components read system tokens (`--accent`, `--ink`, `--line`). Only `tokens.css` reads the `--brand-*` inputs.
- **A brand pack never restyles components.** It sets inputs and, if it must, overrides token values. Its only selectors are `:root` and the two logo slots (`.brand-logo`, `.brand-mark`).
- **Brand packs for real brands live outside this folder** until their use is approved. Adding one is a copy and a one-line change (section 3.3).

---

## 2. Principles

1. **A normal, usable tool.** Internal apps are dense, calm and near-monochrome. They look like the product's quieter sibling, not like a landing page. No hero art, no decoration, no "AI feature" styling.
2. **The task comes first.** Every screen answers one question or supports one job. Name that job before laying anything out. If you cannot say it in one sentence, the screen is two screens.
3. **Simple by default, depth on request.** Show what most people need most of the time. Everything else is one click away (a drawer, a hover card, an "Advanced" section), never a wall of controls.
4. **The accent means "act here".** The brand accent is the only saturated brand colour. It marks the primary action, links, focus, the selected item and single highlights. It is never a background for a section.
5. **Borders, not shadows.** Hairlines separate things. Shadows are only for layers that float (menus, dialogs, toasts).
6. **One word, one icon, one colour per concept**, everywhere in the app.
7. **Nothing is lost.** A refresh, a pasted link or the Back button returns the same view. Destructive actions ask first. Everything else can be undone.
8. **The system does the work.** Pre-fill, suggest, remember and default. A person should confirm more often than they type.
9. **Always say what is happening.** Loading, saving, running, failed and empty each have a designed state. A blank area is a bug.
10. **Works for everyone, everywhere.** Light and dark, 390px to 1440px, keyboard only, reduced motion, WCAG AA.

---

## 3. Brand: the plug-in layer

### 3.1 What a brand pack contains

| File | Required | Holds |
|---|---|---|
| `brand.css` | yes | `--brand-accent` (the one brand colour), the logo size, the two logo rules (`.brand-logo`, `.brand-mark`) that point at the files, and optional overrides |
| `logo.svg` | yes | the full logo as a **single-colour SVG** |
| `mark.svg` | yes | the symbol alone, single colour, square |
| `favicon.svg` | no | favicon; falls back to the mark |
| `brand.json` | yes | `name`, `stage` (`demo` or `official`, section 3.5), `logoAlt`, file names. Apps read the brand name from here, never from a string in code |
| `BRAND.md` | yes | rules that belong to this brand only |

### 3.2 How the system uses it

- **Colour.** `tokens.css` derives the whole accent family from `--brand-accent`: the button fill, link colour, hover, pressed, soft background, tint, focus ring, info status, the seven-step chart ramp and the first chart series, each for light and dark. A pack overrides one of them (`--brand-accent-text`, `--brand-accent-soft` and so on) only when the derived value is not what the brand wants.
- **Logo.** The pack points the two logo slots at its files. The logo is drawn with a CSS mask in the text colour: `<span class="brand-logo" role="img" aria-label="<name>"></span>`. One file therefore works in light and dark, and there is no white variant to maintain. The collapsed sidebar and the favicon use `.brand-mark`.
- **Name.** The app reads `brand.json` for the alt text, the browser tab title and any place the company name appears.
- **Fonts.** The system defaults to Geist and Geist Mono. A pack may set `--brand-font-sans` / `--brand-font-mono`.
- **Anything else.** A pack may override any system token (for example warmer greys or a tinted dark canvas). Keep such overrides few and run the checker.

### 3.3 Switching or updating a brand

| Task | Steps |
|---|---|
| Use another brand | Copy its pack folder into `brand/packs/`. Change the one line in `brand/active.css`. Run `python3 tools/check_brand.py brand/packs/<name>/brand.css` |
| The brand colour changes | Edit `--brand-accent` in that pack's `brand.css`. Remove or retune any optional accent overrides. Run the checker |
| The logo changes | Replace `logo.svg`, `mark.svg` and `favicon.svg` in the pack, keeping the file names. Adjust `--brand-logo-width` / `--brand-logo-height` if the proportions changed |
| The name changes | Edit `brand.json` |
| Go back to neutral | Point `brand/active.css` at `./packs/neutral/brand.css` (the product is then treated as dev / demo again, section 3.5) |

None of these touch this document, `tokens.css`, components or pages. If one of them seems to need such a change, something has hardcoded a brand value: fix that instead.

**The checker** (`tools/check_brand.py`) resolves the pack against `tokens.css` in both themes and prints the contrast of every text and background pair the system relies on. It exits non-zero if a pair fails. A pack that fails is not used until it is adjusted, usually by setting `--brand-accent-fill` or `--brand-accent-text` for the theme that failed.

### 3.4 Rules for every brand

- **NEVER hardcode a brand value** in a component or page: no brand hex, no logo path, no company name as a string literal.
- **Logo.** Use the pack's file. Never redraw it, recolour it with the accent, stretch it or add effects. In the sidebar it sits at the size the pack sets, with the app name under or beside it.
- **App name.** A plain name in sentence case next to the logo. No taglines in the chrome.
- **The parent company's product sub-brands stay out of internal apps** (for example an "AI" sub-brand with its own gradient or emblem), unless the brand pack's `BRAND.md` says otherwise.
- **AI features look like ordinary features.** At most one small icon marks them: a wand for "generate", sparkles for "AI-produced" (section 7.16). No glow, no gradient, no special colour.
- **No emoji** anywhere in UI, copy, toasts, empty states or docs shown in the app.
- **No hype words** ("revolutionary", "supercharged", "magic" as copy). No exclamation marks.
- **Imagery.** None by default. No stock photos, illustrations, textures, grain, patterns or hue-to-hue gradients. Third-party logos use the vendor's real mark, never a redraw.
- Anything a specific brand requires beyond this goes in that pack's `BRAND.md`, and the app follows it while that pack is active.

### 3.5 The brand pack tells you the stage

The pack in use is also the signal for how finished the product is. Read it from `brand/active.css` (or `stage` in the pack's `brand.json`) before starting work. Nobody has to say it.

| Active pack | Stage | How to work |
|---|---|---|
| The neutral pack | **Dev / demo.** The product is still being built | Be willing to change things. Restructure screens, rename, replace components and rework flows when that makes the product better, without asking first for each one. Say what changed afterwards. Favour getting to the right design over preserving what is there |
| An official brand pack | **Official.** Real people rely on it under a real brand | Be careful. Keep changes small and scoped to the request. Don't restructure, rename or restyle beyond what was asked. Flag anything that changes what people see or how a flow works before doing it. Verify in full (section 13) |

- Moving from the neutral pack to an official one is the moment a product stops being a demo. Do the full compliance checklist (section 14) at that switch.
- The design rules in this document apply fully in both stages. Only the appetite for change differs.
- The usual safety limits apply in both stages: nothing destructive, irreversible or outward-facing without confirmation.
- An app's own `DESIGN.md` may state its stage explicitly. If it does, that wins over the inference.

---

## 4. Tokens

### 4.1 The token file

`tokens.css` is the source of truth. Components read these tokens. Pages never contain raw values. Light and dark values are paired with `light-dark()`, and the theme follows the OS unless `<html data-theme="light|dark">` is set.

Load order: `tokens.css`, then `brand/active.css`. If a framework needs its own token names (section 4.9), map them to these and keep the names in a comment.

The block below is a copy of `tokens.css` for reference. If the two ever differ, the file wins.

```css
/* ============================================================
   Internal apps design system: tokens
   Brand-neutral. Load order:
     1. tokens.css          (this file: the system)
     2. brand/active.css    (one line that imports the brand pack in use)

   The brand pack supplies --brand-* inputs (accent colour, logo).
   Every accent colour in the system is derived from --brand-accent,
   so changing the brand colour is a one-line change in the pack.

   Light and dark come from light-dark(). The theme follows the OS
   unless <html data-theme="light|dark"> is set.
   ============================================================ */

:root{ color-scheme:light dark; }
:root[data-theme="light"]{ color-scheme:light; }
:root[data-theme="dark"]{ color-scheme:dark; }

:root{
  /* ---- Brand inputs (set by the brand pack; fallbacks keep the UI usable without one) ---- */
  --_brand: var(--brand-accent, #3451D1);
  --_on-brand: var(--brand-on-accent, #FFFFFF);

  /* ---- Surfaces ---- */
  --bg:      light-dark(#F7F7F8, #0A0A0B);   /* page canvas */
  --surface: light-dark(#FFFFFF, #121214);   /* cards, sidebar, top bar, dialogs, inputs */
  --sunk:    light-dark(#F1F1F3, #1A1A1D);   /* inset areas, stat tiles, code, skeleton base */
  --hover:   light-dark(#F1F1F3, #222226);   /* row and menu hover */
  --raised:  light-dark(#F1F1F3, #1A1A1D);   /* neutral chips, pressed */

  /* ---- Text ---- */
  --ink:      light-dark(#0B0B0C, #FFFFFF);  /* primary text, headings */
  --ink-2:    light-dark(#3A3A40, #D3D3D8);  /* body, nav labels */
  --muted:    light-dark(#5A5A62, #A5A5AD);  /* secondary text */
  --faint:    light-dark(#6B6B74, #8C8C95);  /* meta text, placeholders, icons */
  --disabled: light-dark(#93939B, #6C6C74);  /* disabled text only */

  /* ---- Lines ---- */
  --line:   light-dark(#E6E6E9, rgba(255,255,255,.10));  /* default hairline */
  --line-2: light-dark(#DADADF, rgba(255,255,255,.18));  /* popovers, dialogs, toasts */
  --ctl:    light-dark(#C4C4CC, rgba(255,255,255,.30));  /* inputs, outline buttons, chips */
  --strong: light-dark(#000000, #FFFFFF);

  /* ---- Inverse ---- */
  --ink-fill: light-dark(#000000, #FFFFFF);  /* tooltips */
  --on-ink:   light-dark(#FFFFFF, #0A0A0B);

  /* ---- Accent: derived from the brand colour. A pack may override any of these. ---- */
  --accent:        var(--brand-accent-fill,   light-dark(var(--_brand), color-mix(in srgb, var(--_brand) 86%, white)));
  --on-accent:     var(--_on-brand);
  --accent-text:   var(--brand-accent-text,   light-dark(var(--_brand), color-mix(in srgb, var(--_brand) 45%, white)));
  --accent-hover:  var(--brand-accent-hover,  light-dark(color-mix(in srgb, var(--_brand) 80%, black), color-mix(in srgb, var(--_brand) 80%, white)));
  --accent-active: var(--brand-accent-active, light-dark(color-mix(in srgb, var(--_brand) 55%, black), color-mix(in srgb, var(--_brand) 60%, white)));
  --accent-soft:   var(--brand-accent-soft,   light-dark(color-mix(in srgb, var(--_brand) 8%, white), color-mix(in srgb, var(--_brand) 22%, #121214)));
  --tint:    color-mix(in srgb, var(--_brand) 8%, transparent);
  --tint-2:  color-mix(in srgb, var(--_brand) 14%, transparent);
  --ring:    light-dark(color-mix(in srgb, var(--_brand) 35%, transparent), color-mix(in srgb, var(--_brand) 60%, transparent));
  --scrim:   light-dark(rgba(10,10,11,.40), rgba(0,0,0,.62));

  /* ---- Brand ramp (charts, heat cells, ordinal scales) ---- */
  --b1: var(--_brand);
  --b2: light-dark(color-mix(in srgb, var(--_brand) 82%, white), color-mix(in srgb, var(--_brand) 82%, #121214));
  --b3: light-dark(color-mix(in srgb, var(--_brand) 64%, white), color-mix(in srgb, var(--_brand) 66%, #121214));
  --b4: light-dark(color-mix(in srgb, var(--_brand) 42%, white), color-mix(in srgb, var(--_brand) 52%, #121214));
  --b5: light-dark(color-mix(in srgb, var(--_brand) 30%, white), color-mix(in srgb, var(--_brand) 40%, #121214));
  --b6: light-dark(color-mix(in srgb, var(--_brand) 15%, white), color-mix(in srgb, var(--_brand) 30%, #121214));
  --b7: light-dark(color-mix(in srgb, var(--_brand) 8%, white),  color-mix(in srgb, var(--_brand) 20%, #121214));

  /* ---- Status: text colour + soft background ---- */
  --good:      light-dark(#17713D, #4CC585);
  --good-bg:   light-dark(#E5F5EC, rgba(76,197,133,.14));
  --warn:      light-dark(#8A5410, #E0A24A);
  --warn-bg:   light-dark(#FBF1DF, rgba(224,162,74,.14));
  --danger:    light-dark(#C7281F, #FF7A70);
  --danger-bg: light-dark(#FBE8E6, rgba(255,122,112,.14));
  --on-danger: #FFFFFF;
  --info:      var(--brand-info, light-dark(color-mix(in srgb, var(--_brand) 80%, black), color-mix(in srgb, var(--_brand) 45%, white)));
  --info-bg:   var(--accent-soft);

  /* ---- Severity marks (dots, icons, bars; never text) ---- */
  --sev-critical:#E5484D; --sev-high:#F08C3A; --sev-medium:#F2C94C; --sev-low:#4BB8D0;

  /* ---- Categorical chart series, in this order ---- */
  --c1: light-dark(var(--_brand), color-mix(in srgb, var(--_brand) 75%, white));
  --c2: light-dark(#1F8F4E, #3FB578);
  --c3: light-dark(#2B2B2D, #E6E7E9);
  --c4: var(--b4);
  --c5: light-dark(#B8731A, #E0A24A);
  --c6: light-dark(#93939B, #8C8C95);

  /* ---- Shadows: floating layers only ---- */
  --s1: 0 1px 2px light-dark(rgba(8,10,16,.05), rgba(0,0,0,.40));
  --s2: 0 2px 6px light-dark(rgba(8,10,16,.08), rgba(0,0,0,.45));
  --s3: 0 8px 24px light-dark(rgba(8,10,16,.10), rgba(0,0,0,.55)), 0 2px 6px light-dark(rgba(8,10,16,.05), rgba(0,0,0,.40));

  /* ---- Type ---- */
  --sans: var(--brand-font-sans, "Geist"), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --mono: var(--brand-font-mono, "Geist Mono"), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* ---- Radii ---- */
  --r-sm:4px; --r-md:6px; --r-lg:10px; --r-xl:16px; --r-pill:999px;

  /* ---- Motion ---- */
  --ease: cubic-bezier(.2,.8,.2,1);
  --dur-fast:120ms; --dur-base:200ms; --dur-slow:320ms;
}

/* ---- Logo slot -------------------------------------------------
   The logo is a single-colour SVG used as a mask, so one file works
   in light and dark and takes the text colour. The brand pack sets
   mask-image on these two classes (a url() must sit in the pack's own
   file so that it resolves next to the pack) and the size variables.
   Markup:  <span class="brand-logo" role="img" aria-label="..."></span>
   ---------------------------------------------------------------- */
.brand-logo,.brand-mark{
  display:block;
  background: var(--ink);
  -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat;
  -webkit-mask-size:contain; mask-size:contain;
}
.brand-logo{
  width: var(--brand-logo-width, 96px);
  height: var(--brand-logo-height, 24px);
  -webkit-mask-position:left center; mask-position:left center;
}
.brand-mark{
  width: var(--brand-mark-size, 24px);
  height: var(--brand-mark-size, 24px);
  -webkit-mask-position:center; mask-position:center;
}
```

With the neutral pack, every text and status pair passes 4.5:1 in both themes (`tools/check_brand.py`, run 2026-12-13).

### 4.2 Colour rules

- **About 90% of any screen is neutral**: `--bg`, `--surface`, `--ink` and the greys.
- **Accent budget.** The accent appears on: the one primary button, links, the focus ring, the selected nav item, row or tab, checked controls, progress, and a single highlighted data point. If a screen at rest shows more than about five accent-coloured things, remove some.
- **The accent is never** a section or card background, a heading colour, a decorative border or an icon colour for unselected items.
- **Status colours carry meaning only.** Green, amber and red never decorate. The mapping is fixed:

| Tone | Means | Examples |
|---|---|---|
| success (`--good`) | done and correct | approved, created, synced, learned |
| warning (`--warn`) | needs attention soon, or held | pending, expiring, on hold, near a limit, needs review |
| danger (`--danger`) | failed, blocked, or destructive | failed, expired, at a limit, Delete |
| info (`--info`) | in progress | running, drafting, learning, queued with progress |
| neutral (`--raised` + `--muted`) | inactive or historical | draft, archived, retired, cancelled |

- **Colour is never the only signal.** Pair it with a word, and where space allows an icon.
- **Text on a status background** uses the matching status text colour. Light text goes only on `--accent` (`--on-accent`), `--danger` (solid delete button) and `--ink-fill`.
- **Severity** (critical, high, medium, low) uses the `--sev-*` marks for the dot, icon or bar, with the label in `--ink`. These colours fail contrast as text on white, so never set text in them.
- **Domain colour sets** (account health, deal stages, people tags, answer disposition) are defined in the app's theme file as named tokens, each with a text and a background value, checked at 4.5:1 in both themes. Prefer one-hue ordinal ramps (the brand ramp, `--b1` to `--b7`) over rainbow sets. Keep them soft: saturated chart colours read as aggressive.
- **No gradients between hues.** The only gradients allowed are a one-colour fade to transparent (chart areas) and the skeleton shimmer.

### 4.3 Typography

- **Family.** Geist for everything (unless the brand pack sets another), loaded at weights 400, 500, 600. Geist Mono for numbers that need alignment, code, IDs, keys and keyboard hints. No serif, no display face, no second sans.
- **Base.** 14px / 20px, `-webkit-font-smoothing: antialiased`.
- **Weights.** 400 body, 500 controls and labels, 600 headings and emphasis. Never 700 or above. Never italic for emphasis.

| Role | Size / line | Weight | Tracking | Use |
|---|---|---|---|---|
| Page title (H1) | 20 / 28 | 600 | -0.01em | one per page, in the page header |
| Greeting or hero number | 28 / 36 | 600 | -0.02em | dashboards only, at most one per page |
| Section title | 16 / 24 | 600 | -0.01em | card titles, dialog titles, empty-state titles |
| Body | 14 / 20 | 400 | 0 | default |
| Control | 14 / 20 | 500 | 0 | buttons, inputs, tabs, nav items |
| Small | 13 / 18 | 400 or 500 | 0 | table cells, descriptions, popovers |
| Caption | 12 / 16 | 500 | 0 | meta, column headers, chips, counts, tooltips |
| Metric | 28 / 1.1 | 500 or 600 | -0.02em | KPI values, tabular numbers |
| Mono | 13 / 18 | 400 or 500 | 0 | code, IDs, `kbd` |

- **Minimum size is 12px.** Nothing smaller, ever.
- **Numbers** in tables, KPIs, counts and badges use `font-variant-numeric: tabular-nums` and are right-aligned in columns.
- **Headings** use `text-wrap: balance`. Body copy is capped at about 70 characters per line (46ch in empty states).
- **Uppercase tracked labels** are allowed in one place only: sidebar group labels (12px, 600, +0.12em, `--faint`). Everywhere else is sentence case.
- **Links** are `--accent-text`, no underline at rest, underline with 3px offset on hover.

### 4.4 Spacing

4px grid. Allowed steps: 2 (only inside chips), 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.

| Where | Value |
|---|---|
| Icon to label | 6 to 8 |
| Between related controls | 8 |
| Between fields in a form | 12 to 16 |
| Card padding | 20 (16 on mobile, 14 in compact density) |
| Between cards and sections | 16 |
| Page padding | 20 top, 24 sides, 56 bottom (16 sides under 980px) |
| Dialog padding | 20 |

### 4.5 Radii

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 4px | status chips and tags, `kbd`, extra-small buttons, heat cells |
| `--r-md` | 6px | buttons, inputs, selects, nav items, menu items, tooltips |
| `--r-lg` | 10px | cards, dialogs, popovers, menus, toasts, tiles, skeleton blocks |
| `--r-xl` | 16px | the largest allowed; large feature panels only |
| `--r-pill` | 999px | filter chips, count badges, avatars, switches |

Never 0 on an interactive element. Never above 16px on anything.

### 4.6 Borders, elevation, layers

- Every card, panel, input and divider is `1px solid var(--line)` (controls use `--ctl`). Cards have **no shadow**.
- `--s1` is not used on light surfaces. `--s2` is for tooltips. `--s3` is for menus, popovers, dialogs, drawers and toasts.
- Card hover: the border goes to `--ctl` and the background may go to `--hover`. No lift, no scale, no shadow.
- Backdrop blur is allowed in exactly one place: a sticky top bar (`--bg` at 78% + `blur(12px)`).
- Z-order, low to high: sticky headers, drawers and docks (80), toasts (90), menus and popovers (200), dialogs above their scrim. Tooltips are on top.

### 4.7 Motion

- Durations 120ms (hover, press), 200ms (menus, toasts, tabs), 320ms (drawers, dialogs). Easing `cubic-bezier(.2,.8,.2,1)`.
- Animate opacity, colour, border and small transforms (8px or less). No bounce, spring, parallax or looping decoration.
- A looping animation is allowed only while something is actually in progress (skeleton shimmer, a progress bar, a spinner under a list).
- Under `prefers-reduced-motion: reduce`, all transitions and animations are off.

### 4.8 Breakpoints

| Name | Width | Behaviour |
|---|---|---|
| Desktop | 1440 (check here) | sidebar 236px, content max 1440px |
| Split screen | 820 (check here) | under 980px the sidebar becomes a 272px overlay drawer |
| Mobile | 390 (check here) | one column, dialogs become bottom sheets, touch targets 44px |

Nothing may be wider than the viewport except a container that is meant to scroll (a wide table inside its own scroller).

### 4.9 Framework notes

- **Chakra UI v3**: define tokens in `createSystem`; map `bg.canvas` to `--bg`, `bg.surface` to `--surface`, `bg.subtle`/`bg.muted` to `--sunk`, `fg` to `--ink`, `fg.muted` to `--muted`, `fg.subtle` to `--faint`, `border` to `--line`, `border.emphasized` to `--ctl`, `brand.solid` to `--accent`, `brand.fg` to `--accent-text`, `brand.subtle` to `--accent-soft`. Buttons stay neutral unless given `colorPalette="brand"`.
- **Tailwind v4 + shadcn**: put the tokens in `@theme` and map shadcn's `--background`, `--card`, `--muted`, `--border`, `--input`, `--primary`, `--ring`, `--destructive` to them. `--radius` is 6px.
- **MUI or another kit**: map its theme to these tokens the same way. Do not add a second component kit to an app that already has one.
- **Vanilla CSS**: link `tokens.css` and `brand/active.css` as they are.

---

## 5. Layout and page anatomy

### 5.1 App shell

```
+-----------+--------------------------------------------------+
| Logo      | Top bar: page title or breadcrumb · search · user |
| App name  +--------------------------------------------------+
|           | Page header: title, description, actions          |
| Nav       | Toolbar: search, filters, Clear filters           |
| (groups)  | Count row: "16 documents" · sort, view, export    |
|           | Content                                           |
| User menu |                                                   |
+-----------+--------------------------------------------------+
```

- **Sidebar**: 236px, `--surface`, right hairline, sticky, full height. Collapsible to a 68px icon rail on desktop. Under 980px it is an overlay drawer that always shows labels.
- **Top bar**: 60px minimum, sticky. Holds the page title (or a breadcrumb), global search and nothing decorative.
- **Content**: max width 1440px. Settings pages and long forms use a narrow column (about 880px).
- **User menu**: bottom of the sidebar. Avatar (32px circle, initials), name, role. Holds theme (light, dark, system), density, account and sign out.

### 5.2 Page header

- Title (20/28, 600) on the left. Optional one-line description under it in `--muted`.
- Actions on the right: outline secondaries first, then **one** solid primary, all 32px high.
- Detail pages show a "Back" link with a left arrow above the title, or a breadcrumb. Never both.
- **The nav label, the breadcrumb's last item, the H1 and the browser tab title are the same words.**

### 5.3 A list page, top to bottom

1. Page header.
2. Toolbar: search input on the left, then filter chips, then a "Clear filters" link that appears only when a filter is set.
3. Count row: the count on the left ("16 documents", "3 of 16 documents" when filtered); sort, view options and export on the right.
4. Bulk action bar, only while something is selected.
5. The list or table.
6. Pager, or "Loading more…" for a server-backed list.

### 5.4 A detail page

Back link, title with its status chip, actions on the right, then tabs for the page's sections. Fields use click-to-edit with auto-save (section 7.7). Related records open in a drawer so the person keeps their place.

### 5.5 Density

Support two densities through one attribute (`data-density="compact"`): comfortable is the default (table cells 10px 12px, cards 20px), compact tightens to 6px 12px and 14px. Font sizes do not drop below 13px in compact tables.

---

## 6. Components

Every app builds or wraps these once, in one shared folder, and every screen uses them. A screen never restyles a control locally.

### 6.1 Buttons

| Variant | Look | Use |
|---|---|---|
| Primary | solid `--accent`, `--on-accent` text; hover `--accent-hover`; active `--accent-active` | the one main action of the view or dialog |
| Secondary | `--surface`, `1px --ctl` border, `--ink` text; hover `--hover` + darker border | everything else that matters |
| Ghost (text) | no border or fill; hover `--hover` | low-emphasis actions, Cancel |
| Danger | outline in `--danger`; solid `--danger` only as the confirm button of a delete dialog | Delete only |

- Sizes: 32px default (padding 0 12, 14/500, radius 6). 24px extra-small for rows and toolbars (12px text, radius 4). 40px large for mobile primary actions. Under 640px, tappable controls are at least 38px and list options 44px.
- **One primary per view.** A dialog has its own one primary.
- Labels are imperatives in sentence case: "Upload questionnaire", "Add account". A label that opens a form ends with "…". One that acts now, or asks for confirmation, does not.
- An icon goes left of the label, 16px, 1.5px stroke. Icon-only buttons always have a tooltip and an `aria-label` (same words).
- **Loading**: the button keeps its width, shows a spinner in place of its icon, and is disabled. The label does not change to "Loading…".
- **Disabled**: 45% opacity, `not-allowed` cursor, and a tooltip that says why ("Pick at least one person"). Never a silent disabled button.
- Red is only for Delete, the action that cannot be undone. Archive, Retire and Remove are neutral.
- Approve is the solid primary. Reject is an outline with `--danger` text, placed before Approve.

### 6.2 Text inputs

- 32px high (28 small, 48 large), `--surface`, `1px --ctl`, radius 6, padding 0 10, 14px.
- Focus: border `--accent` plus the 3px `--ring`.
- **Label above the field**, 13px/600 (or 12px/600 in popovers). Never a placeholder as the label. Placeholders are examples in `--faint`.
- Required fields get a red asterisk. Optional fields are left unmarked.
- Help text sits under the field, 12 to 13px `--muted`. An error replaces it, in `--danger`, with an icon, and says how to fix it.
- Search inputs have a search icon on the left, a clear (×) button when filled, and may show a `kbd` hint ("/" or "⌘K").

### 6.3 Selects and comboboxes

- **NEVER a native `<select>`.** Use the app's one searchable select component.
- The trigger looks like an input: 32px, chevron on the right, the chosen value in `--ink`.
- The popover: `--surface`, `1px --line-2`, radius 10, `--s3`, 4px padding, max height about 360px. A search box appears on top when options are dynamic or number more than about 8.
- **Every option has an icon** (or avatar or logo) on the left.
- Multi-select shows chosen items as removable chips under the input.
- If the value might not exist yet (an account, a tag), the list ends with "Create '<typed text>'".
- Keyboard: arrows move, Enter picks, Esc closes, typing filters.

### 6.4 Checkbox, radio, switch

- Checked and on states use `--accent`. Off-state switch track is `--ctl`.
- A switch is for a setting that applies immediately. A checkbox is for a choice that is submitted or for selecting rows.
- The label is clickable and sits to the right.

### 6.5 Status chips and tags

- Height 20 to 22px, radius 4, padding 2px 8px, 12px/500, **soft fill + matching text, no border**.
- Tones: neutral, success, warning, danger, info (section 4.2). One shared component maps a status string to a tone, so the same status has the same colour on every page.
- A chip is a state, not a message: "Failed", not "The run failed".
- An explanation goes in a hover card on the chip, not in a native `title`.
- In table cells, dates and plain values are text, not chips. Chips are for status and type.

### 6.6 Filter chips

- Pill shape, 28 to 32px high, outlined (`1px --ctl`), label + chevron: "Owner ⌄".
- **When set**: border `--accent`, background `--accent-soft`, the filter name in `--ink` and the value in `--accent-text`, plus a ×: "Owner  Dana ×". With several values: "Severity (3) ×". Long values truncate with "…" and show in a tooltip.
- Clicking opens a popover with a searchable list and checkboxes for multi-select.
- Quick toggles with counts ("Open 12") use the same pill; a zero-count option is dimmed, not hidden.

### 6.7 Tabs and segmented controls

- **Underline tabs** are for the sections of a page. Active tab: `--ink`, 600, a 2px underline in `--accent`. Inactive: `--muted`, 500.
- **Segmented control** is for view modes inside one list (List / Board, Words / Meaning). Container `--sunk` with a hairline, 2px padding; the selected segment is `--surface` with a hairline and 600 weight.
- Counts on tabs and segments use the count badge (6.8). The open tab is stored in the URL.
- No more than about 6 tabs. More than that is a navigation problem.

### 6.8 Count badges

Pill, 12px mono, tabular. Neutral (`--sunk` + `--muted`) by default. The "attention" style (`--accent` fill, white text) is only for a queue that someone has to work through. A badge never shows 0: hide it.

### 6.9 Navigation items

- 32px high, radius 6, 14px/500, `--ink-2`, with a 16 to 17px icon in `--faint` on the left.
- Hover: `--hover`. Selected: `--accent-soft` background, `--accent-text` text and icon, 600 weight, `aria-current="page"`.
- Right-aligned counts in mono 12px.
- Groups have a small label and may collapse with a rotating chevron.

### 6.10 Cards and sections

- `--surface`, `1px --line`, radius 10, padding 20, no shadow.
- A section card has a 14px/600 title, an optional 12 to 13px `--muted` description, and optional actions on the right of its header.
- KPI tile: caption label, metric value (mono, tabular), and **always a comparison or trend** under it ("↑ 23% vs last week"). A number with no context is not allowed.
- Do not nest a card inside a card. Use a `--sunk` inset or a hairline divider.

### 6.11 Tables and lists

- Header row: sticky, `--surface`, 12px/500 `--muted`, sentence case, bottom hairline.
- Rows: 44px minimum, padding 10px 12px (6px 12px compact), 13px text, hairline between rows, none after the last. Hover: `--hover`. Selected: `--accent-soft`.
- **The whole row is clickable** when it opens something. Row actions live in a trailing "⋯" menu (32px cell); at most one inline action button per row.
- Sorting: the header is a button, with `aria-sort` on the `th` and a chevron showing direction. Sort is stored in the URL.
- Numbers right-aligned and tabular. Text left-aligned. An empty cell is a muted "—".
- Long text truncates to one or two lines with the full value in a tooltip. Names wrap between words only.
- On narrow screens a table either scrolls inside its own container or turns into a card list. It never squashes columns to unreadable widths.
- Card lists use the same padding, title weight and selection colour as tables, with the row menu in the trailing slot.
- People are shown by display name with an avatar or coloured tag, the signed-in person as "Me". Never a raw handle or ID.

### 6.12 Dialogs

- Width up to 480px (560px for edit forms), `--surface`, `1px --line-2`, radius 10, `--s3`, padding 20, over `--scrim`. Under 640px it becomes a bottom sheet with rounded top corners.
- Structure: title (16 to 20px, 600), body, footer with actions **right-aligned: Cancel (ghost) then the primary**.
- Esc and a scrim click close it, unless there are unsaved changes (then ask). Focus is trapped inside and returns to the trigger on close.
- **Never open a dialog on page load.** Never stack two dialogs.
- Use a dialog for a short decision or a short form (up to about 6 fields). Anything longer is a drawer or a page.

### 6.13 Drawers

- Fixed on the right, up to 560px (440px for a process panel), full height, left hairline, `--s3` on narrow screens.
- Header: title, optional status, close (×) on the right.
- Use a drawer to look at or work on one item **without leaving the list**. On desktop the page may narrow so nothing hides under the drawer.
- The open drawer is in the URL, so a link opens the same item.

### 6.14 Menus and popovers

- `--surface`, `1px --line-2`, radius 10, `--s3`, 4px padding. Items 32px (44px on mobile), radius 6, icon on the left, hover `--hover`.
- Dividers group related items. Destructive items come last, in `--danger`.
- Items that open a form end with "…".

### 6.15 Tooltips and hover cards

- Tooltip: `--ink-fill` background, `--on-ink` text, 12/16, radius 6, padding 6px 8px. A short hint, under about 80 characters, no trailing period. Shortcuts shown as a separate `kbd`, not in the sentence.
- Hover card: a popover for a longer explanation, opened by a 16px circled "i" next to the thing it explains.
- **Explanations go in hover cards, not in paragraphs on the page.** No "How it works" blocks.
- Anything in a tooltip must also be reachable by keyboard focus, and nothing essential lives only in a tooltip.

### 6.16 Toasts

- Bottom-left of the content area, clear of the sidebar and any dock. `--surface`, `1px --line-2`, radius 10, `--s3`, 14px/500, max width 420px.

| Tone | When | Look | Stays |
|---|---|---|---|
| info | neutral news | plain | about 4 s |
| success | the server confirmed a change | `--good` left edge | about 4 s |
| error | something did not happen | `--danger` left edge, `role="alert"` | 6 s |
| with an action (Undo, View) | after a reversible change | action as a text button | 9 s |

- A toast confirms something that already happened. It never asks a question and never carries the only copy of important information.
- A second toast stacks above the first. No more than two at once.

### 6.17 Callouts

One shared component with the five tones: soft background, matching icon and text, radius 6 to 10. Use it for a persistent condition on this page ("This account has no AE"). Never hand-roll a tinted box. At most one callout per page; two means the page has a design problem.

### 6.18 Empty, loading and error states

| State | Rule |
|---|---|
| Loading | **Skeletons** shaped like the content (`--sunk` shimmer, radius 10, `aria-busy="true"`, `aria-label="Loading <things>…"`). A spinner only inside a button or as "Loading more…" under a list. Never a full-page spinner |
| Empty, nothing exists | 40px circled icon, title "No <things> yet", one line on what belongs here, and the primary action that creates the first one |
| Empty, filters hide everything | "No matches" plus a "Clear filters" button |
| Failed to load | "<The thing> didn't load" plus a "Try again" button, inside the area that failed. The rest of the page still works |
| No permission | Say what is missing and who can grant it. Never a blank page or a raw 403 |

Empty states sit in a dashed-border or plain block with 28 to 56px of padding and centred text.

### 6.19 File upload

One drop zone component: dashed border, icon, "Drop a file here or browse", and the accepted formats written as ".pdf, .docx, .xlsx". It shows per-file progress, and each failed file says why.

### 6.20 Avatars and marks

- People: circle, initials, 32px (24px in rows, 48px on a profile), `--sunk` with a hairline.
- Companies: favicon or logo on a white plate once loaded; the first letter until then.
- Stacked avatars show at most 3 plus "+N", with the full list in a popover.

### 6.21 Icons

- **Lucide only**, 1.5px stroke (1.75 at most), `currentColor`. No second icon set, no emoji, no hand-drawn glyphs, no Unicode symbols as icons except "→" in running text.
- Sizes: 12px in tags, 14px inline with text, 16px in rows, menus and buttons, 32px and up in empty states.
- Icons are `aria-hidden="true"`; the control carries the words.
- **One icon per action, the same everywhere:**

| Action | Lucide icon |
|---|---|
| Upload | `cloud-upload` |
| Download | `download` |
| Edit | `pencil` |
| Delete | `trash-2` |
| Archive | `archive` |
| Retire | `circle-slash` |
| Restore | `archive-restore` |
| Refresh, Relearn, Try again | `refresh-cw` |
| Reopen, reset | `rotate-ccw` |
| Open elsewhere | `external-link` |
| Close | `x` |
| Search | `search` |
| Filter | `list-filter` |
| Settings | `settings` |
| Copy | `copy` |
| More actions | `ellipsis` |
| Warning | `triangle-alert` |
| Error | `circle-alert` |
| Success | `circle-check` |
| Help | `info` |
| Generate (AI) | `wand` |
| AI-produced | `sparkles` |
| Insights | `chart-line` |

An app adds its own rows to this table in its `DESIGN.md`. It never reassigns one.

---

## 7. UX rules

These matter more than the pixels. A screen that uses every token correctly and breaks these rules is not compliant.

### 7.1 Before designing a screen

Write down, in the PR or the plan:

1. **Who** uses it and how often (daily operator, occasional approver, admin).
2. **The one job** the screen does.
3. **The first thing** the person should see, and the **one action** most people take.
4. What they need to know to act, and what can wait behind a click.

If the answers are missing, state your assumptions before building.

### 7.2 What information is visible

- **Order by importance, top-left first**: what needs attention, then what is in progress, then everything else. The answer to the person's main question is visible without scrolling at 1440 × 900.
- **Three levels, no more.** Level 1 is on the page: identity, status, the key number, the next action. Level 2 is one click or hover away: details in a drawer, tab or hover card. Level 3 is deliberate: history, raw data, advanced settings, on their own tab or behind "Advanced".
- **Each list row shows only what helps someone choose a row**: name, status, owner, one or two key facts, last change. Aim for 5 to 7 columns. More go behind a column picker or into the detail view.
- **Don't show what doesn't matter**: no internal IDs, hashes, raw JSON, empty optional fields, system timestamps, or relationships that no longer apply. Hide a section with nothing in it unless its emptiness is itself the news.
- **Don't repeat.** The same fact appears once per screen.
- **Numbers need context**: a unit, a comparison or a trend, and a tooltip that says how the number is counted.
- **Show the state of the system**: "as of" time for synced data, who changed something last, whether a background job is running.
- **Show cost before spending.** Any action that uses credits or money shows its price on the button first (a small cost chip).
- **Role decides visibility.** Admin-only controls are not rendered for other people. A control someone can see but cannot use right now is disabled with a reason.
- **Content is readable by a person**: clean question and clean answer, real names, rendered Markdown. Never show machine formatting.

### 7.3 Navigation

- **Two levels at most**: sidebar groups and items, then tabs inside a page. Anything deeper opens in a drawer or a detail page with a Back link.
- **Organise by task, not by data type.** Name nav items for what people do or look for ("Questionnaires", "Accounts", "Insights"), not for tables or systems.
- 5 to 9 top-level items. Admin and settings go last.
- **The landing page is the person's most common job**, not a marketing dashboard. If the app has a queue, land on the queue.
- **Everything that defines a view is in the URL**: page, tab, filters, search, sort, page number, open drawer, selected item. Refresh, Back, Forward and a pasted link all restore the same view.
- **Back means back.** Returning to a list restores its scroll position, filters and selection.
- Clicking a row opens it. Cmd/Ctrl-click opens it in a new tab, so rows and links are real `<a>` elements where they navigate.
- **Global search** in the top bar, opened with "/" or Cmd+K, covers the app's main objects and pages.
- **After finishing a task, say what happened and offer the next step**: a toast with "View", a return to the list with the new row highlighted, or the next item in the queue.
- Never a dead end: every empty, error and success state has a way forward.
- No carousels, no nested dropdown menus, no hamburger menu on desktop, no navigation that only appears on hover.

### 7.4 Key flows

**Create**: primary button "Add <thing>…" opens a dialog (short) or a page (long), pre-filled with suggestions. On save, go to the new item or back to the list with it highlighted, plus a success toast.

**Edit**: click-to-edit on the detail page with auto-save and Undo. A long form uses explicit Save and Cancel and warns before leaving with unsaved changes.

**Delete**: a confirmation dialog that names exactly what will be deleted and what goes with it ("Delete 'Q3 security review' and its 42 answers? This can't be undone."). The confirm button is solid red and says "Delete". Prefer Archive or a status change to deletion wherever the data model allows it.

**Bulk**: checkboxes on rows; a selection bar shows "3 selected", the actions, and "Clear selection". Shift-click selects a range. The bar disappears when nothing is selected.

**Long-running job**: start it and let the person keep working. Show progress in a dock or the row itself (queued, running with a count or percentage, done, failed). Finish with a toast that links to the result. A failure says what failed and offers "Try again". Never block the page behind a spinner.

**Approval**: the item shows who asked, what changes, and Reject (outline, red text) then Approve (primary). After acting, move to the next item in the queue.

**Multi-step**: only when the steps truly depend on each other. Show the steps and where the person is, allow going back without losing input, and end on a review step.

### 7.5 Simplicity

- **One primary action per view.** Everything else is secondary, ghost or in a menu.
- **Fewer choices at every point.** Up to about 5 visible options; beyond that, group them or make them searchable. Default the most likely one.
- **Good defaults beat settings.** Add a setting only when two real people need different behaviour. Thresholds and tunables live on an admin settings page, not scattered through screens.
- **Don't split near-identical things.** One type with a variant, not three types that differ by a word.
- **Remove before you add.** For each element ask what breaks if it goes. If nothing, it goes.
- **No instructional paragraphs.** If the screen needs a paragraph to explain it, fix the screen; put the remaining nuance in a hover card.
- A new feature ships with its controls in the place where the work happens, not on a new page.

### 7.6 Interaction and feedback

- **Every action responds within 100ms**: a pressed state, a spinner in the button, an optimistic change, or a skeleton.
- **Optimistic updates** for small reversible changes (toggle, rename, tag), rolled back with an error toast if the server refuses.
- **Every interactive element has all its states designed**: default, hover, focus-visible, active, selected, disabled, loading.
- **Hover never hides the only way to do something.** Row actions that appear on hover are also in the row menu and reachable by keyboard.
- **Click targets** are at least 24 × 24px on desktop and 44 × 44px on touch.
- Enter submits the focused form. Esc closes the top layer.
- Double-submit is impossible: a button is disabled while its request runs.

### 7.7 Editing, saving, undo

- Detail pages use **click-to-edit with auto-save**. Show "Saving…" then "Saved" quietly near the field; offer Undo in a toast.
- **Destructive actions always ask.** Everything else can be undone instead of confirmed: do it, then offer Undo for 9 seconds.
- Later edits to a saved artifact create a new version; the old one stays reachable.
- Warn before navigating away from unsaved changes in an explicit-save form.

### 7.8 Forms

- One column. Labels above fields. Related fields grouped under a small heading.
- **Pre-fill everything the system can know or guess**, and show suggested values as editable, not locked.
- Ask only for what is needed now. Optional extras sit behind "More options".
- Validate on blur and on submit, never on every keystroke. Put the message next to the field and move focus to the first error on submit.
- Keep the person's input after an error. Never clear a form because one field was wrong.
- The submit button names the action ("Create account"), never "Submit" or "OK".
- Uploads check for duplicates and say so before creating a second copy.

### 7.9 Lists, search and filters

- Search filters as you type (debounced about 200ms) and matches the fields a person would expect.
- Filters combine with AND across chips and OR within one chip. The count row always reflects the filtered total.
- "Clear filters" appears only when something is set.
- Common filter sets can be saved as named views.
- Sorting and filtering never reset each other.
- Legends can act as filters when a chart and a list sit together.

### 7.10 Accounts, ownership and traceability

- If an action clearly relates to an account or customer and none is linked, **stop and ask**: link one, create one, or confirm "not for an account". Don't let untraceable work through.
- Anyone-can-create actions are written to an audit log with who and when.
- Every generated or changed item shows who did it and when.

### 7.11 Permissions

- Authorisation is enforced by the server. The UI only reflects it.
- Hide what a role can never do. Disable, with a reason, what it cannot do right now.
- A page someone may not open says so and names who can grant access.

### 7.12 Errors

- A failed action says **what failed, then why**: "Couldn't save the view. The name is already in use."
- A failed section says "<The thing> didn't load" with "Try again".
- All error text goes through one helper (`errMsg`) that passes through messages written for people and replaces transport noise (status codes, HTML or JSON bodies, stack traces) with a plain sentence. Raw details go to the console. **Never put `e.message` on screen.**
- A network failure reads "<App name> can't be reached…".
- Errors appear where the problem is: next to the field, inside the section, or as an error toast for an action.

### 7.13 Rendering content

- Model and user text is Markdown and **must render** (headings, lists, tables, code, links) everywhere it appears.
- Sources show real document names and link to the document.
- Every value from data is escaped before it enters HTML, and every data-supplied link is checked for a safe scheme.

### 7.14 Dates, numbers, people

- Dates: "Oct 17, 2026" (en-US short). Add the time only when it matters: "Oct 17, 2026, 3:42 PM".
- Relative time for recent activity: "5m ago", "3h ago", "yesterday", "3d ago". Never "3 d ago" or "3 days ago". The exact time is in a tooltip.
- Counts go through a plural helper: "1 account", "2 accounts". Never "account(s)".
- Sizes through a bytes helper ("2.4 MB"). Large numbers get thousands separators; compact form ("2.25M") only in tiles and charts.
- Missing value: a muted "—".

### 7.15 Keyboard

- Everything works without a mouse, in a logical tab order.
- Focus is always visible: the 3px `--ring` (an inset 2px `--accent` ring where an outer ring would be clipped).
- Standard keys: "/" or Cmd+K for search, Esc to close, Enter to confirm, arrows inside menus, lists and tabs.
- App shortcuts are listed in one place and shown in tooltips through a `kbd`, never as the only way to do something.

### 7.16 AI features

- Keep it prompt-first: one input, with context picked automatically and shown as removable chips. No manual context pickers by default.
- The model decides the action; the server checks that the person is allowed to take it.
- AI output is labelled once with the sparkles icon and is always editable. Show its sources.
- Say when a result is a draft that needs review, using a warning chip, not a paragraph.
- Follow-up actions are specific to the content type ("Shorten", "Add proof point"), not a generic "Regenerate" only.
- Streaming text appears in place with no layout jump. A Stop control is available while it runs.

---

## 8. Voice and copy

**Voice.** Plain, direct and calm. Write as one colleague telling another what a button does. No jokes, no marketing voice, no apology spirals.

**Casing.** Sentence case everywhere: titles, tabs, buttons, column headers, chips, menu items. Product and feature names keep their capitals.

**Punctuation.**
- The ellipsis character "…", never "...".
- The curly apostrophe "’" in UI text ("Couldn’t", "don’t").
- No exclamation marks. No emoji. No trailing period on labels, tooltips, chips or single-sentence toasts.
- A button or menu item that opens a form ends with "…".

**Standard strings.** Use these exactly.

| Situation | Text |
|---|---|
| Loading | "Loading…" or "Loading <things>…" |
| Nothing exists | "No <things> yet" |
| Filters hide everything | "No matches" |
| Action failed | "Couldn’t <verb> <object>." then the reason |
| Section failed | "<The thing> didn’t load" + "Try again" |
| App unreachable | "<App name> can’t be reached…" |
| Saving | "Saving…" then "Saved" |
| Empty cell | "—" |

Never: "X failed", a bare "Failed" as a message, "Could not", "Error:", "Oops", "Something went wrong" on its own, "Please", "Successfully".

**Shared glossary.** One word per concept. Each app extends this in its own `DESIGN.md` and never contradicts it.

| Concept | Say | Don't say |
|---|---|---|
| Removing something for good | **Delete** (red, confirmed) | Remove (for records), Discard |
| Taking an item out of a list you're building | **Remove** | Delete |
| Hiding a record but keeping it | **Archive** | Hide, Retire (for files) |
| Making the system stop using something | **Retire** | Deprecate, Disable |
| Undoing Archive or Retire | **Restore** | Unarchive, Reinstate |
| Doing a failed action again | **Try again** | Retry |
| Rebuilding from the source system | **Refresh** (button), **sync** (status) | Reload, Update |
| Clearing filters / a selection | **Clear filters** / **Clear selection** | Reset, Clear |
| Making a closed item active again | **Reopen** | Re-open |
| The company the work is for | **Account** | Customer, Company, Prospect |
| Starting a new record | **Add <thing>…** or **New <thing>…** (pick one per app) | Create new, + |
| Leaving a dialog without acting | **Cancel** | Close, Dismiss, Never mind |

**Confirmation dialogs.** The title is the question ("Delete this document?"). The body says what will be lost. The buttons are "Cancel" and the verb ("Delete"). Never "Yes" / "No" / "OK".

---

## 9. Accessibility

- **Contrast**: text at least 4.5:1, large text (18px+ or 14px bold) and meaningful icons at least 3:1. The system's pairs pass with the neutral pack; `tools/check_brand.py` checks them for any other pack, and any new pair must be checked before it ships.
- Input borders (`--ctl`) are lighter than 3:1 on white. So a field is never identified by its border alone: it always has a visible label, and its focus state is the high-contrast ring.
- **Focus** is always visible and never removed without a replacement.
- **Semantics**: real `button`, `a`, `label`, `table`, `th` elements. `aria-current="page"` on the active nav item, `aria-sort` on sorted headers, `aria-pressed` or `aria-selected` on toggles and tabs, `aria-expanded` on disclosure triggers, `aria-busy` on loading regions.
- **Live regions**: toasts are `role="status"` (`aria-live="polite"`); error toasts are `role="alert"`.
- Icon-only controls have an `aria-label`. Decorative icons are `aria-hidden`.
- Dialogs trap focus, label themselves with their title, and return focus on close.
- Colour is never the only way to tell two states apart.
- **Reduced motion** is honoured (4.7). **Zoom** to 200% does not break layout.
- Touch targets 44px on mobile. Respect `env(safe-area-inset-*)` on fixed bars.

---

## 10. Data visualisation

- **Pick the form by the question**: change over time is a line or area; comparison is a horizontal bar; part of a whole is a stacked bar (100% stacked for shares). Heatmaps for density over two dimensions.
- **Avoid** pie and donut charts with more than 2 to 3 segments, 3D, gauges and dual axes.
- **Colour**: categorical series use `--c1` to `--c6` in order, at most 6 (group the rest as "Other" in grey). Ordered categories use the brand ramp, light to dark. Use status colours in a chart only when the series really is a status. A de-emphasised comparison series is grey.
- **Soft and calm**: muted fills, smooth curves, a line with a same-colour gradient area that fades to nothing. No saturated blocks.
- Grid lines are `--line`, axes `--line-2`, labels 12px `--muted`, numbers tabular. Start bar axes at zero.
- Time runs left to right, sorted by date.
- Every chart has a title that states what it shows, a legend when there are 2 or more series (direct labels are better), and a tooltip with exact values. The same data is available as a table.
- Adjacent filled segments have a 2px gap or a surface-coloured stroke so they are distinguishable without colour.
- Empty and loading states follow section 6.18. A chart with one data point shows the number instead.
- Charts re-colour for dark mode through tokens, never through inline hex.

---

## 11. Themes

- Ship light and dark from day one. Follow the system setting by default, with an explicit light / dark / system choice in the user menu, persisted, and applied before first paint so there is no flash.
- Dark mode is not inverted light mode: surfaces are the dark values of `--bg`, `--surface` and `--sunk`, borders are white at 10 to 30% opacity, status backgrounds are the status colour at 14% opacity, and the accent lightens for text.
- Every screen is checked in both themes. An image or logo with a transparent background must work on both.
- Novelty skins are personal preferences layered on the tokens. A new app does not need one.

---

## 12. Do and don't

| Don't | Do |
|---|---|
| Hardcode a brand hex, a logo path or `border-radius: 8px` in a component | Use the token and the brand pack |
| Use the accent for headings, card backgrounds or decoration | Keep the accent for action, selection, focus, links |
| Add shadows to cards | Use a hairline border |
| Native `<select>` | The app's searchable select with icons |
| Full-page spinner | Skeletons shaped like the content |
| Placeholder as label | Label above the field |
| Disabled button with no reason | Tooltip that says why |
| "Error: 500 Internal Server Error" | "Couldn’t save the view." + a human reason |
| A "How it works" paragraph on the page | A hover card on an "i" |
| A dialog on page load, or two dialogs stacked | Inline prompt, or one dialog then the next step |
| Icons without labels in primary navigation | Icon + label (tooltips in the collapsed rail) |
| Raw IDs, handles, JSON, timestamps in ISO format | Names, formatted dates, readable text |
| State kept only in memory | State in the URL |
| "Are you sure?" for a reversible action | Do it, then offer Undo |
| Deleting without confirmation | A dialog that names what is deleted |
| Gradient "AI" panels, sparkle borders, product sub-brands | A normal control with a small wand or sparkles icon |
| Emoji, exclamation marks, Title Case Buttons | Sentence case, plain words |
| A second icon set or a second font | Lucide and Geist |
| A new colour for a new status | One of the five tones |
| A KPI number on its own | The number with a trend or comparison |
| Twelve columns | 5 to 7 columns and a detail view |
| Building a local variant of a shared component | Extend the shared component |

---

## 13. Verifying a change

Before calling UI work done, the builder (person or agent) MUST look at it running, not just read the code:

1. Open the changed screens at **1440, 820 and 390** wide.
2. In **light and dark**.
3. With **real or realistic data**, including the awkward cases: empty, one item, hundreds of items, very long names, missing optional values, a failed request, a slow request.
4. Using **only the keyboard** for the main flow.
5. Refresh and paste the URL in a new tab: the same view must come back.
6. With `prefers-reduced-motion` on.

Use the app's local mock mode for this. A new app sets one up at the start: the UI served against canned data, with no sign-in and no network.

---

## 14. Compliance checklist

An app or change is design compliant when every line is true.

**Foundations**
- [ ] `tokens.css` and one brand pack supply every value. No hex, radius, shadow or font literals in pages or components.
- [ ] No brand value is hardcoded: no brand hex, logo path or company name in code. Switching `brand/active.css` re-brands the app.
- [ ] The active brand pack passes `tools/check_brand.py`, and its `BRAND.md` rules are followed.
- [ ] The system fonts are loaded; base text is 14/20; nothing is under 12px.
- [ ] Light and dark both work, with no flash on load.
- [ ] Cards have hairline borders and no shadow. Radii are 4, 6, 10, 16 or pill.
- [ ] The accent is used only for primary action, links, focus, selection and single highlights.
- [ ] Lucide icons only, one per action, matching section 6.21.
- [ ] No emoji, no product sub-brand styling, no gradients between hues, no decorative imagery.

**Structure**
- [ ] The app has its own `DESIGN.md` with glossary, status mapping and component names.
- [ ] Sidebar + top bar shell. At most two levels of navigation.
- [ ] Every page has a page header; nav label, breadcrumb, H1 and tab title match.
- [ ] One primary button per view.
- [ ] List pages follow toolbar, count row, list, pager.

**States**
- [ ] Every data region has loading (skeleton), empty, filtered-empty and error states.
- [ ] Every control has hover, focus, active, disabled (with reason) and loading states.
- [ ] Long jobs show progress and do not block the page.

**Behaviour**
- [ ] Tabs, filters, search, sort, paging and open drawers are in the URL.
- [ ] Delete asks and names what is deleted. Other changes offer Undo.
- [ ] Forms are pre-filled, labelled above, validated on blur and submit, and keep input after errors.
- [ ] No native `<select>`. Selects are searchable and have icons.
- [ ] Errors use "Couldn’t <verb> <object>." through the shared helper. No raw error text on screen.
- [ ] Costs are shown before a paid action.

**Content**
- [ ] Sentence case, standard strings from section 8, glossary respected.
- [ ] Dates, relative times, counts and numbers use the shared formatters.
- [ ] People appear by display name. No raw IDs or handles.
- [ ] Markdown renders wherever model or user text appears.

**Access**
- [ ] All text pairs meet 4.5:1. Focus is always visible.
- [ ] The main flow works by keyboard alone. Dialogs trap and return focus.
- [ ] Reduced motion is honoured.

**Checked**
- [ ] Looked at in a browser at 1440, 820 and 390, in both themes, with awkward data (section 13).

---
## 15. Recording deviations

An app that must differ from this system records it in its own `DESIGN.md`, in a table like this, with a reason. A deviation that is not recorded is a bug.

| Where | Differs how | Why | Approved by |
|---|---|---|---|
| | | | |

Deviations are never precedents. Don't copy one from another app.

---

## 16. Notes on this edition

1. **Fonts.** Geist and Geist Mono are open-source and are the default. A brand pack may change them.
2. **The neutral pack is a placeholder.** Its accent (`#3451D1`), its name ("Company") and its logo shape are stand-ins, not a brand.
3. **`light-dark()` and `color-mix()`** need a current browser (2024 or later). Internal apps on managed, up-to-date browsers meet this. An app that must support older browsers resolves the tokens to plain values at build time.
4. **Input borders** are lighter than 3:1 by design (section 9). If an organisation requires 3:1 control borders, a brand pack can darken `--ctl`.
