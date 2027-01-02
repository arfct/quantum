import { createEvent, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '../src';

const onShare = vi.fn();
const onNew = vi.fn();
const sample = (
  <DropdownMenu>
    <DropdownMenuTrigger render={<Button />}>Options</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem iconName="share" onClick={onShare}>Share</DropdownMenuItem>
      <DropdownMenuItem href="/open">Open</DropdownMenuItem>
      <DropdownMenuItem color="danger" description="This can't be undone">
        Delete<DropdownMenuShortcut>⌫</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger iconName="folder">Move to</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem onClick={onNew}>New folder</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuContent>
  </DropdownMenu>
);
const item = (name: string) => screen.findByRole('menuitem', { name });

describe('Menu', () => {
  it('opens from its trigger, runs an item, closes and returns focus', async () => {
    onShare.mockClear();
    render(sample);
    const trigger = screen.getByRole('button', { name: 'Options' });
    await userEvent.click(trigger);
    expect(await item('Open')).toHaveAttribute('href', '/open');
    await userEvent.click(await item('Share'));
    expect(onShare).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('opens a submenu, and a click on the parent closes only the submenu', async () => {
    onShare.mockClear();
    render(sample);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    await userEvent.click(await item('Move to'));
    await item('New folder');
    const share = screen.getByText('Share');
    share.click();
    await waitFor(() => expect(screen.queryByText('New folder')).toBeNull());
    expect(onShare).not.toHaveBeenCalled();
    expect(screen.getByText('Share')).toBeInTheDocument();
  });

  it('runs a submenu item and closes everything', async () => {
    onNew.mockClear();
    render(sample);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    await userEvent.click(await item('Move to'));
    await userEvent.click(await item('New folder'));
    expect(onNew).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  });

  it('reports checkbox and radio choices', async () => {
    const onCheck = vi.fn();
    const onPick = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>View</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem onCheckedChange={onCheck} keepOpenOnSelect>Grid lines</DropdownMenuCheckboxItem>
          <DropdownMenuRadioGroup aria-label="Sort" defaultValue="name" onValueChange={onPick}>
            <DropdownMenuRadioItem value="name" closeOnClick={false}>Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date" closeOnClick={false}>Date</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'View' }));
    const check = await screen.findByRole('menuitemcheckbox', { name: 'Grid lines' });
    await userEvent.click(check);
    expect(check).toBeChecked();
    expect(onCheck).toHaveBeenCalledWith(true, expect.anything());
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Date' }));
    expect(onPick).toHaveBeenCalledWith('date', expect.anything());
  });

  it('marks a danger item and sets its description and shortcut apart from the label', async () => {
    render(sample);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    const row = await screen.findByRole('menuitem', { name: /Delete/ });
    expect(row).toHaveClass('q-menu__item--danger');
    expect(row.querySelector('.q-menu__label')).toHaveTextContent(/^Delete$/);
    expect(row.querySelector('.q-menu__description')).toHaveTextContent("This can't be undone");
    expect(row.querySelector('.q-menu__shortcut')).toHaveTextContent('⌫');
  });

  it('takes the theme of its trigger', async () => {
    render(<div data-theme="dark">{sample}</div>);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    expect((await screen.findByRole('menu')).closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });
});

describe('a controlled submenu', () => {
  it('reports closing from its heading', async () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <DropdownMenu>
          <DropdownMenuTrigger>File</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuSub
              open={open}
              onOpenChange={(next) => {
                onOpenChange(next);
                setOpen(next);
              }}
            >
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Archive</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByRole('button', { name: 'File' }));
    await userEvent.click(await item('Move to'));
    await item('Archive');
    const heading = document.querySelector<HTMLElement>('.q-menu__item--heading');
    await userEvent.click(heading!);
    await waitFor(() => expect(screen.queryByText('Archive')).toBeNull());
    expect(onOpenChange.mock.calls.map(([next]) => next)).toEqual([true, false]);
  });
});

describe('ContextMenu', () => {
  it('opens on right click', async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Photo</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Copy</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    await userEvent.pointer({ keys: '[MouseRight]', target: screen.getByText('Photo') });
    await item('Copy');
  });

  it('does not click an item when the finger lifts after a long press', async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Photo</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Copy</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    const photo = screen.getByText('Photo');
    const tap = createEvent.touchEnd(photo);
    fireEvent(photo, tap);
    expect(tap.defaultPrevented).toBe(false);
    fireEvent.touchStart(photo, { touches: [{ clientX: 5, clientY: 5 }] });
    await item('Copy');
    const lift = createEvent.touchEnd(photo);
    fireEvent(photo, lift);
    expect(lift.defaultPrevented).toBe(true);
  });
});
