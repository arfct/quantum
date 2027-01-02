# Tooltip

A tooltip names or briefly describes a control, on hover and on keyboard focus.

```tsx
<Tooltip>
  <TooltipTrigger render={<Button variant="outline" />}>Archive</TooltipTrigger>
  <TooltipContent side="bottom">Moves it out of the inbox</TooltipContent>
</Tooltip>
```

| Part | Props | Default |
| --- | --- | --- |
| `Tooltip` | `open`, `defaultOpen`, `onOpenChange` | |
| `TooltipTrigger` | `render`, `delay`, `closeDelay` | |
| `TooltipContent` | `side`: `top`, `bottom`, `left`, `right` | `top` |
| | `align`: `start`, `center`, `end` | `center` |
| | `sideOffset` | 6 |
| `TooltipProvider` | `delay`; shares the delay among the tooltips inside it, so moving from one to the next shows it at once | 50 |

- For an icon button, use the `tooltip` prop of `IconButton`: it also gives the button its name.
- `snackbar-surface` with `on-snackbar` text at 12px, at most 240px wide. It is drawn at the end of `<body>` and copies the theme of its trigger.
- A tooltip is one short phrase with no controls inside it. It is not shown on touch, so never put the only copy of something in it.
- Escape hides it.
