# Card

Cards hold content and actions about a single subject. The consumer provides `title`, optional `subtitle`, body `children`, optional `media` (true for a placeholder, or an image element) and `actions` (usually two text Buttons).

- Flat by default: `surface` with a 1px `divider` border and `shape-medium` corners. `elevated` swaps the border for `shadow-1` on `surface-dp01`; use it only for a card that floats above other content.
- `media` is a colour region: it is flush with the card and has no shadow of its own.
- Title in `headline6`, subtitle in `subtitle2` at `text-medium`, body in `body2` at `text-medium`.
- 16px padding; actions sit in an 8px-padded row.
- Do not nest cards or put more than two primary actions in one.
