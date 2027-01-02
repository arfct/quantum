# Icon

Renders a Material Symbols Outlined glyph by ligature name (`name="favorite"`). The icon is `aria-hidden`: name the control that holds it.

| Prop | Values | Default |
| --- | --- | --- |
| `name` | symbol name in snake_case, Outlined style | |
| `size` | pixels | 24, or the size its control gives it |
| `filled` | the filled form | `false` |
| `spin` | turns steadily | `false` |
| `weight` | 100 to 700 | the `icon-weight` token (300) |
| `grade` | -25, 0, 200 | 0 (dark theme -25) |

- Outlined is the default. Set `filled` for the active or selected state of the same symbol: the current bottom-navigation item, a toggled favourite. Do not mix filled and outlined icons as unrelated decoration.
- Sizes: 24px by default; 18px inside buttons and chips (optical size 20). `size` also sets the optical-size axis, clamped to 20 to 48.
- `spin` is for `progress_activity` and similar symbols. It is still under reduced motion. For progress, prefer `Spinner`.
- Weight 300 at every size and in both themes. Use `weight={400}` only when an icon looks light beside a Medium label; never below 300.
- Colour comes from CSS `color`: `text-medium` for inactive icons, `primary` for active ones, `text-disabled` when disabled.
- Do not use an icon alone to convey meaning in body text; pair it with a label.
