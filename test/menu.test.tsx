import { createEvent, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, ContextMenu, Menu, MenuCheckboxItem, MenuItem, MenuRadioGroup, MenuRadioItem, Submenu } from '../src';

const onShare = vi.fn();
const onNew = vi.fn();
const sample = (
  <Menu trigger={<Button>Options</Button>}>
    <MenuItem icon="share" onClick={onShare}>Share</MenuItem>
    <MenuItem href="/open">Open</MenuItem>
    <Submenu icon="folder" label="Move to">
      <MenuItem onClick={onNew}>New folder</MenuItem>
    </Submenu>
  </Menu>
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
      <Menu trigger={<Button>View</Button>}>
        <MenuCheckboxItem onChange={onCheck}>Grid lines</MenuCheckboxItem>
        <MenuRadioGroup aria-label="Sort" defaultValue="name" onChange={onPick}>
          <MenuRadioItem value="name">Name</MenuRadioItem>
          <MenuRadioItem value="date">Date</MenuRadioItem>
        </MenuRadioGroup>
      </Menu>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'View' }));
    const check = await screen.findByRole('menuitemcheckbox', { name: 'Grid lines' });
    await userEvent.click(check);
    expect(check).toBeChecked();
    expect(onCheck).toHaveBeenCalledWith(true);
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Date' }));
    expect(onPick).toHaveBeenCalledWith('date');
  });

  it('takes the theme of its trigger', async () => {
    render(<div data-theme="dark">{sample}</div>);
    await userEvent.click(screen.getByRole('button', { name: 'Options' }));
    expect((await screen.findByRole('menu')).closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });
});

describe('ContextMenu', () => {
  it('opens on right click', async () => {
    render(
      <ContextMenu trigger={<div>Photo</div>}>
        <MenuItem>Copy</MenuItem>
      </ContextMenu>,
    );
    await userEvent.pointer({ keys: '[MouseRight]', target: screen.getByText('Photo') });
    await item('Copy');
  });

  it('does not click an item when the finger lifts after a long press', async () => {
    render(
      <ContextMenu trigger={<div>Photo</div>}>
        <MenuItem>Copy</MenuItem>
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
