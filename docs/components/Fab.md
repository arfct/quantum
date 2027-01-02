# Fab

The floating action button carries the single most important action on a screen.

```tsx
<Fab iconName="edit" aria-label="Compose" />
<Fab iconName="navigation">Navigate</Fab>
```

| Prop | Values | Default |
| --- | --- | --- |
| `iconName` | Material Symbols Outlined name | |
| `size` | `md` 56px, `sm` 40px | `md` |
| `children` | a label, which makes an extended FAB, 48px tall | |

- A disc in `fab` (red) with an `on-fab` icon and a shadow in a darker shade of the fill: `shadow-fill-6` at rest, `shadow-fill-8` hovered or focused, `shadow-fill-12` pressed.
- Without a label it needs `aria-label`.
- `disabled` drops it to `disabled-fill` with a `text-disabled` icon and no shadow.
- One FAB per screen. Not for destructive or minor actions (delete, share, archive).
- Placed 16px from the screen edge on mobile, 24px on larger screens.
