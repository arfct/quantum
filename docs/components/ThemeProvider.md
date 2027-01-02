# ThemeProvider

Keeps a choice of light, dark or system theme, stores it, and sets `data-theme` on `<html>`.

```tsx
<ThemeProvider defaultTheme="system" storageKey="my-app-theme">
  <App />
</ThemeProvider>

const { theme, resolvedTheme, setTheme } = useTheme();
```

| Prop | Values | Default |
| --- | --- | --- |
| `defaultTheme` | `light`, `dark`, `system` | `system` |
| `storageKey` | `localStorage` key for the choice | `ui-theme` |

- `theme` is the choice; `resolvedTheme` is `light` or `dark` after `system` is resolved. `system` follows the device and changes with it.
- The provider is optional. Without it, set `data-theme="dark"` on `<html>` or any ancestor yourself; the default is light.
- The stored choice is read after the first render. To avoid a flash of the wrong theme on a server-rendered page, set `data-theme` in a small inline script in the document head as well.
- A region can carry its own `data-theme`. Popups opened from inside it copy it.
