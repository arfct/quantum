# DropdownMenu and ContextMenu

A menu lists actions or options for one thing. `DropdownMenu` opens from a button; `ContextMenu` opens on right click or long press. Both take the same parts, under their own prefix (`DropdownMenuItem`, `ContextMenuItem`, and so on). Behaviour comes from Base UI (`@base-ui/react`).

```tsx
<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem iconName="file_copy" onClick={copy}>
      Copy link<DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger iconName="folder">Move to</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem iconName="create_new_folder" onClick={create}>New folder</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem iconName="delete" color="danger" onClick={remove}>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

<ContextMenu>
  <ContextMenuTrigger>{photo}</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem iconName="content_copy">Copy</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

| Part | Props |
| --- | --- |
| `DropdownMenu`, `ContextMenu` | `open`, `defaultOpen`, `onOpenChange(open, eventDetails)` |
| `…Trigger` | `render`: the button that opens it, or the area that takes the right click |
| `…Content` | `side`, `align`, `sideOffset`, `alignOffset`, `collisionPadding` (default 8), `container` |
| `…Item` | `iconName`, `description`, `inset`, `color`: `default` or `danger`, `href`, `external`, `disabled`, `closeOnClick`, `onClick` |
| `…CheckboxItem` | `checked`, `defaultChecked`, `onCheckedChange`, `keepOpenOnSelect`, `description`, `inset` |
| `…RadioGroup` | `value`, `defaultValue`, `onValueChange` |
| `…RadioItem` | `value`, `description`, `inset`, `closeOnClick` |
| `…Group`, `…Label` | a group with a small heading; `inset` on the label lines it up after the icon column |
| `…Separator` | a hairline |
| `…Shortcut` | a key combination at the end of a row. It is a reminder and does not bind the keys |
| `…Sub`, `…SubTrigger`, `…SubContent` | a submenu; the trigger takes `iconName`, `description`, `inset` |
| `…Portal` | Base UI's portal, for building a panel by hand |

- A translucent sheet, blurred behind, with a 24px corner, 200 to 320px wide. Rows are at least 44px tall with a 16px label; a long label wraps. A `description` is a second, smaller line.
- Icons are optional. When one row has an icon, every label in that menu lines up after the icon column. `inset` does the same for a row in a menu without icons.
- A submenu opens over its own row, on click. Its first row repeats the label and closes it. The parent menu dims, and a click on it closes only the submenu. Use one level.
- An item with `href` is a link. `color="danger"` puts the label and icon in the error colour; place it last, after a separator.
- A checkbox item is on or off and closes the menu unless `keepOpenOnSelect` is set. A radio group holds radio items, one of them chosen. Both show a check in the icon column.
- Arrow keys move, Right and Left open and close a submenu, typing finds an item, and Escape closes one level.
- The panel is drawn at the end of `<body>` and copies the theme of its trigger.
- Not for choosing a value in a form (use a Select), or for moving between pages (use a SegmentedControl).
