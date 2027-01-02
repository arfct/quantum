# Migrating to Quantum 2

Quantum 2 takes the property names of Justin's UI toolkit across the whole library: `variant`, `color`, `size`, `shape`, `loading`, `iconName`, `toggled`, `onCheckedChange`, `onValueChange`, `render`, and composed parts for Dialog, Select, Tooltip and the menus. There are no aliases for the old names. The look, colours and tokens are the same except where a row below says otherwise.

## Vocabulary

| Idea | 1.x | 2.0 |
| --- | --- | --- |
| Emphasis | `text`, `outlined`, `contained`; `outlined`, `elevated` booleans | `variant`: `plain`, `outline`, `borderless`, `solid` (and `elevated`, `filled` where they apply) |
| Colour | `destructive` | `color`: `default`, `theme`, `info`, `warning`, `danger` |
| Size | `mini` | `size`: `xs`, `sm`, `md`, `lg` |
| Icon by name | `icon` | `iconName` |
| On or off | `selected`, `fill` | `toggled`, `filled` |
| Change handlers | `onChange(value)` | `onCheckedChange(checked, details)`, `onValueChange(value, details)` |
| Another element | | `render={<a />}` on triggers, Button, Text, Title, Interactive |

## Button

| 1.x | 2.0 |
| --- | --- |
| `variant` default `text` | `variant` default **`solid`**. A bare `<Button>` was a text button and is now a filled one: add `variant="plain"` to every button that had no variant |
| `variant="text"` | `variant="plain"` |
| `variant="outlined"` | `variant="outline"` |
| `variant="contained"` | `variant="solid"`, or leave it out |
| `icon="add"` | a child: `<Button><Icon name="add" />Add item</Button>`. An icon after the text is a trailing icon |
| | new: `color` (`default`, `inverse`, `theme`, `danger`), `size` (`xs` 24, `sm` 32, `md` 36, `lg` 44), `shape` (`square`, `round`), `href`, `external`, `loading`, `loadingText`, `render`, `focusableWhenDisabled` |
| ref is `HTMLButtonElement` | ref is `HTMLElement`: the `<button>`, or the `<a>` with `href` |
| classes `q-btn--contained`, `q-btn--outlined`, `q-btn--text` | `q-btn--solid`, `q-btn--outline`, `q-btn--plain`; every button also has `q-btn--md` or another size class |

Look: at the default size a button is as it was (36px, 6px corners, blue). A disabled button now also carries `data-disabled`. Text children are wrapped in `q-label` one string at a time, so an icon can sit on either side.

## Icon

| 1.x | 2.0 |
| --- | --- |
| `fill` | `filled` |
| `size`: 18, 20, 24, 36, 40 or 48 | `size`: any number of pixels |
| | new: `spin` |

## Fab

| 1.x | 2.0 |
| --- | --- |
| `icon` | `iconName` |
| `label="Navigate"` | children: `<Fab iconName="navigation">Navigate</Fab>` |
| `mini` | `size="sm"` (default `md`) |
| class `q-fab--mini` | `q-fab--sm` |

## Card

| 1.x | 2.0 |
| --- | --- |
| `elevated` | `variant="elevated"` (default `outline`) |

## TextField

| 1.x | 2.0 |
| --- | --- |
| `variant="outlined"` | `variant="outline"` |
| class `q-field--outlined` | `q-field--outline` |

`filled` is still the default and the look is the same.

## Chip

| 1.x | 2.0 |
| --- | --- |
| `selected` | `toggled` |
| `icon` | `iconName` |
| `outlined` | `variant="outline"` (default `solid`) |
| `filter` | the same |
| | new: `onRemove`, `hideRemove`, `removeLabel` |
| the root element was the `<button class="q-chip">` | the root is a `<span class="q-chip">` holding the `<button class="q-chip__action">` and, with `onRemove`, a remove button. The ref and other attributes still go to the button; **`className` and `style` now go to the root span** |
| classes `q-chip--selected`, `q-chip--outlined` | `q-chip--toggled`, `q-chip--outline` |

## Checkbox and Switch

