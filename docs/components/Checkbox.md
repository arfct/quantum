# Checkbox

Checkboxes select one or more items from a set, or turn an option on inside a form that is submitted.

| Prop | Values |
| --- | --- |
| `label` | text beside the box; without it, pass `aria-label` |
| `checked`, `defaultChecked` | controlled or uncontrolled state |
| `onCheckedChange` | `(checked, eventDetails) => void` |
| `indeterminate` | the mixed state, for a parent of a partly checked set |
| `name`, `value`, `required`, `disabled`, `readOnly` | form use |

- 18px box with a 2px `text-medium` border; checked and indeterminate fill `secondary` (indigo) with an `on-secondary` check or dash.
- 40px state circle around the box for hover and focus overlays.
- Use a Switch instead when the change takes effect immediately.
- The ref is the element with `role="checkbox"`; `className` and `style` go to the root `<label>`.
