# Spinner

An indeterminate progress ring, in the current text colour.

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `xs` 12px, `sm` 16px, `md` 24px, `lg` 40px, or a number of pixels | `md` |
| `strokeWidth` | in the 50-unit view box | 5 |
| `duration` | seconds for one cycle of the arc | 1.5 |

- It is decorative (`aria-hidden`) unless it has an `aria-label`; then it is an image with that name. Inside a loading Button or IconButton the control carries `aria-busy`, so leave the spinner unnamed.
- Set its colour with CSS `color`.
- Under reduced motion the arc holds its length and turns slowly.
- Use it for a wait of unknown length. When content is loading into a known layout, a placeholder of that layout is better.
