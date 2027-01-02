# Quantum brand book

Quantum is inspired by Classic Material Design and named after Material's original codename, Quantum Paper. It takes Classic Material Design's bold primary colour on white paper surfaces, elevation for the sheets that float, and the 8dp grid; it sets text in the platform's system UI font and icons in Material Symbols Outlined. Build interfaces from the tokens and components below; do not mix in Material 3 tonal palettes or shapes.

## Principles

- Surfaces are sheets of material. A sheet that floats above the page (snackbar, menu, dialog) sits at an elevation, shown by its neutral shadow (`shadow-*`) and, in dark theme, by a lighter surface (`surface-dp*`).
- Cards lie on the page: a `divider` hairline and no shadow. The `elevated` card is for one that floats above other content.
- Bars and colour regions are flush with the page: app bars, bottom navigation and blocks of colour such as card media cast no shadow.
- Filled controls (solid buttons, solid icon buttons, FABs) cast a shadow in a darker shade of their own fill (`shadow-fill-*`): dark blue under a primary button, dark red under the FAB.
- Colour is functional: `primary` for key actions and selection, `fab` for the floating action button, `secondary` for accents and selection controls, `error` for errors. Everything else is neutral.
- Motion explains a change of state; it is quick and never decorative.
- Everything aligns to the 8dp grid; small elements and type baselines to 4dp.

## Content

- Sentence case for titles, labels and messages ("Discard draft?"). Button labels are sentence case too. Overlines are rendered in caps by their type style; write them in sentence case in code.
- Button labels are verbs that name the result: "Save", "Discard", "Undo". Avoid "OK" and "Yes/No".
- Address the user as "you"; keep messages short and specific ("Photo archived", not "Success!"). No emoji.

## Colour

