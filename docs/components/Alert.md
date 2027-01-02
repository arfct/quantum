# Alert

An alert is a message in the flow of the page: a notice, a warning, or the reason something failed.

```tsx
<Alert color="warning" title="Storage is almost full">14.2 GB of 15 GB used.</Alert>
<Alert color="info" title="Two people joined your team" onClose={dismiss} />
<Alert title="Review 3 pending invitations" onClick={openInvitations} />
```

| Prop | Values | Default |
| --- | --- | --- |
| `color` | `default`, `info`, `warning`, `danger` | `default` |
| `title` | the first line | |
| `children` | the text under the title | |
| `iconName` | leading icon; `""` for none | by colour: none, `info`, `warning`, `error` |
| `onClick` | makes the whole alert one button | |
| `onClose`, `closeLabel` | adds a close button and names it | `Dismiss` |

- `default` is neutral: `surface` with a `divider` border. The others tint the ground at 8% and the border at 32% with their role (`info` is sky, `warning` amber, `danger` the `error` role), and draw the title and icon in it. Body text stays neutral.
- The colour is never the only signal: each status has its own icon, and the title states what happened.
- With `onClick` the alert is one button named by its title and text. The close button is a separate button, so neither is inside the other.
- An alert that appears in response to an action should be announced: pass `role="status"`, or `role="alert"` for something urgent.
- For a short confirmation that goes away by itself, use a Snackbar. For a decision that blocks work, use a Dialog.
