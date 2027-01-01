# sci5th — Design System

> Scope: design-system record for `sci5th_website` (Next.js 15 + Tailwind).
> This is the single source of truth — tokens, components, and usage rules.
> Edit alongside any change to `tailwind.config.ts`, `globals.css`, or the
> `(main)` shell / `HumanKnowledgeMap` component.

## Summary

**Theme:** dark-only, modest style, pastel accents — no light mode, no theme
toggle. The shell and the knowledge tree share one dark token ramp (`ink.*` /
`text.*` / `brand.*` / `accent.*` / `feedback.*`) defined in
`tailwind.config.ts` and mirrored as `:root` CSS variables in `globals.css`.
Hex literals and `slate-*` / `gray-*` classes are disallowed in app code.

**Shape of the system:** tokens + one shared shell + one scoped component
block (`km-*`) + `@heroicons/react` for glyphs. No Storybook, no runtime CSS-in-JS,
no component library beyond Heroicons.

## Design Tokens

### Colors

One dark ramp, two brand accents, six category accents, one color for the
"Nature" root, one feedback color.
Defined once in `tailwind.config.ts` under `theme.extend.colors` and mirrored
as `:root` CSS variables in `globals.css` so the scoped `km-*` block consumes
the same values.

| Token | Hex | Role |
|---|---|---|
| `ink.950` | `#0f1218` | Deepest ink. No surface uses it now. |
| `ink.900` | `#161a22` | Card / panel (`.km-root`), footer |
| `ink.800` | `#1e2430` | Secondary surface (nav bar, toolbar inputs) |
| `ink.700` | `#2a3140` | Page background, hover bg |
| `ink.600` | `#3a4254` | Logo strip, pressed states |
| `ink.500` | `#55607a` | Dividers, inactive chrome |
| `line.700` | `rgba(255,255,255,.08)` | Borders, focus rings where low-contrast is desired |
| `text.100` | `#e9e8e2` | Primary text |
| `text.300` | `#a5a79f` | Secondary text (body text, subtitle, inactive nav, algorithm names) |
| `text.500` | `#999a94` | Tertiary / placeholder / leaf marker. At least 4.5 : 1 on every text surface; do not go darker. |
| `brand.blue` | `#a7c5e8` | Primary pastel — focus rings, active nav, e-mail link hover |
| `brand.pink` | `#e7b9c7` | Secondary pastel — hover border of demo buttons, deep-link highlight in the tree |
| `accent.leaf` / `accent.leaf-dim` | `#c9dca5` / `#a4c467` | Category — Formal Sciences (`cat-formal`), hue ~75°. Label uses `leaf`; icon uses `leaf-dim`. |
| `accent.sky` / `accent.sky-dim` | `#a7c5e8` / `#6298d6` | Category — Natural Sciences (`cat-natural`), `sky` = `brand.blue`, hue ~212°. Icon uses `sky-dim`. |
| `accent.sand` / `accent.sand-dim` | `#e3cf9b` / `#d0ae57` | Category — Applied Sciences & Technology (`cat-applied`), hue ~44°. Icon uses `sand-dim`. `sand-dim` is also the color of the page titles "Knowledge", "Algorithms", and "About". |
| `accent.rose` / `accent.rose-dim` | `#e7b9c7` / `#d17893` | Category — Social Sciences (`cat-social`), `rose` = `brand.pink`, hue ~342°. Icon uses `rose-dim`. |
| `accent.sage` / `accent.sage-dim` | `#a3d4bd` / `#68b893` | Category — Humanities (`cat-humanities`), hue ~152°. Icon uses `sage-dim`. |
| `accent.lilac` / `accent.lilac-dim` | `#c4b0e3` / `#9470cc` | Category — Professions & Interdisciplinary Fields (`cat-professions`), hue ~262°. Icon uses `lilac-dim`. |
| `--cat-nature` | `#ffe3a8` | "Nature", the root row of the tree. The same gold as the Nature ball on the home page. CSS variable in `globals.css` only. |
| `feedback.error` | `#d98b8b` | Only real errors — never instructional copy |

All pastel accents pass WCAG AA (contrast ≥ 4.8 : 1) against `ink.900`.

### Typography

Self-hosted in `src/app/fonts/` and loaded via `next/font/local` in `src/app/layout.tsx` and exposed as Tailwind
font families.

| Token | Family | Use |
|---|---|---|
| `font-sans` | `DM Sans` (CSS var `--font-sans`) | Shell, body, wordmark, tree title + subtitle |
| `font-mono` | `JetBrains Mono` (CSS var `--font-mono`) | Knowledge tree rows, the small label and buttons of the 404 and error cards, "loading…" in a demo |
| `--font-accent` (CSS var only) | `Roboto` | The letters "AI" in the home page hero |

