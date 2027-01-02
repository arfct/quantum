# SegmentedControl

A segmented control switches between two to five views or options of equal weight. Use it wherever tabs would go.

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `{ label, href? }[]`, 2 to 5 | |
| `value`, `defaultValue` | index of the selected item | `defaultValue` 0 |
| `onValueChange` | `(index, event) => void` | |
| `onFill` | for a coloured bar | `false` |
| `aria-label` | required | |

- 36px tall pill track with equal segments. The selected label is `text-high` on a raised white thumb (`neutral-700` in dark theme) that slides to the new segment; the others are `text-medium`.
- Labels are one or two words, in the `button` style, centred on their capitals. Segments take the width of the longest label.
- Items with `href` render links in a `<nav>` and mark the current one with `aria-current`. Call `event.preventDefault()` in `onValueChange` to route in the app. Items without `href` render a radio group: arrow keys move the selection.
- `onFill` gives white labels on a darkened track. On a black bar, set `--q-segmented-track` to a light tint.
- Not for turning a setting on or off (use a Switch) or for more than five options (use a Select).
