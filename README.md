# Quantum

Artifact's design system. Quantum is inspired by Classic Material Design and named after Material's original codename, Quantum Paper. It takes Classic Material Design's colour roles, elevation and 8dp grid, uses a blue primary, red floating action buttons and an indigo accent, and changes four things: text is set in the platform's system UI font, icons are Material Symbols Outlined, the Euclid palette ships as tokens, and rounded rectangles are drawn with squircle corners.

The rules for using it are in [docs/brand-book.md](docs/brand-book.md); each component has guidelines in [docs/components](docs/components).

## Install

```sh
npm install @arfct/quantum
```

React 18 or later is a peer dependency.

## Use

```tsx
import '@arfct/quantum/quantum.css';
import { Button, Card, TextField } from '@arfct/quantum';

export function Example() {
  return (
    <Card title="Sign in" actions={<Button>Continue</Button>}>
      <TextField label="Email" type="email" />
    </Card>
  );
}
```

`quantum.css` contains the tokens and the component styles, and loads the Material Symbols Outlined web font. Set `data-theme="dark"` on `<html>` (or any ancestor) for the dark theme; the default is light.

### Components

| Kind | Components |
| --- | --- |
| Actions | `Button`, `IconButton`, `Fab`, `Interactive` |
| Inputs | `TextField`, `Select`, `Checkbox`, `Switch`, `Chip`, `SegmentedControl` |
| Overlays | `Dialog`, `DropdownMenu`, `ContextMenu`, `Tooltip`, `Snackbar` |
| Content | `Card`, `Alert`, `ScrollArea`, `Text`, `Title`, `Icon`, `Spinner` |
| Navigation and theme | `BottomNavigation`, `ThemeProvider` |