Type scale (rem): `xs 0.75` · `sm 0.875` · `base 1` · `lg 1.125` · `xl 1.25` ·
`2xl 1.5` · `3xl 1.875` · `4xl 2.25` (Tailwind defaults). The tree title is 1.75rem.
Line-height: Tailwind defaults in the shell, `1.75` in the tree.

### Spacing, radius, shadow, motion

- **Spacing** — Tailwind defaults. Page padding `px-4 md:px-8`, vertical
  rhythm `py-8 md:py-12`.
- **Radius** — `sm 6px` (inputs, chips, buttons), `md 10px`, `lg 12px`
  (card / `.km-root`). Chrome (nav, logo strip, footer) stays square.
- **Shadow** — dark mode relies on background contrast, not drop shadows.
  Panels use a 1 px `line-700` border (see the cards on `/about`). One
  elevation token exists for future use: `boxShadow.elevated` =
  `0 1px 0 rgba(255,255,255,.04) inset, 0 8px 24px rgba(0,0,0,.35)`.
- **Motion** — transitions `120–200 ms`. Non-essential motion is wrapped in
  `@media (prefers-reduced-motion: reduce)` inside the `km-*` block.

## Components

| Component | File | States | Notes |
|---|---|---|---|
| `RootLayout` | `src/app/layout.tsx` | — | Loads fonts, sets `color-scheme: dark`, applies `bg-ink-700 font-sans text-text-100`. |
| `MainLayout` shell | `src/app/(main)/layout.tsx` | — | Wraps `Navigation` + `Logo` + `Footer`. The accent logo is Blue on every page. |
| Navigation | `src/components/Navigation.tsx` | default, hover, focus-visible, active | Active link: full opacity, `text-brand-blue`, `pointer-events-none`. Focus ring: `brand.blue`, 2 px offset. |
| Logo strip | `(main)/layout.tsx` | default, hover, focus-visible | `bg-ink-600`: Black logo, the name "sci5th" in `text-text-500`, Blue logo. The Pink logo is a spare version. |
| Footer | `(main)/layout.tsx` | default | `bg-ink-900`. AI note in `text-text-300`, copyright line in `text-text-500`. |
| Home tagline + hero | `(main)/page.tsx` + `ScienceTreeHero.tsx` | default, reduced-motion | Frameless container (`bg-ink-700`, no border, no radius) that fills the space between the two tagline rows (`bg-ink-800`), so the hero blends seamlessly into the page background. Hosts the animated science tree: it plays once without sound, then holds the final frame. The "Play with music" button starts it again with music. Honors `prefers-reduced-motion` by showing the final frame. |
| `UnityHero` + `UnityPlayer` | `src/components/UnityHero.tsx`, `UnityPlayer.tsx` | thumbnail, hover, focus-visible, loading, playing, fullscreen, error | Click-to-play Unity demo on `/algorithms` in a 16:9 frame on `border-line-700`. Nothing loads before Play; `AlgorithmList` runs one demo at a time. With `cameraControls`, `CameraButtons` appear under the frame (inside it in fullscreen). |
| `HumanKnowledgeMap` | `src/components/HumanKnowledgeMap.tsx` | see below | Scoped `km-*` CSS, category colors, full ARIA treeview. |

### Knowledge tree states

| Sub-element | States | Class / selector |
|---|---|---|
| Search input | default, focus-visible, placeholder, has-value (×) | `.km-search`, `.km-search-clear` |
| Help dropdown | closed, open, hover, focus-visible (chevron rotates 180°) | `.km-help`, `.km-help-summary`, `.km-help-chevron`, `.km-help-content` |
| Toolbar button | default, hover, active, focus-visible, disabled | `.km-btn` |
| Tree row | default, hover, focus-visible, open/closed, leaf/has-children; every row is clickable | `.km-node` |
| Explanation | one at a time, under the clicked row: `font-sans`, 15 px, `text.100`, at most 62 characters wide, lined up with the label (on phones it uses the full width of the panel, with a thin `ink.500` line on the left); optional link to a demo in `brand.blue`. The Nature row starts with its explanation open | `.km-note`, `.km-note-link` |
| Row label | wraps long text (`word-break: break-word`, `overflow-wrap: anywhere`) | `.km-label` |
| Empty state | shown when filtered result set is empty | `.km-empty` (*"No matches for '{query}'."*) |
| Focus ring | 2 px `brand-blue`, `outline-offset: -2px` on rows, `+2px` elsewhere | `:focus-visible` |
| Category color | applied at depth 0, inherited by descendants | `.cat-formal` · `.cat-natural` · `.cat-applied` · `.cat-social` · `.cat-humanities` · `.cat-professions` |
| Deep-link target | pulse (4.5s Pink ring + fading pink tint) when the row is the target of `?focus=<systemPath>`; static Pink ring under `prefers-reduced-motion` | `.km-node[data-highlight="true"]` (`@keyframes km-pulse`) |

