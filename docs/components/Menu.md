# Menu

A menu lists actions or options for one thing. `Menu` opens from a button; `ContextMenu` opens on right click or long press. The consumer provides `trigger` (an element that forwards its ref) and the items as children. Behaviour comes from Base UI (`@base-ui/react`).

```tsx
<Menu trigger={<Button>Options</Button>}>
  <MenuItem icon="file_copy" onClick={copy}>Copy link</MenuItem>
  <Submenu icon="folder" label="Move to">
    <MenuItem icon="create_new_folder" onClick={create}>New folder</MenuItem>
  </Submenu>
  <MenuSeparator />
  <MenuItem icon="delete" destructive onClick={remove}>Delete</MenuItem>
</Menu>
```

- A translucent sheet, blurred behind, with a 24px corner, 200 to 320px wide. Rows are at least 44px tall with a 16px label; a long label wraps.
- Icons are optional. When one row has an icon, every label in that menu lines up after the icon column.
- `Submenu` opens over its own row, on click. Its first row repeats the label and closes it. The parent menu dims, and a click on it closes only the submenu. Use one level.
- `MenuItem` with `href` is a link. `destructive` puts the label and icon in the error colour; place it last, after a separator.
- `MenuCheckboxItem` is on or off and leaves the menu open. `MenuRadioGroup` holds `MenuRadioItem`s, one of them chosen, and closes on a choice. Both show a check in the icon column.
- `MenuGroup` puts a small heading over its items.
- Arrow keys move, Right and Left open and close a submenu, typing finds an item, and Escape closes one level.
- Not for choosing a value in a form, or for moving between pages (use a SegmentedControl).
