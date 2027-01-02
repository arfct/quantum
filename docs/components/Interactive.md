# Interactive

Makes an element that is not a `<button>` act as one: it takes focus, has `role="button"`, and Enter and Space press it. Use it when a whole card or row is one action and a `<button>` can't hold the content.

```tsx
<Interactive render={<Card className="q-focusable" title="Quarterly report" />} onClick={open} />
```

- A `<div>` unless `render` names another element.
- It has no look of its own. Add the `q-focusable` class for the focus ring.
- Prefer `Button`, or `Button` with `href`, when the content is a label.
