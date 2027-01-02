# ScrollArea

A scroll area is a fixed-size box whose content scrolls, with a thin scrollbar that shows while scrolling or hovering. With `autoScroll` it stays at the bottom as content arrives, for logs and conversations.

```tsx
<ScrollArea autoScroll aria-label="Build log" style={{ height: 240 }}>
  {lines.map((line) => <p key={line.id}>{line.text}</p>)}
</ScrollArea>
```

| Prop | Values | Default |
| --- | --- | --- |
| `autoScroll` | stays at the bottom as content is added, until the reader scrolls away | `false` |
| `showReturnButton` | a button that returns to the bottom, shown when the reader has scrolled away | `autoScroll` |
| `renderReturnButton` | an element to draw in place of that button | |
| `returnLabel` | its accessible name | `Scroll to bottom` |
| `animate` | smooth scrolling on return; off under reduced motion | `true` |
| `onScroll` | scroll events of the viewport | |
| `viewportClassName`, `contentClassName`, `thumbClassName` | classes for the inner parts | |

- Give it a height, and an `aria-label` or `aria-labelledby`: with a name it is a region, and its viewport takes keyboard focus so it scrolls with the arrow keys.
- With `autoScroll`, new content does not move the view once the reader has scrolled up. The return button brings it back and hides.
- The ref is a handle, not an element: `viewport`, `scrollTo(options)` and `scrollToBottom({ animate })`.
- For a page that scrolls as a whole, use the page's own scrolling.
