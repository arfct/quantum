# Snackbar

Snackbars report the result of an action at the bottom of the screen, one at a time. Pass `message`, an optional single `action` with `onAction`, and `open`.

- `snackbar-surface` with `on-snackbar` text in `body2`; the action is a plain Button in `snackbar-action`. `shape-small` corners, `shadow-6`.
- 344px minimum width, 48px minimum height. Dismiss after 4 to 10 seconds; do not dismiss it by timer if it holds the only way to undo.
- One line of text where possible; no icons; never for critical errors (use a Dialog). For a message that stays in the page, use an Alert.
