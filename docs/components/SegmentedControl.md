# SegmentedControl

A segmented control switches between two to five views or options of equal weight. Use it wherever tabs would go. The consumer provides `items` (`{label, href?}`), an `aria-label`, and `value` with `onChange` (or `defaultValue`).

- 36px tall pill track with equal segments. The selected label is `text-high` on a raised white thumb (`neutral-700` in dark theme) that slides to the new segment; the others are `text-medium`.
- Labels are one or two words, in the `button` style, centred on their capitals. Segments take the width of the longest label.
- Items with `href` render links in a `<nav>` and mark the current one with `aria-current`. Items without it render a radio group: arrow keys move the selection.
- `onFill` is for a coloured bar: white labels on a darkened track. On a black bar, set `--q-segmented-track` to a light tint.
- Not for turning a setting on or off (use a Switch) or for more than five options.
