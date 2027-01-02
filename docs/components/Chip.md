# Chip

Chips are compact elements for choices, filters, actions and removable entries.

```tsx
<Chip iconName="event">Add to calendar</Chip>
<Chip toggled={unread} onClick={() => setUnread(!unread)}>Unread</Chip>
<Chip onRemove={() => remove(person)} removeLabel={`Remove ${person.name}`}>{person.name}</Chip>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `solid`, `outline` | `solid` |
| `toggled` | set for choice and filter chips; leave undefined for action chips | |
| `iconName` | leading icon | |
| `filter` | `false` keeps the icon when toggled (choice chips) | `true` |
| `onRemove` | adds a remove button after the label | |
| `hideRemove` | keeps the remove button's space but hides it | `false` |
| `removeLabel` | accessible name of the remove button | `Remove` |

- 32px tall, `shape-chip` (16px) corners, `body2` label, centred on its capitals.
- A toggled chip tints with `primary` at 12%, sets `aria-pressed` and, unless `filter` is false, shows a check.
- **outline** has a `divider` border instead of the tinted ground.
- The remove button is a second button beside the chip's own, not inside it. Name it for what it removes when chips sit in a list.
- Show chips in a set; a single chip by itself is usually a button.
- The ref and other attributes go to the chip's `<button>`; `className` and `style` go to the root.
