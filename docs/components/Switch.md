# Switch

Switches turn a single setting on or off, taking effect immediately.

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `solid`, `outline` | `solid` |
| `color` | `default`, `theme` | `default` |
| `size` | `sm` 36 by 16px, `md` 54 by 24px, `lg` 72 by 32px | `md` |
| `label` | text beside the switch; without it, pass `aria-label` | |
| `checked`, `defaultChecked`, `onCheckedChange` | state; `onCheckedChange(checked, eventDetails)` | |
| `name`, `value`, `required`, `disabled`, `readOnly` | form use | |

- **solid**: a pill track with a white pill thumb inset 2px (32 by 20px at `md`). Off: track at `on-surface` 16% (28% in dark theme). On: track in `default-fill`, near-black in light theme and near-white with a dark thumb in dark. With `color="theme"` the track is `primary-fill` and the thumb white.
- **outline**: the track is an `outline` line and the thumb is ink; when on, both are `text-high`, or `primary` with `color="theme"`. For dense settings lists where a filled track is too heavy.
- Disabled: the whole switch at 40%.
- `sm` is for dense rows on a pointer device; its hit area is still 40px tall.
- The label names the setting, not its state.
- Use a Checkbox inside forms that need a submit step.
- The ref is the element with `role="switch"`; `className` and `style` go to the root `<label>`.
