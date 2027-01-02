# Changelog

All notable changes to `@arfct/quantum` are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - Unreleased

First release.

### Added

- Tokens from `tokens/tokens.json`: Classic Material Design colour roles for light and dark themes, with a blue primary (`blue-600` with white text on filled controls in both themes, through `primary-fill`; `blue-750` as text and lines, `blue-300` in dark), red floating action buttons (`fab`: `red-600` with a white icon in both themes) and a chartreuse accent (Lime A400 from the original Material Design palette), the Euclid palette (25 families, 19 steps; `cobalt` has the hue of Tailwind's blue; `iris` sits between `indigo` and `violet`; `blue` sits between `sky` and `cobalt`, and `indigo` between `cobalt` and `iris`), contrast set by APCA, spacing, radius (`shape-small` 6px, `shape-medium` 8px), neutral elevation shadows for floating sheets, fill shadows for contained buttons and FABs (`shadow-fill-2` … `shadow-fill-12`, a darker shade of the control's own fill, `--q-fill` with 25% black; 28% and 44% of the fill in light theme, 14% and 22% in dark), the icon weight (`icon-weight`, 300), state opacities, squircle corner settings and the thirteen-style type scale in the system UI font.
- Stylesheets: `quantum.css` (icon font, tokens and components), `tokens.css`, `components.css`, a Tailwind CSS v4 theme in `tailwind.css`, and `tokens.json`.
- React components: `Icon`, `Button`, `Fab`, `Card`, `TextField`, `Chip`, `Checkbox`, `Switch`, `SegmentedControl`, `BottomNavigation`, `Dialog`, `Menu`, `ContextMenu` and `Snackbar`. Each forwards its ref and passes unnamed HTML attributes through to its underlying element.
- Continuous corners through CSS `corner-shape` on every component, and the arfct/squircle corner presets for other elements: `.rounded-continuous`, `.rounded-squircle` (a softer corner) and `.squircle-icon` (the 26% icon mask), also as Tailwind utilities in `tailwind.css`.
- Material Symbols Outlined icons, loaded as a web font, at weight 300.
- Bars and colour regions are flush: `BottomNavigation` has no shadow and a `divider` hairline on its top edge, card media has no shadow, and the brand book gives the app bar no elevation. Contained buttons and FABs cast a shadow in a darker shade of their fill; disabled ones, including a disabled `Fab`, have none.
- Cards are flat with a `divider` border; `elevated` gives a card a shadow. Text fields have a full border in both variants. Buttons are 36px tall with sentence-case labels. The switch is a 54 × 24px pill, `primary-fill` when on, with a white pill thumb. `SegmentedControl` takes the place of tabs, as links or as a radio group.
- A modal `Dialog` moves focus into itself when it opens, closes on Escape, and returns focus when it closes. When its content is taller than the window, the content scrolls and the title and actions stay visible.
- `Menu` and `ContextMenu`, built on Base UI (`@base-ui/react`, the first runtime dependency), with icons, links, checkbox and radio items, groups, and a `Submenu` that opens over its own row.
- The brand book and per-component guidelines in `docs/`.