Both are built on Base UI now. `ToggleProps` is gone; use `CheckboxProps` and `SwitchProps`.

| 1.x | 2.0 |
| --- | --- |
| `onChange(checked, event)` | `onCheckedChange(checked, eventDetails)`; the DOM event is `eventDetails.event` |
| ref is the `<input>` | ref is the element with `role="checkbox"` or `role="switch"` (a `<span>`). A hidden `<input>` still carries `name` and `value` in a form |
| other attributes go to the `<input>` | they go to the role element. `id` and `aria-*` work as before; input-only attributes such as `form` or `autoComplete` do not apply |
| | Checkbox, new: `indeterminate`, `readOnly`, `required` |
| | Switch, new: `variant` (`solid`, `outline`), `color` (`default`, `theme`), `size` (`sm`, `md`, `lg`), `readOnly`, `required` |
| selectors `.q-switch input:checked`, `.q-switch__wrap` | state is on `[data-checked]` and `[data-unchecked]` of `.q-switch__track` and the checkbox's `.q-control__ripple`; `q-switch__wrap` is gone |

Look: the same at the default size. Tests that query `getByRole('checkbox')` or `getByRole('switch')` and use `toBeChecked()` still work.

## SegmentedControl

| 1.x | 2.0 |
| --- | --- |
| `onChange(index, event)` | `onValueChange(index, event)` |

## BottomNavigation

| 1.x | 2.0 |
| --- | --- |
| `items: { icon, label }[]` | `items: { iconName, label }[]` |
| `onChange(index)` | `onValueChange(index)` |

## Dialog

The single component with `title` and `actions` props is now a set of parts on Base UI.

