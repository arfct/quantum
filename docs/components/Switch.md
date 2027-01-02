# Switch

Switches toggle a single setting on or off, taking effect immediately. The consumer provides `label` and `checked` with `onChange` (or `defaultChecked`).

- 40 × 24px track with a 16px thumb inside it, no shadow. Off: track at `on-surface` 46%, thumb in `surface`. On: track in `secondary` with a thin dark edge, thumb in `on-secondary`. Disabled: track at 12%.
- The input carries `role="switch"`; the label names the setting, not its state.
- Use a Checkbox inside forms that need a submit step.
