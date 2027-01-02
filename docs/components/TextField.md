# TextField

Text fields let people enter and edit text. Pass a `label`, optional `helperText` and `error`, and the usual input props (`value` with `onChange`, or `defaultValue`; `type`; `name`).

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `filled`, `outline` | `filled` |
| `label` | text | required |
| `helperText` | a line under the field | |
| `error` | error colour, and `aria-invalid` | `false` |

- **filled**: a `filled-field` ground with a full border. **outline**: the same border with no fill.
- The border is 1px `outline` at rest, `text-high` on hover and 2px `primary` on focus, on all four sides, with `shape-small` corners.
- The label floats to 12px when focused or filled; never replace it with a placeholder.
- Error: set `error` and put the reason in `helperText` (`caption` style, `error` colour). The text, not the colour, carries the message.
- The ref is the `<input>`; `className` and `style` go to the root.