```tsx
// 1.x
<Dialog open={open} onClose={() => setOpen(false)} title="Discard draft?" actions={<><Button onClick={cancel}>Cancel</Button><Button onClick={discard}>Discard</Button></>}>
  Your changes will be lost.
</Dialog>

// 2.0
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Discard draft?</DialogTitle>
    </DialogHeader>
    <DialogBody>Your changes will be lost.</DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="plain" />}>Cancel</DialogClose>
      <Button variant="plain" onClick={discard}>Discard</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

| 1.x | 2.0 |
| --- | --- |
| `open` | `open`, or leave it out and use `DialogTrigger` |
| `onClose()` | `onOpenChange(open, eventDetails)` |
| `title` | `<DialogTitle>` inside `<DialogHeader>`; `<DialogDescription>` for a line under it |
| children | `<DialogBody>` |
| `actions` | `<DialogFooter>` |
| `role="alertdialog"` on Dialog | `role="alertdialog"` on `DialogContent`, with `disablePointerDismissal` on `Dialog` |
| `contained` (drawn in flow) | removed, with no replacement |
| `className`, ref and attributes on Dialog | on `DialogContent` |
| classes `q-dialog__content`, `q-dialog__actions`, `q-scrim--contained` | `q-dialog__body`, `q-dialog__footer`; also `q-dialog__header`, `q-dialog__description`, `q-dialog__close` |

Behaviour and look that changed:

- A dialog now has a close button in its top corner. Pass `hideClose` to `DialogContent` for the 1.x look.
- It is drawn in a portal at the end of `<body>`, not where it is written, and copies `data-theme` from its trigger. A dialog with no trigger takes the theme of `<html>`; if the app sets the theme on an inner element, set it on `<html>` (ThemeProvider does).
- A closed dialog is not in the DOM. Opening and closing fade and scale over 200ms.
- Focus is trapped while it is open, and the page behind does not scroll.
- In 1.x a dialog without `onClose` ignored Escape and the scrim. Now both always close an uncontrolled dialog, and ask a controlled one to close through `onOpenChange`.
- A dialog opened inside another stacks on it. `useCloseAllDialogs()` closes the whole stack.
- Footer buttons are not restyled: the default Button is now solid, so give dialog actions `variant="plain"`.

## Menu, ContextMenu, Submenu

These were unreleased in 1.0.0. The `trigger` prop and the `Submenu` component become parts, under the names `DropdownMenu*` and `ContextMenu*`.

| 1.x (unreleased) | 2.0 |
| --- | --- |
| `<Menu trigger={<Button>Options</Button>}>…</Menu>` | `<DropdownMenu><DropdownMenuTrigger render={<Button />}>Options</DropdownMenuTrigger><DropdownMenuContent>…</DropdownMenuContent></DropdownMenu>` |
| `<ContextMenu trigger={<div>…</div>}>…</ContextMenu>` | `<ContextMenu><ContextMenuTrigger>…</ContextMenuTrigger><ContextMenuContent>…</ContextMenuContent></ContextMenu>` |
| `side`, `align` on Menu | on `DropdownMenuContent`, with `sideOffset`, `alignOffset`, `collisionPadding` |
| `className`, ref and attributes on Menu | on `…Content` |
| `onOpenChange(open)` | `onOpenChange(open, eventDetails)` |
| `MenuItem icon` | `DropdownMenuItem iconName` |
| `MenuItem destructive` | `color="danger"` |
| `MenuItem target`, `rel` | `external` for a new tab; `target` and `rel` still pass through |
| `MenuCheckboxItem onChange(checked)` | `DropdownMenuCheckboxItem onCheckedChange(checked, eventDetails)` |
| a checkbox item stayed open | it closes the menu unless `keepOpenOnSelect` is set |
| `MenuRadioGroup onChange(value)` | `DropdownMenuRadioGroup onValueChange(value, eventDetails)` |
| `<MenuGroup label="Sort">` | `<DropdownMenuGroup><DropdownMenuLabel>Sort</DropdownMenuLabel>…</DropdownMenuGroup>` |
| `<Submenu label="Move to" icon="folder">…</Submenu>` | `<DropdownMenuSub><DropdownMenuSubTrigger iconName="folder">Move to</DropdownMenuSubTrigger><DropdownMenuSubContent>…</DropdownMenuSubContent></DropdownMenuSub>` |
| | new: `description` and `inset` on rows, `…Shortcut`, `…Label`, `…Portal` |
| class `q-menu__item--destructive` | `q-menu__item--danger` |

Removed exports: `Menu`, `Submenu`, `MenuProps`, `SubmenuProps`. The shared parts are also exported without a prefix (`MenuItem`, `MenuContent`, `MenuSeparator` and the rest), with the 2.0 props.

The look and the submenu behaviour are unchanged: the translucent sheet, 44px rows, the icon column, and a submenu that opens over its own row while the parent dims.

## Snackbar

No changes to props. Its action is a plain Button as before.

## New in 2.0

`IconButton`, `Interactive`, `Alert`, `Select` (with `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`), `Tooltip` (with `TooltipTrigger`, `TooltipContent`, `TooltipProvider`), `ScrollArea`, `Spinner`, `Text`, `Title`, `ThemeProvider` and `useTheme`, and the types `Color`, `Shape`, `Size`. Each has a page in [components](components).

## Tokens and styles

- The accent changed from chartreuse to indigo. No token was removed, and no other token changed in value.

  | Token | 1.x, both themes | 2.0 light | 2.0 dark |
  | --- | --- | --- | --- |
  | `secondary` | `#c6ff00` | `indigo-800` | `indigo-300` |
  | `on-secondary` | `#000000` | `#ffffff` (Lc 89 on the fill) | `#000000` (Lc 75) |
  | `secondary-variant` | `#aeea00` light, `#c6ff00` dark | `indigo-900` | `indigo-400` |

  The checked and indeterminate Checkbox is the only component that uses it. In an app, anything drawn on a `secondary` fill in a hard-coded black must use `on-secondary`, which is now white in light theme. `secondary` now reads as text on white (Lc 83); in 1.x it did not (Lc 9). The `chartreuse` and `lime` palette families are unchanged.
