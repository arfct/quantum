# Button

Buttons trigger an action. Choose the variant by emphasis. The label is a verb in sentence case.

```tsx
<Button onClick={save}>Save changes</Button>
<Button variant="outline"><Icon name="add" />Add item</Button>
<Button variant="plain" color="danger" loading={deleting}>Delete</Button>
<Button href="/guide" external>Read the guide<Icon name="open_in_new" /></Button>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `solid`, `outline`, `borderless`, `plain` | `solid` |
| `color` | `default`, `theme`, `danger` | `default` |
| `size` | `xs` 24px, `sm` 32px, `md` 36px, `lg` 44px | `md` |
| `shape` | `square`, `round` | `square` |
| `href`, `external` | a link; `external` opens a new tab | |
| `loading`, `loadingText` | a spinner, and the button is disabled | |
| `render` | another element or component to draw as the button | |

- **solid**: high emphasis. `primary-fill` with white text and a shadow in a darker shade of the fill: `shadow-fill-2` at rest, `shadow-fill-4` hovered or focused, `shadow-fill-8` pressed. One per surface.
- **outline**: medium emphasis, a `divider` border and a `primary` label.
- **borderless**: medium emphasis without a line: the label colour at 10% as a ground.
- **plain**: low emphasis, the label alone. Dialog and card actions, snackbars.
- `default` and `theme` are both the primary blue. `danger` is `error` as text and `error-fill` (red-600) as a fill, for an action that destroys something. Do not put a solid danger button beside a Fab: they are the same red.
- To use another fill, set `--q-fill` on a solid button (`style={{ '--q-fill': 'var(--emerald-700)' }}`); the shadow follows it. The label stays white, so the fill needs Lc 60 or more against white: step 600 or darker in every family.
- Icons are children: put an `Icon` before or after the text. Text among the children is centred on its capitals.
- `loading` keeps the label's width and shows a spinner over it. With `loadingText` the spinner sits beside that text. The button stays focusable, sets `aria-busy` and does not run `onClick`.
- With `href` the button is an `<a>` and keeps the link role. A disabled or loading link loses its `href`.
- `xs` and `sm` are for dense toolbars and tables on a pointer device. Keep a 48px touch target around a button on touch screens.
- Disabled buttons drop to `text-disabled` and `disabled-fill` and have no shadow. Explain the reason nearby.
- The ref is the `<button>`, or the `<a>` with `href`.
