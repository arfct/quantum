# Title

A heading. An `<h2>` unless `render` names another level.

```tsx
<Title render={<h1 />} size="xl">Catalog</Title>
<Title size="sm" lineClamp={2}>{article.title}</Title>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `xs` 16px, `sm` 20px, `md` 24px, `lg` 34px, `xl` 48px | `lg` |
| `weight` | `light`, `normal`, `medium`, `semibold`, `bold` | `medium` |
| `italic`, `balanced` | italic; even out the length of wrapped lines | |
| `truncate`, `lineClamp` | one line with an ellipsis; 1 to 6 lines | |
| `render` | the heading element | `<h2 />` |

- Choose the element by the page's outline and the size by the look. They are independent.
- Titles are `text-high`, in sentence case, with no full stop.
