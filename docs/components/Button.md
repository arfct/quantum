# Button

Buttons trigger an action; choose the variant by emphasis. The consumer provides the label (a verb, in sentence case), an optional leading `icon`, and `onClick`.

- **contained** — high emphasis, `primary-fill` (saturated blue in both themes) with `on-primary-fill` (white) text, and a shadow in a darker shade of the fill: `shadow-fill-2` at rest, `shadow-fill-4` hovered or focused, `shadow-fill-8` pressed. One per surface, for the primary action. To use another fill set `--q-fill` on the button (`style={{ '--q-fill': 'var(--emerald-700)' }}`); the shadow follows it. The label stays white, so white on the fill needs Lc 60 or more: step 600 or darker in every family.
- **outlined** — medium emphasis, `divider` border, `primary` label, no shadow.
- **text** (default) — low emphasis, no shadow: dialog and card actions, snackbars.
- 40px tall, `shape-small` corners, 64px minimum width; 20px side padding, 12px on text buttons. Keep a 48px touch target around it.
- Disabled buttons drop to `text-disabled` and `disabled-fill` and have no shadow; do not hide the reason, explain nearby.
