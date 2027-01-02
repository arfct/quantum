# IconButton

A button that holds one icon, for a familiar action in a toolbar, a row or a header.

```tsx
<IconButton iconName="delete" tooltip="Delete" onClick={remove} />
<IconButton iconName="star" ariaLabel="Add to favourites" variant="borderless" color="theme" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `iconName` | Material Symbols Outlined name | |
| `iconSize` | pixels | 20, 24 or 28 by size |
| `variant` | `plain`, `outline`, `borderless`, `solid` | `plain` |
| `color` | `default`, `theme`, `info`, `warning`, `danger` | `default` |
| `size` | `sm` 32px, `md` 40px, `lg` 48px | `md` |
| `shape` | `round`, `square` | `round` |
| `loading` | a spinner in place of the icon; disabled | |
| `tooltip`, `tooltipDelay` | text shown on hover and focus; delay in ms | delay 300 |
| `ariaLabel` | the accessible name | `tooltip` |

- Every icon button needs a name: `ariaLabel`, or `tooltip`, which is used as the name when `ariaLabel` is absent.
- `default` is neutral ink. `theme` is `primary`; `info`, `warning` and `danger` take the `info`, `warning` and `error` roles. A solid one takes the matching fill (`default-fill`, `primary-fill`, `info-fill`, `warning-fill`, `error-fill`) and casts a fill shadow, as a solid Button does.
- `sm` is for dense rows on a pointer device. Use `lg` (48px) for a control reached by touch.
- `children` replace the icon, for a custom glyph.
- The ref is the `<button>`.