- Buttons and switches are black and white by default. In 1.x a solid button, the label of other buttons and a switch that is on were the primary blue. Add `color="theme"` to keep the blue. The fills are new tokens: `default-fill`, `on-default-fill`, `inverse-fill`, `on-inverse-fill`.
- New colour tokens: `error-fill`, `on-error-fill`, `info`, `info-fill`, `on-info-fill`, `warning`, `warning-fill`, `on-warning-fill`.
- The fill shadow scope is now `.q-btn--solid, .q-icon-btn--solid, .q-fab, .shadow-fill`. App CSS that targets `.q-btn--contained` must be updated.
- Removed classes: `q-btn--contained`, `q-btn--outlined`, `q-chip--outlined`, `q-chip--selected`, `q-dialog__actions`, `q-dialog__content`, `q-fab--mini`, `q-field--outlined`, `q-menu__item--destructive`, `q-scrim--contained`, `q-switch__wrap`.
- `@base-ui/react` is now used by Button, IconButton, Interactive, Checkbox, Switch, Dialog, Select, Tooltip, ScrollArea and the menus.

## Where Quantum differs from the toolkit

| Toolkit | Quantum | Reason |
| --- | --- | --- |
| Black and white from a warm `stone` family | the untinted `neutral` family, through `default-fill` and `inverse-fill` | Quantum's surfaces have no tint. The roles swap with the theme |
| An outline button's border is its ink | `divider` | Hairlines are `divider` across Quantum |
| Button `shape` default `round` | default `square` | The 6px corner of a Quantum button is an earlier decision on the look |
| Button draws its spinner as a turning icon | the `Spinner` component | It does not wait for the icon font and stays even at 16px |
| Button with `href` is rendered through Base UI's button | a real `<a>` with the link role, and no `href` while disabled or loading | Accessibility: a link should be announced as a link |
| IconButton `variant="native"` | left out | It depends on the toolkit's glass style |
| IconButton name comes from `ariaLabel` only | `ariaLabel`, falling back to `tooltip` | Accessibility: an icon button with a tooltip and no label had no name |
| `ToggleChip` with `faded`; the remove control is a `<span>` inside the chip's `<button>` | `Chip`, with `toggled`, `onRemove`, `hideRemove`; no `faded`; the remove control is a second `<button>` beside the first | Quantum's Chip also covers action chips, so it keeps its name. A control inside a button is invalid and cannot be reached by keyboard. `faded` is a look from the toolkit's palette; `variant="outline"` is the quiet chip here |
| Title `weight` default `bold` | default `medium` | Quantum's headline styles are medium |
| Text and Title sizes are Tailwind's scale | the same names on Quantum's type scale | The scale is a token decision |
| `className` strings of Tailwind utilities | plain `className`; the look comes from `q-` classes and tokens | No Tailwind |
| ThemeProvider `accentColor` | left out | It selects one of the toolkit's named themes |
| ThemeProvider sets a `dark` or `light` class | sets `data-theme` on `<html>` | Quantum's themes are keyed on `data-theme` |
| `SelectRoot` is Base UI's whole Select namespace; `Select` is the root | `Select` is the root; no `SelectRoot` | Exporting another library's namespace under our name ties the API to it |
| Select has no label or error | `label`, `helperText`, `error` on `Select`; `SelectGroup`, `SelectLabel` added | Form use, consistent with TextField |
| SelectItem check at the end of the row | in the menu's check column at the start | Select shares the menu's rows |
| Dialog has no body part | `DialogBody` added; `closeLabel` added | The body is the part that scrolls; the close button needs a name that can be translated |
| Dialog manager is a provider around the app | no provider; `useCloseAllDialogs()` works anywhere | One less thing to mount |
| Alert `title` is a string; the close button sits inside the clickable alert | `title` is a node; `iconName` and `closeLabel` added; the close button is beside the alert's button | A button inside a button is invalid |
| Menu rows have no icon prop; an icon is a child, and the check and arrow are lucide icons | `iconName`, as on IconButton; `description`, `color`, `href`, `external` added | No lucide, and the icon column needs to know that a row has an icon |
| Submenus open to the side on hover | open over their own row on click, and the parent dims | An earlier decision on the menu |
| Spinner is always hidden from assistive technology | named and exposed when it has `aria-label` | A spinner that stands alone needs a name |
| ScrollArea return button has no accessible name | `returnLabel`, default `Scroll to bottom` | Accessibility |
