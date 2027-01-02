# TextField

Text fields let people enter and edit text. The consumer provides a `label`, optional `helperText`, `error`, and the usual input props (`value`/`onChange` or `defaultValue`, `type`, `name`).

- **filled** (default): `filled-field` container with a full border.
- **outlined**: the same border with no fill.
- The border is 1px `outline` at rest, `text-high` on hover and 2px `primary` on focus, on all four sides, with `shape-small` corners.
- The label floats to 12px when focused or filled; never replace it with a placeholder.
- Error: set `error` and put the reason in `helperText` (`caption` style, `error` colour). The text, not the colour, carries the message.
