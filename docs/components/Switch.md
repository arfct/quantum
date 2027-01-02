# Switch

Switches toggle a single setting on or off, taking effect immediately. The consumer provides `label` and `checked` with `onChange` (or `defaultChecked`).

- 54 × 24px pill track with a white 32 × 20px pill thumb, inset 2px. Off: track at `on-surface` 16% (28% in dark theme). On: track in `primary-fill`. Disabled: the whole switch at 40%.
- The input carries `role="switch"`; the label names the setting, not its state.
- Use a Checkbox inside forms that need a submit step.