## Iconography

Two-tier semantic system. All glyphs are monochrome line icons from
`@heroicons/react/24/outline`, inherit `currentColor`, and carry
`aria-hidden="true"` (the row label is the accessible name).

**Tier 1 — Top-level domains (depth 0).** `DOMAIN_ICONS` in
`src/config/human-knowledge-tree.ts`:

| Domain | Icon | Category token |
|---|---|---|
| Formal Sciences | `VariableIcon` | `accent.leaf` (label) · `accent.leaf-dim` (icon) |
| Natural Sciences | `BeakerIcon` | `accent.sky` (= `brand.blue`) · `accent.sky-dim` (icon) |
| Applied Sciences & Technology | `CogIcon` | `accent.sand` · `accent.sand-dim` (icon) |
| Social Sciences | `UserGroupIcon` | `accent.rose` (= `brand.pink`) · `accent.rose-dim` (icon) |
| Humanities | `BookOpenIcon` | `accent.sage` · `accent.sage-dim` (icon) |
| Professions & Interdisciplinary Fields | `BriefcaseIcon` | `accent.lilac` · `accent.lilac-dim` (icon) |

**Tier 2 — Mid-level fields.** `FIELD_ICONS` in
`src/config/human-knowledge-tree.ts`.
Extend this map when adding a new field where a semantic Heroicons glyph
exists; when none fits, omit — the label carries its meaning.

**Tier 3 — Leaves.** Neutral `·` marker at `text.500`. No per-leaf icon.

**Rules**

- Icon size: 14 px, vertically centered (see `.km-icon`, `.km-glyph`).
- Color: inherits from the row's category class — never from depth.
- `stroke-width: 1.5` (Heroicons default). Do not thicken.
- No emoji in UI chrome.

## Patterns

- **Page container** — `mx-auto w-full max-w-3xl px-4 md:px-8 py-8 md:py-12`.
- **Panel / card** — `bg-ink-900`, `rounded-lg`, no shadow, `border
  border-line-700` when on a matching `ink-700/800` surface.
- **Toolbar row** — input left (`flex-1`), ghost buttons right, `gap-2`,
  wraps below 480 px.
- **Empty state** — centered `.km-empty` helper text at `text.500`, one short
  sentence.
- **Focus ring** — `outline: 2px solid var(--brand-blue); outline-offset: 2px`
  via `:focus-visible`. Applied site-wide.
- **Active nav link** — full opacity, `text-brand-blue`, `pointer-events-none`.
- **Logo pair** — Black on the left, Blue on the right, on every page.

## Accessibility

- All `text.*` tokens pass WCAG AA (contrast ≥ 4.5 : 1) on every surface that
  carries text (`ink.950` to `ink.700`). Lowest pairing: `text.500` on
  `ink.700`, 4.59 : 1.
- One exception: the name "sci5th" in the logo strip is `text.500` on
  `ink.600`, 3.55 : 1. That passes for large text (24 px and up, 3 : 1). On
  phones the name is 18 px; WCAG has no contrast rule for a logo name.
- Knowledge tree implements the WAI-ARIA tree pattern:
  `role="tree"` on the container, `role="treeitem"` + `aria-level` +
  `aria-posinset` + `aria-setsize` + `aria-expanded` on rows, roving
  `tabIndex` tied to `focusIndex`.
- Keyboard: ↑/↓ move focus, →/← expand/collapse (or move to parent),
  Enter/Space toggle, Home/End jump to first/last visible row.
- Touch targets: `.km-node` raised to `min-height: 40px` below 768 px.
- Long labels wrap; no horizontal scroll.
- `prefers-reduced-motion` disables transitions inside `km-*`.

## Conventions (binding)

- All colors flow through the token set. No hex literals, no `slate-*` or
  `gray-*` classes in app code.
- Tailwind utility classes only, except for the documented `km-*` scoped
  block in `globals.css`.
- `km-*` consumes `:root` CSS variables — do not reintroduce local hex
  values inside it.
- No inline `style` objects except for dynamic positioning (e.g., the tree's
  per-row `paddingLeft`).
- Category colors apply at depth 0 via `cat-*` classes and inherit down; depth
  is conveyed by indentation alone.

## Settled Decisions

- **Theme** — dark-only. No light mode, no toggle. The token set is built for
  dark; a second theme is not a goal.
- **Tree typography** — `JetBrains Mono` stays on tree labels (`DM Sans`
  everywhere else). The monospace accent reinforces the "IDE / code editor"
  feel and keeps indent guides visually aligned.
- **Single design-system file** — tokens + a handful of components is small
  enough that one document is the right tool. No Storybook.

## Open Questions

- The nav is now a flat list of four links. If more links are added, does it
  become a dropdown? **Open.**
