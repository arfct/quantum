# Dialog

Dialogs interrupt to ask for a decision or show critical information.

```tsx
<Dialog>
  <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Rename project</DialogTitle>
      <DialogDescription>The link to the project stays the same.</DialogDescription>
    </DialogHeader>
    <DialogBody>
      <TextField label="Name" defaultValue="Analytical engine" />
    </DialogBody>
    <DialogFooter>
      <DialogClose render={<Button variant="plain" />}>Cancel</DialogClose>
      <Button onClick={rename}>Rename</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

| Part | Props |
| --- | --- |
| `Dialog` | `open`, `defaultOpen`, `onOpenChange(open, eventDetails)`, `modal`, `disablePointerDismissal` |
| `DialogTrigger` | `render`: the element that opens it |
| `DialogContent` | `hideClose`, `closeLabel` (default `Close`), `contentWrapperClassName`, `initialFocus`, `finalFocus`, `role` |
| `DialogHeader`, `DialogTitle`, `DialogDescription` | the heading block; the title names the dialog and the description describes it |
| `DialogBody` | the part that scrolls |
| `DialogFooter` | the actions: plain Buttons, dismissive first, confirming last |
| `DialogClose` | `render`: an element that closes it |
| `DialogOverlay`, `DialogPortal` | the scrim and the portal, for building a dialog by hand; `DialogContent` already draws both |
| `useCloseAllDialogs()` | returns a function that closes every open dialog, the top one first |

- 280 to 560px wide on `surface-dp24` with `shadow-24`, `shape-medium` corners, over a `scrim`. Title in `headline6`; body in `body1` at `text-medium`; 24px side padding.
- A dialog is never taller than the window. `DialogBody` scrolls between the header and the footer, which stay visible.
- Escape, the close button in the corner and a click on the scrim close it. Focus moves inside when it opens, stays inside while it is open, and returns to the trigger when it closes. `hideClose` leaves out the corner button; keep an action in the footer that closes the dialog.
- A dialog opened from inside another stacks on it. The one beneath shrinks, moves up and darkens; Escape closes only the top one. After the last step of a stacked flow, call the function from `useCloseAllDialogs()`.
- Always include a `DialogTitle`.
- For a confirmation that blocks work, pass `role="alertdialog"` to `DialogContent` and `disablePointerDismissal` to `Dialog`. Write the title as a question and the actions as verbs ("Discard", not "OK").
- It is drawn at the end of `<body>` and copies the theme of its trigger. A dialog without a trigger (controlled with `open`) takes the theme of `<html>`.
- The ref of `DialogContent` is the element with `role="dialog"`.
