# Changelog

All notable changes to `@arfct/quantum` are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.0.0] - Unreleased

The property names, composition and components of Justin's UI toolkit come into Quantum, in Quantum's own code, colours and tokens. Old names have no aliases. [docs/migrating-to-2.md](docs/migrating-to-2.md) lists every change.

### Added

- `IconButton` (variants, status colours, sizes, loading, and a tooltip that also names it), `Interactive`, `Alert` (default, info, warning, danger; dismissible; clickable), `Select` with item descriptions and a label, helper text and error like TextField, `Tooltip`, `ScrollArea` with stay-at-bottom and a return button, `Spinner`, `Text`, `Title`, and `ThemeProvider` with `useTheme` (light, dark or system, stored).
- Button: `color`, `size` (`xs` to `lg`), `shape`, `href` and `external`, `loading` and `loadingText`, `render`, the `borderless` variant, and icons on either side as children.
- Switch: `variant` (`solid`, `outline`) and `size` (`sm`, `md`, `lg`). Checkbox: `indeterminate`. Chip: `onRemove`, `hideRemove`, `removeLabel`. Icon: `spin` and any pixel `size`.
- Dialog: a trigger part, a close button, a description, enter and exit motion, and stacking: a dialog opened from another lays over it while the one beneath recedes. `useCloseAllDialogs()` closes the stack.
- Menus: `description` and `inset` on rows, `DropdownMenuShortcut`, `DropdownMenuLabel`, `external` links.
- Colour tokens `error-fill`, `info`, `info-fill`, `warning`, `warning-fill` and their `on-` tokens.
- The catalog in `examples/`: every component with its variants, sizes and states in labelled rows, the foundations, and a sample screen. It builds as a static folder.

### Changed (breaking)

- Button: `variant` is `solid`, `outline`, `borderless` or `plain` (was `contained`, `outlined`, `text`), and the default is `solid` (was `text`). The `icon` prop is gone; pass an `Icon` as a child.
- Dialog is composed from `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogTrigger` and `DialogClose`. `title`, `actions`, `onClose` and `contained` are gone; `onOpenChange` reports closing. It is drawn in a portal and has a close button unless `hideClose` is set.
- `Menu` is `DropdownMenu` with `DropdownMenuTrigger` and `DropdownMenuContent`; `ContextMenu` takes `ContextMenuTrigger` and `ContextMenuContent`; `Submenu` is `DropdownMenuSub`, `DropdownMenuSubTrigger` and `DropdownMenuSubContent`; a group's `label` is a `DropdownMenuLabel`. `icon` is `iconName`, `destructive` is `color="danger"`, and `onChange` is `onCheckedChange` or `onValueChange`. A checkbox item closes the menu unless `keepOpenOnSelect` is set.
- Checkbox and Switch are built on Base UI: `onChange` is `onCheckedChange`, and the ref is the element with the role, not an `<input>`. `ToggleProps` is removed.
- Chip: `selected` is `toggled`, `icon` is `iconName`, `outlined` is `variant="outline"`. The root is a `<span>` around the chip's button, and `className` and `style` go to it.
- Fab: `icon` is `iconName`, `label` is the children, `mini` is `size="sm"`. Card: `elevated` is `variant="elevated"`. TextField: `outlined` is `outline`. Icon: `fill` is `filled`.
- SegmentedControl and BottomNavigation: `onChange` is `onValueChange`; BottomNavigation items take `iconName`.
- Class names follow: `q-btn--solid`, `q-btn--outline`, `q-chip--toggled`, `q-chip--outline`, `q-field--outline`, `q-fab--sm`, `q-dialog__body`, `q-dialog__footer`, `q-menu__item--danger`.
- The accent is indigo. `secondary` is `indigo-800` in light theme with white `on-secondary` (Lc 89), and `indigo-300` in dark with black (Lc 75); it was `#c6ff00` with black in both. `secondary-variant` is `indigo-900` in light and `indigo-400` in dark. The checked checkbox is the visible change. Anything drawn on `secondary` in a hard-coded dark colour needs `on-secondary`. The `chartreuse` and `lime` palette families stay.
- `@base-ui/react` is used by most interactive components, not only the menus.

### Removed

- The before and after comparison in the examples (`before.css`) and the old gallery.

## [1.0.0] - Unreleased

First release.

### Added

- Tokens from `tokens/tokens.json`: Classic Material Design colour roles for light and dark themes, with a blue primary (`blue-600` with white text on filled controls in both themes, through `primary-fill`; `blue-750` as text and lines, `blue-300` in dark), red floating action buttons (`fab`: `red-600` with a white icon in both themes) and an accent role, `secondary` (indigo since 2.0.0), the Euclid palette (25 families, 19 steps; `cobalt` has the hue of Tailwind's blue; `iris` sits between `indigo` and `violet`; `blue` sits between `sky` and `cobalt`, and `indigo` between `cobalt` and `iris`), contrast set by APCA, spacing, radius (`shape-small` 6px, `shape-medium` 8px), neutral elevation shadows for floating sheets, fill shadows for contained buttons and FABs (`shadow-fill-2` … `shadow-fill-12`, a darker shade of the control's own fill, `--q-fill` with 25% black; 28% and 44% of the fill in light theme, 14% and 22% in dark), the icon weight (`icon-weight`, 300), state opacities, squircle corner settings and the thirteen-style type scale in the system UI font.
- Stylesheets: `quantum.css` (icon font, tokens and components), `tokens.css`, `components.css`, a Tailwind CSS v4 theme in `tailwind.css`, and `tokens.json`.
- React components: `Icon`, `Button`, `Fab`, `Card`, `TextField`, `Chip`, `Checkbox`, `Switch`, `SegmentedControl`, `BottomNavigation`, `Dialog`, `Menu`, `ContextMenu` and `Snackbar`. Each forwards its ref and passes unnamed HTML attributes through to its underlying element.
- Continuous corners through CSS `corner-shape` on every component, and the arfct/squircle corner presets for other elements: `.rounded-continuous`, `.rounded-squircle` (a softer corner) and `.squircle-icon` (the 26% icon mask), also as Tailwind utilities in `tailwind.css`.
- Material Symbols Outlined icons, loaded as a web font, at weight 300.
- Bars and colour regions are flush: `BottomNavigation` has no shadow and a `divider` hairline on its top edge, card media has no shadow, and the brand book gives the app bar no elevation. Contained buttons and FABs cast a shadow in a darker shade of their fill; disabled ones, including a disabled `Fab`, have none.
- Cards are flat with a `divider` border; `elevated` gives a card a shadow. Text fields have a full border in both variants. Buttons are 36px tall with sentence-case labels. The switch is a 54 × 24px pill, `primary-fill` when on, with a white pill thumb. `SegmentedControl` takes the place of tabs, as links or as a radio group.
- A modal `Dialog` moves focus into itself when it opens, closes on Escape, and returns focus when it closes. When its content is taller than the window, the content scrolls and the title and actions stay visible.
- `Menu` and `ContextMenu`, built on Base UI (`@base-ui/react`, the first runtime dependency), with icons, links, checkbox and radio items, groups, and a `Submenu` that opens over its own row.
- The brand book and per-component guidelines in `docs/`.