- Page background `background`; containers `surface`, raised per their elevation with the matching `surface-dpNN` token (identical white in light theme, progressively lighter grey in dark).
- Text is ink at an emphasis: `text-high` for primary text, `text-medium` for secondary text and inactive icons, `text-disabled` for disabled states. Never set text in pure `on-surface`.
- Buttons, icon buttons and switches are black and white by default: `default-fill` is `neutral-950` in light theme and `neutral-50` in dark, with `on-default-fill` on it. `inverse-fill` is the reverse, for a button on a coloured or dark ground. Blue is a choice, `color="theme"`.
- Text and icons on a fill use its `on-` token: `on-default-fill`, `on-inverse-fill`, `on-primary-fill`, `on-fab`, `on-secondary`, `on-error`, `on-error-fill`, `on-info-fill`, `on-warning-fill`.
- The brand colours are blue, red and indigo. Controls with `color="theme"` use `primary-fill`, the palette's `blue-600`, with white text (`on-primary-fill`) in both themes; `primary` is the same hue as text, outlines and selection, at `blue-750` in light theme so it reads on white; `fab` is `red-600` with a white icon (`on-fab`) in both themes, used only for the floating action button; `secondary` is indigo: `indigo-800`, the natural step of the family, with white `on-secondary` (Lc 89) in light theme, and `indigo-300` with black `on-secondary` (Lc 75) in dark, where `indigo-800` would be Lc 18 on the background.
- `fab` is red but is not an error colour: errors use `error`, and the FAB is never used for destructive actions. A solid danger button is `error-fill`, the same `red-600`, so never place one beside a FAB.
- Status has two more roles, each with a fill: `info` (sky) and `warning` (amber), used by Alert, IconButton and Text. As ink they are step 750 in light theme and 300 in dark (Lc 79 and Lc 74). `info-fill` is `sky-600` with white text (Lc 67); `warning-fill` is `amber-300`, a light colour, with black text. Status colour never stands alone: pair it with an icon and words.
- `secondary` reads as text as well as a fill: Lc 83 on white, and Lc 73 on the dark background. It sits close to `primary` in hue, so use it for a different kind of thing (the checked checkbox, a selection mark), not for a second button beside a primary one.
- A fill takes its hue at the natural step, the step nearest the hue's most vivid colour: blue 600, red 600, cobalt 750. The step differs by hue, so do not carry one step number across hues.
- Hairlines and the borders of cards, outline buttons and outline chips are `divider`; text fields use `outline`.
- Coloured fills stay saturated in dark theme: solid theme and danger buttons and FABs keep `blue-600` and `red-600` with white text. Colour used as text or lines is lightened so it reads on dark surfaces: `primary` becomes `blue-300` (Lc 73 on `background`) and `error` `red-300` (Lc 73).
- Interaction is shown with state layers: `on-surface` (or the fill's `on-` token on fills) at `state-hover`, `state-focus`, `state-pressed`, `state-selected`, `state-dragged`.

## Euclid palette

The Euclid palette ships as tokens, `--<family>-<step>`: families `red`, `orange`, `amber`, `yellow`, `chartreuse`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `cobalt`, `indigo`, `iris`, `violet`, `purple`, `fuchsia`, `pink`, `rose`, `slate`, `gray`, `zinc`, `neutral`, `stone`; steps `50` to `950` by 50; plus `black` and `white`. Values are `oklch()` and the same in both themes. Every family has the same luminance at a step, so contrast is the same across a row. `chartreuse`, `cobalt` and `iris` are Euclid's own; the other names match Tailwind's but the values do not: Euclid is lighter at most steps. `blue` and `indigo` also have different hues from Tailwind's: Tailwind's blue is `cobalt`, and its indigo falls between `indigo` and `iris`. Each tinted neutral has the hue of a saturated family, so the two go together: `slate` with `cobalt`, `gray` with `indigo`, `zinc` with `iris` and `stone` with `orange`. `neutral` has no tint.

- Each family has a natural step, where the hue is at its fullest; the token's note marks it. Use it when a colour stands for the hue itself: a fill, a chart series, a category. Check its text colour, because natural steps run from light (`yellow-200`) to dark (`indigo-800`).
- Use the palette for things the semantic roles do not cover: chart series, illustration, category tags, avatars, and and other steps of the status hues (`amber-*` for warnings, `sky-*` for information) beyond the `warning` and `info` roles.
- Never use a palette step in place of a semantic role: buttons, surfaces, text, dividers and errors stay on `primary`, `surface-*`, `text-*`, `divider` and `error`, so the dark theme keeps working.
- Palette steps do not change with the theme. On a dark surface pick a different step (a 300–400 instead of a 600–700) or pair the step with its own fill.
- Each token's note gives its contrast as text on white and on #121212, and of white text on it. As text on white, every family is Lc 60 or more at 600 and darker and Lc 75 or more at 750 and darker. On #121212, every family is Lc 60 or more at 400 and lighter.
- Tinted chips and tags: a 100 fill with 800 text in light theme; a 900 or 950 fill with 200 text in dark.

## Type

One family, the system UI font (`--font-sans`: `system-ui`, then Segoe UI, Roboto, Helvetica Neue, Arial), in the thirteen-style Material scale: `headline1`–`headline6`, `subtitle1`, `subtitle2`, `body1`, `body2`, `button`, `caption`, `overline`.

- Body copy `body1`; dense UI and secondary lines `body2`; helper text `caption`.
- App bar, card and dialog titles `headline6`.
- `button` is sentence case at 0.1px tracking. `overline` is uppercase with wide tracking (1.5px); apply `text-transform: uppercase`.
- Use Light (300) only at `headline1` and `headline2` sizes. Some system fonts have no Light weight and render these at Regular; that is acceptable.
- No web font is loaded for text: do not add Roboto or another family on top of the stack.

## Shape and elevation

- Small components (buttons, text fields, snackbars) `shape-small`, 6px; medium (cards, dialogs, menus) `shape-medium`, 8px; large (sheets, drawers, app bars) `shape-none`. Chips `shape-chip`, FABs `shape-full`.
- Corners are continuous. Every rounded rectangle keeps its radius token but is drawn with a continuous-curvature corner through CSS `corner-shape` (radius × `squircle-scale`, `squircle-shape`), falling back to a plain rounded rect where unsupported. The components do this already; on your own elements add `.rounded-continuous` and set `--squircle-radius` to the radius token (default `shape-squircle`, 24px). `.rounded-squircle` gives a softer corner and `.squircle-icon` the 26% icon mask; see [Squircle](components/Squircle.md). Pills and circles (`shape-chip`, `shape-full`) stay round.
- Resting elevations of floating sheets, with neutral shadows: elevated card 1, snackbar 6, menu 8, drawer 16, dialog 24.
- Bars are flush. An app bar is 56px tall with no shadow: in light theme it is `primary-fill` with `on-primary-fill` text and icons, and the fill alone separates it from the content; in dark theme it is `surface-dp04` with `text-high`. Bottom navigation is `surface-dp08`. A bar in a surface colour has a 1px `divider` hairline on its content edge, so it stays distinct when content scrolls under it; a bar in a colour fill has none. There is no app bar component yet: build it from these rules.
- Colour regions (card media, a coloured header inside a sheet) have no shadow of their own.
- Filled controls use the fill shadows. Solid button and solid icon button: `shadow-fill-2` at rest, `shadow-fill-4` hovered or focused, `shadow-fill-8` pressed. FAB: `shadow-fill-6`, `shadow-fill-8`, `shadow-fill-12`. Each is two layers of a darker shade of the control's own fill (`--q-fill` with 25% black, `shadow-fill-shade`), mixed with transparent at `shadow-fill-key` and `shadow-fill-ambient`: 28% and 44% in light theme, 14% and 22% in dark theme, where a stronger tint reads as a glow. Disabled controls have no shadow; plain, outline and borderless buttons are flat. On your own filled element add the class `shadow-fill`, set `--q-fill` to its background and use `box-shadow: var(--shadow-fill-2)`. Browsers without `color-mix()` get the neutral shadows.

## Layout

- Spacing steps: `space-4`, `space-8`, `space-12`, `space-16`, `space-24`, `space-32`, `space-48`, `space-64`.
- Screen margins and gutters: 16dp on phones, 24dp on tablets and desktop.
- Touch targets are at least 48 × 48dp (`space-48`), even when the visible control is smaller.

## Motion

Motion values are not tokens here; use these:

- Standard easing `cubic-bezier(0.4, 0, 0.2, 1)` for movement within the screen; deceleration `cubic-bezier(0, 0, 0.2, 1)` for elements entering; acceleration `cubic-bezier(0.4, 0, 1, 1)` for elements leaving; sharp `cubic-bezier(0.4, 0, 0.6, 1)` for elements that may return.
- Durations: 100–150ms for small changes (selection controls, ripples), 200–250ms for entering and exiting components, up to 300ms for full-screen transitions on mobile.

## Iconography

Material Symbols, Outlined style, loaded as a variable ligature web font (`--font-icons`) and rendered with the `Icon` component (`name="favorite"`). Use only the Outlined style; do not mix in Rounded or Sharp symbols or the older Material Icons font.

- Names are the snake_case symbol names from the Material Symbols catalogue, Outlined style.
- Size: 24px by default, 18px inside buttons and chips, 36–48px for emphasis. The optical-size axis follows the size.
- Fill: outlined (`FILL` 0) at rest; the filled form (`filled`, `FILL` 1) marks the active or selected state of the same symbol, as on the current bottom-navigation item.
- Weight 300 (`icon-weight`) at every size and grade 0; dark theme lowers grade to -25 so light strokes do not look heavier on dark surfaces. Do not go below 300: at 200 the 18px icons in buttons and chips, and disabled icons, are too faint.
- Colour icons with `text-medium` when inactive, `primary` when active, `text-disabled` when disabled; on fills use the matching `on-` token.

No logo ships with this system yet; set the name Quantum in plain type.

## Components

Components are React modules exported from `@arfct/quantum` and need React 18 or later: `Icon`, `Spinner`, `Text`, `Title`, `Button`, `IconButton`, `Interactive`, `Fab`, `Card`, `Alert`, `TextField`, `Select`, `Chip`, `Checkbox`, `Switch`, `SegmentedControl`, `BottomNavigation`, `Tooltip`, `Dialog`, `DropdownMenu`, `ContextMenu`, `ScrollArea`, `Snackbar`, `ThemeProvider`. `@arfct/quantum/quantum.css` loads Material Symbols Outlined and styles every component with the tokens; class names are prefixed `q-` (icon axes are the `--q-icon-*` custom properties).

- Property names are shared. `variant` is emphasis: `solid`, `outline`, `borderless`, `plain`. `color` is meaning: `default`, `inverse` (Button only), `theme`, `info`, `warning`, `danger`. `size` is `xs`, `sm`, `md`, `lg`, with `md` the default; `shape` is `square` or `round`. An icon is named with `iconName`. A change is reported by `onCheckedChange` or `onValueChange`.
- At most one solid Button per surface and one Fab per screen.
- Dialog actions and card actions are plain Buttons.
- Sizes below `md` are for dense layouts on a pointer device. A control reached by touch has a target of at least 48px: use the default or `lg` size, or leave space around it.
- Menus and selects share one sheet: the same translucent surface, 44px rows, icon and check column, highlight and motion. A tooltip is `snackbar-surface`.
- Popups (dialogs, menus, selects, tooltips) are drawn at the end of `<body>` and copy `data-theme` from their trigger.
- Every control with a text label centres it on its capitals with the `q-label` class.
- Under `prefers-reduced-motion` transitions are removed and spinners slow to a steady turn. Under `forced-colors` controls keep a system-colour edge and state is not carried by fill alone.

## Accessibility

- Contrast is measured with APCA and given as Lc. Text and icons that carry meaning are Lc 60 or more; aim for Lc 75 for body text. Disabled text and decoration are exempt. APCA is not the WCAG 2 measure: a product that has to conform to WCAG 2 checks its ratios separately.
- `text-high`, `text-medium`, `primary` and `error` are Lc 60 or more on `background` and every `surface-dpNN` in both themes.
- Keyboard focus: the Material focus overlay (`state-focus`, 12%) plus a solid 2px `primary` outline offset 2px on `:focus-visible`. That outline is an addition to Classic Material Design, which relies on the overlay alone; it is Lc 78 on `surface` in light theme and Lc 73 in dark.
- Errors are stated in helper text, not only by colour. Toggled chips set `aria-pressed`; switches use `role="switch"`; the active navigation item sets `aria-current`.