The components share one set of property names: `variant` (`solid`, `outline`, `borderless`, `plain`), `color` (`default`, `theme`, `info`, `warning`, `danger`), `size` (`xs`, `sm`, `md`, `lg`), `shape` (`square`, `round`), `loading`, `iconName`, and `onCheckedChange` or `onValueChange` for changes. Dialog, Select, Tooltip and the menus are composed from parts (`DialogTrigger`, `DialogContent`, and so on), and a trigger takes `render` to name the element it draws:

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename project</DialogTitle>
    </DialogHeader>
    <DialogBody>
      <TextField label="Name" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="plain" />}>Cancel</DialogClose>
      <Button>Rename</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Every component forwards its ref and passes attributes it does not name through to its underlying element. For `TextField` that element is the `<input>`, for `Checkbox` and `Switch` the element with the role, and for `Chip` its `<button>`; their `className` and `style` go to the outer wrapper. Dialogs, menus, selects and tooltips are built on [Base UI](https://base-ui.com) (`@base-ui/react`, the one runtime dependency). They are drawn at the end of `<body>` and copy `data-theme` from their trigger. `ThemeProvider` keeps a light, dark or system choice and sets `data-theme` on `<html>`; it is optional.

Coming from 1.x, see [docs/migrating-to-2.md](docs/migrating-to-2.md).

### Stylesheets

| Import | Contents |
| --- | --- |
| `@arfct/quantum/quantum.css` | Icon font import, tokens and component styles. Use this one unless you need them apart. |
| `@arfct/quantum/tokens.css` | Tokens only: colour, shadow, spacing, radius, opacity, icon weight and squircle custom properties per theme, and a class per type style (`.headline1` … `.overline`). |
| `@arfct/quantum/components.css` | Component styles only (`q-` classes and the corner presets `.rounded-continuous`, `.rounded-squircle` and `.squircle-icon`); needs `tokens.css`. |
| `@arfct/quantum/tailwind.css` | A Tailwind CSS v4 `@theme` mapping the tokens to utilities, plus the corner preset utilities. |
| `@arfct/quantum/tokens.json` | The token source, for tools. |

### With Tailwind CSS v4

```css
@import "@arfct/quantum/quantum.css";
@import "tailwindcss";
@import "@arfct/quantum/tailwind.css";
```

Import `quantum.css` before `tailwindcss`: it starts with the Material Symbols `@import`, which a stylesheet only honours ahead of every other rule. Imported after `tailwindcss`, the icon font is dropped. Quantum's styles are unlayered, so they still take precedence over Tailwind's layered base styles.

This adds utilities such as `bg-primary-fill`, `text-on-primary-fill`, `text-primary`, `bg-fab`, `bg-surface-dp08`, `text-text-medium`, `border-divider`, `rounded-small`, `rounded-medium`, `rounded-chip`, `shadow-dp2` … `shadow-dp24`, `shadow-fill-2` … `shadow-fill-12` (a darker shade of `--q-fill` on the element), `font-sans`, `font-icons` and `text-headline1` … `text-overline`. The semantic colours resolve through the runtime custom properties, so they follow `data-theme`. The palette is mapped as well, so `bg-red-500` and the rest take Euclid's values in place of Tailwind's, and the steps in between (`bg-cobalt-750`) and `chartreuse` are added. Its default spacing scale is 4px per step, so `p-4` equals `space-16`.

Tailwind's `rounded-*` utilities draw plain circular corners. For the component corner on your own elements use `rounded-continuous-<value>` (`rounded-continuous-medium`, `rounded-continuous-[20px]`); `rounded-squircle-<value>` draws a softer corner and `squircle-icon` the 26% icon mask. Outside Tailwind the same presets are the classes `.rounded-continuous`, `.rounded-squircle` and `.squircle-icon`, sized with `--squircle-radius`. See [docs/components/Squircle.md](docs/components/Squircle.md).

## Develop

Development needs Node 22.22, 24.15 or 26 and later (jsdom requires it); the published package supports Node 20.

```sh
npm install
npm run dev        # the catalog: every component and its variants, with a theme switch
npm run typecheck
npm run build      # dist/: tokens.css, tailwind.css, tokens.json, components.css, quantum.css, index.js, index.cjs, index.d.ts, index.d.cts
npm test           # Vitest and Testing Library, in jsdom
npm run check      # typecheck and build; CI runs this and npm test
```

To build the catalog as a static folder that can be served from any path:

```sh
npx vite build examples --base ./ --outDir ../catalog
```

### Layout

```
tokens/tokens.json        the token source of truth
scripts/build-tokens.mjs  tokens.json → dist/tokens.css, dist/tailwind.css, dist/tokens.json
scripts/build-styles.mjs  dist/tokens.css + src/styles/quantum.css → dist/quantum.css
src/components/           React components (one file each)
src/styles/quantum.css    component styles
docs/                     brand book and component guidelines
examples/                 the catalog, a Vite page used by npm run dev
palette/                  palette spec, generated palette and the explorer page (npm run palette)
scripts/palette/          colour maths, palette generator, evaluator and explorer build
test/                     component tests (npm test)
```

### Palette tools

`scripts/palette/` holds the tools for the colour palette, Euclid, which ships as the palette tokens. Everything is derived in OKLCH from `palette/spec.json`: a lightness ladder shared by every family (equal APCA contrast steps between a top and a bottom, the mean of the ramps against white and against black, carried on to black past the 850); each family's hue from Tailwind's 500, bent as the ramp leaves it by a smooth function of hue (a four-harmonic Fourier series fitted at build time to Tailwind's measured drift: toward red or blue when shading, toward yellow-green or pink when tinting); relative saturation as one bell over the ladder (chroma as a share of the Display P3 maximum, fitted to Tailwind's mean) times a light and a dark number per family, capped near white so no hue outruns its neighbours; each chromatic step moved to the OKLab L whose luminance equals the neutral's on that row, so APCA contrast is uniform across a row; and the three anchors (Byrne's red, yellow and blue), each of which sets its family's hue and chroma so the ramp passes through the anchor. A family can hold or scale either side of the bend, move its pivot, and scale its chroma toward the dark end; the spec's `note` field describes every key. `palette/reference/radix-drift.json` holds the Radix measurements the explorer plots, and `palette/reference/tailwind.json` the Tailwind v4.1 palette the generator is fitted to. Hex and `display-p3` values are gamut-mapped from the OKLCH reference; each family's natural step is the one nearest its gamut cusp.

```sh
npm run palette            # spec.json → palette/euclid-palette.json, euclid-palette.css, euclid-tailwind.css, explorer.html
npm run palette:tokens     # copy the generated palette into tokens/tokens.json; then check the semantic roles' contrast
npm run palette:evaluate   # lightness spread, APCA text contrast and gamut per step; --base for Tailwind
```

`palette/explorer.html` is a self-contained page that shows Tailwind and Euclid side by side, with APCA (Lc) contrast for the chosen text on every step, a lightness-by-step chart with each hue's cusp, and the spec editable in place. Copy the spec out of it into `palette/spec.json` and run `npm run palette` to bring a change into the repo. `palette/euclid-tailwind.css` is the palette as a Tailwind CSS v4 `@theme`: import it after `tailwindcss` and `bg-red-500` and the rest resolve to the Euclid values, hex where the browser has no `oklch()` and OKLCH where it does. `scripts/palette/color.mjs` has the conversions (sRGB, Display P3, OKLab/OKLCH), CSS Color 4 gamut mapping, APCA, dominant wavelength and the hue-sector designations.

### Changing tokens

Edit `tokens/tokens.json`, then run `npm run build`. Never edit the files in `dist/`. Every token carries a `usage` note; keep it current, including the contrast figures for text colours.

## Design system

The source design system lives as a Design System artifact in Claude. This repo was exported from it and is now the source of truth; to update the artifact, re-sync it from this repo rather than editing both.

## License

MIT. See [LICENSE](LICENSE).
