# Text

Running text in the system's type scale and ink roles, for when a class name is not wanted.

```tsx
<Text size="sm" variant="secondary">Edited 2 hours ago</Text>
<Text render={<p />} lineClamp={2}>{summary}</Text>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `xs` 12px, `sm` 14px, `md` 16px, `lg` 20px, `xl` 24px, `2xl` 34px, `3xl` 48px, `4xl` 60px | `md` |
| `variant` | `primary` (`text-high`), `secondary` (`text-medium`), `muted` (`text-disabled`) | `primary` |
| `color` | `default`, `theme`, `info`, `warning`, `danger` | `default` |
| `weight` | `light`, `normal`, `medium`, `semibold`, `bold` | `normal` |
| `letterspacing` | `normal`, `wide`, `wider`, `widest` | by size |
| `leading` | `none`, `tight`, `snug`, `normal`, `relaxed`, `loose` | by size |
| `code`, `uppercase`, `capitalize` | monospace; case | |
| `truncate`, `lineClamp` | one line with an ellipsis; 1 to 6 lines | |
| `inherit` | takes size, weight, colour and spacing from the parent | |
| `render` | the element to draw | `<span />` |

- Sizes are the steps of the type scale: caption, body 2, body 1, headline 6, 5, 4, 3 and 2, with their line heights and tracking.
- `muted` is below the contrast needed for text that carries meaning. Use it for hints and placeholders only.
- A `color` replaces the neutral ink; `variant` then has no effect.
