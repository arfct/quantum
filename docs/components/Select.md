# Select

A select chooses one value from a list, in a form or a toolbar. Its list is the menu sheet: the same rows, highlight, check column and motion as `DropdownMenu`.

```tsx
<Select label="Plan" name="plan" defaultValue="team" items={{ free: 'Free', team: 'Team' }} helperText="You can change this at any time.">
  <SelectTrigger>
    <SelectValue placeholder="Choose a plan" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="free" description="One person, 3 projects">Free</SelectItem>
    <SelectItem value="team" description="Up to 20 people">Team</SelectItem>
  </SelectContent>
</Select>
```

| Part | Props | Default |
| --- | --- | --- |
| `Select` | `value`, `defaultValue`, `onValueChange`, `items`, `name`, `required`, `disabled`, `multiple`; `label`, `helperText`, `error` | |
| `SelectTrigger` | `variant`: `outline`, `borderless` | `outline` |
| | `size`: `sm` 32px, `md` 36px, `lg` 44px | `md` |
| | `shape`: `square`, `round` | `square` |
| `SelectValue` | `placeholder` | |
| `SelectContent` | `side`, `align`, `sideOffset`, `alignOffset`, `alignItemWithTrigger` | `bottom`, `start`, 8, , `false` |
| `SelectItem` | `value`, `disabled`, `description` | |
| `SelectGroup`, `SelectLabel`, `SelectSeparator` | a headed group and a hairline | |

- Pass `items` (a record or an array of `{ value, label }`) so the trigger can show the chosen label before the list has been opened.
- `label`, `helperText` and `error` work as on TextField: the label names the trigger, the helper text describes it, and `error` draws all three in the error colour and sets `aria-invalid`. Without `label`, give `SelectTrigger` an `aria-label`.
- `name` puts the value in a form.
- The arrow has 16px after it. The value is centred on its capitals and is cut short with an ellipsis.
- A `description` is a second line in the list. It is not shown in the trigger.
- The list opens under the trigger and is at least as wide. It is drawn at the end of `<body>` and copies the theme of the trigger. Set `alignItemWithTrigger` to lay the chosen row over the trigger instead.
- Keyboard: Enter, Space or an arrow key opens it; arrows move; typing finds an item; Enter chooses; Escape closes. After a choice or Escape the trigger has focus at once, so the next key is not lost while the list fades.
- For a list of actions use a DropdownMenu. For two to five options that fit in a row, use a SegmentedControl.
- The ref of `SelectTrigger` is the trigger. `className` and `style` on `Select` go to the element that wraps the label, trigger and helper text.
