# BottomNavigation

Bottom navigation switches between three to five top-level destinations on mobile.

| Prop | Values | Default |
| --- | --- | --- |
| `items` | `{ iconName, label }[]`, 3 to 5 | |
| `value`, `defaultValue` | index of the current destination | `defaultValue` 0 |
| `onValueChange` | `(index) => void` | |
| `aria-label` | name of the navigation | `Primary` |

- 56px tall on `surface-dp08`, square corners (`shape-none`). It is flush: no shadow. A 1px `divider` hairline on its top edge separates it from the content that scrolls under it.
- Active item: `primary` icon, filled, and a 14px label, with `aria-current="page"`. Inactive: `text-medium` with 12px labels.
- Always show labels. Not for two destinations (use a SegmentedControl) or more than five (use a navigation drawer).
