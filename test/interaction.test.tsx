import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Alert,
  BottomNavigation,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  IconButton,
  Interactive,
  SegmentedControl,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  ThemeProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useCloseAllDialogs,
  useTheme,
} from '../src';

const destinations = [
  { iconName: 'restore', label: 'Recents' },
  { iconName: 'favorite', label: 'Favorites' },
  { iconName: 'location_on', label: 'Nearby' },
];

describe.each([
  ['Checkbox', Checkbox, 'checkbox'],
  ['Switch', Switch, 'switch'],
] as const)('%s', (_, Toggle, role) => {
  it('toggles when uncontrolled and reports each change', async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle label="Option" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole(role, { name: 'Option' });
    await userEvent.click(control);
    expect(control).toBeChecked();
    await userEvent.click(screen.getByText('Option'));
    expect(control).not.toBeChecked();
    expect(onCheckedChange.mock.calls.map(([checked]) => checked)).toEqual([true, false]);
  });

  it('toggles with the space bar', async () => {
    render(<Toggle label="Option" />);
    const control = screen.getByRole(role, { name: 'Option' });
    control.focus();
    await userEvent.keyboard(' ');
    expect(control).toBeChecked();
  });

  it('follows the checked prop when controlled', async () => {
    const onCheckedChange = vi.fn();
    const { rerender } = render(<Toggle label="Option" checked={false} onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole(role, { name: 'Option' });
    await userEvent.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(control).not.toBeChecked();
    rerender(<Toggle label="Option" checked onCheckedChange={onCheckedChange} />);
    expect(control).toBeChecked();
  });

  it('does not toggle when disabled', async () => {
    const onCheckedChange = vi.fn();
    render(<Toggle label="Option" disabled onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByText('Option'));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(screen.getByRole(role, { name: 'Option' })).not.toBeChecked();
  });
});

describe('Button', () => {
  it('does not run its click while loading', async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Interactive', () => {
  it('makes another element act as a button', async () => {
    const onClick = vi.fn();
    render(<Interactive render={<span />} onClick={onClick}>Open</Interactive>);
    const button = screen.getByRole('button', { name: 'Open' });
    expect(button.tagName).toBe('SPAN');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('Chip', () => {
  it('has a separate remove button', async () => {
    const onClick = vi.fn();
    const onRemove = vi.fn();
    render(<Chip onClick={onClick} onRemove={onRemove} removeLabel="Remove Ada">Ada</Chip>);
    await userEvent.click(screen.getByRole('button', { name: 'Remove Ada' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Ada' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('Alert', () => {
  it('is one button when clickable, with its close button beside it', async () => {
    const onClick = vi.fn();
    const onClose = vi.fn();
    render(<Alert title="Review invitations" onClick={onClick} onClose={onClose}>Three are pending.</Alert>);
    await userEvent.click(screen.getByRole('button', { name: /^Review invitations\s?Three are pending\.$/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('SegmentedControl', () => {
  const items = [{ label: 'Day' }, { label: 'Week' }];

  it('moves the selection when uncontrolled', async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl aria-label="Range" items={items} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText('Week'));
    expect(screen.getByRole('radio', { name: 'Week' })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith(1, expect.anything());
  });

  it('follows value when controlled', async () => {
    const onValueChange = vi.fn();
    render(<SegmentedControl aria-label="Range" items={items} value={0} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByText('Week'));
    expect(onValueChange).toHaveBeenCalledWith(1, expect.anything());
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
  });

  it('passes link clicks on so the app can route them', async () => {
    const onValueChange = vi.fn((_, event) => event.preventDefault());
    render(<SegmentedControl aria-label="Main" items={[{ label: 'A', href: '/a' }, { label: 'B', href: '/b' }]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('link', { name: 'B' }));
    expect(onValueChange).toHaveBeenCalledWith(1, expect.anything());
  });
});

describe('BottomNavigation', () => {
  const current = () => screen.getByRole('button', { current: 'page' });

  it('moves the current item when uncontrolled', async () => {
    const onValueChange = vi.fn();
    render(<BottomNavigation items={destinations} onValueChange={onValueChange} />);
    expect(current()).toHaveTextContent('Recents');
    await userEvent.click(screen.getByText('Nearby'));
    expect(current()).toHaveTextContent('Nearby');
    expect(onValueChange).toHaveBeenCalledWith(2);
  });

  it('follows value when controlled', async () => {
    function Controlled() {
      const [value, setValue] = useState(0);
      return (
        <>
          <BottomNavigation items={destinations} value={value} onValueChange={() => {}} />
          <Button onClick={() => setValue(1)}>Go to favorites</Button>
        </>
      );
    }
    render(<Controlled />);
    await userEvent.click(screen.getByText('Nearby'));
    expect(current()).toHaveTextContent('Recents');
    await userEvent.click(screen.getByRole('button', { name: 'Go to favorites' }));
    expect(current()).toHaveTextContent('Favorites');
  });
});

describe('Select', () => {
  const plans = (
    <Select label="Plan" items={{ free: 'Free', team: 'Team' }}>
      <SelectTrigger><SelectValue placeholder="Choose a plan" /></SelectTrigger>
      <SelectContent>
        <SelectItem value="free" description="One person">Free</SelectItem>
        <SelectItem value="team" description="Up to 20 people">Team</SelectItem>
      </SelectContent>
    </Select>
  );

  it('shows its placeholder, opens on the menu sheet and takes a choice', async () => {
    render(plans);
    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    expect(trigger).toHaveTextContent('Choose a plan');
    await userEvent.click(trigger);
    const option = await screen.findByRole('option', { name: /Team/ });
    expect(option).toHaveClass('q-menu__item');
    expect(option.closest('.q-menu')).toBeInTheDocument();
    expect(screen.getByText('Up to 20 people')).toHaveClass('q-menu__description');
    await userEvent.click(option);
    await waitFor(() => expect(trigger).toHaveTextContent('Team'));
    expect(trigger).not.toHaveTextContent('Up to 20 people');
  });

  it('takes the theme of its trigger', async () => {
    render(<div data-theme="dark">{plans}</div>);
    await userEvent.click(screen.getByRole('combobox', { name: 'Plan' }));
    expect((await screen.findByRole('listbox')).closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });
});

describe('Tooltip', () => {
  it('shows on focus and names an icon button', async () => {
    render(<IconButton iconName="delete" tooltip="Delete" tooltipDelay={0} />);
    const button = screen.getByRole('button', { name: 'Delete' });
    await userEvent.tab();
    expect(button).toHaveFocus();
    expect(await screen.findByText('Delete')).toHaveClass('q-tooltip');
  });

  it('takes the theme of its trigger', async () => {
    render(
      <div data-theme="dark">
        <Tooltip>
          <TooltipTrigger render={<Button />} delay={0}>Archive</TooltipTrigger>
          <TooltipContent>Moves it out of the inbox</TooltipContent>
        </Tooltip>
      </div>,
    );
    await userEvent.tab();
    expect((await screen.findByText('Moves it out of the inbox')).closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  });
});

describe('Dialog', () => {
  function CloseAll() {
    const closeAll = useCloseAllDialogs();
    return <Button onClick={closeAll}>Delete</Button>;
  }
  const stacked = (
    <div data-theme="dark">
      <Dialog>
        <DialogTrigger render={<Button />}>Settings</DialogTrigger>
        <DialogContent>
          <DialogTitle>Settings</DialogTitle>
          <DialogFooter>
            <Dialog>
              <DialogTrigger render={<Button variant="plain" />}>Delete project</DialogTrigger>
              <DialogContent hideClose>
                <DialogTitle>Delete this project?</DialogTitle>
                <DialogFooter>
                  <DialogClose render={<Button variant="plain" />}>Keep</DialogClose>
                  <CloseAll />
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );

  it('opens from its trigger with focus inside, closes on Escape and returns focus', async () => {
    render(stacked);
    const trigger = screen.getByRole('button', { name: 'Settings' });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Settings' });
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    expect(dialog.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('stacks a second dialog, and Escape closes only the top one', async () => {
    render(stacked);
    await userEvent.click(screen.getByRole('button', { name: 'Settings' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Delete project' }));
    await screen.findByRole('dialog', { name: 'Delete this project?' });
    expect(screen.getByRole('dialog', { name: 'Settings', hidden: true })).toHaveAttribute('data-nested-dialog-open');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Delete this project?' })).not.toBeInTheDocument());
    expect(screen.getByRole('dialog', { name: 'Settings' })).toBeInTheDocument();
  });

  it('useCloseAllDialogs closes every open dialog', async () => {
    render(stacked);
    await userEvent.click(screen.getByRole('button', { name: 'Settings' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Delete project' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(screen.queryByRole('dialog', { hidden: true })).not.toBeInTheDocument());
  });
});

describe('ThemeProvider', () => {
  function Chooser() {
    const { theme, resolvedTheme, setTheme } = useTheme();
    return <Button onClick={() => setTheme('dark')}>{`${theme} ${resolvedTheme}`}</Button>;
  }

  it('sets data-theme on the document and stores the choice', async () => {
    localStorage.removeItem('test-theme');
    render(<ThemeProvider defaultTheme="light" storageKey="test-theme"><Chooser /></ThemeProvider>);
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    await userEvent.click(screen.getByRole('button', { name: 'light light' }));
    expect(screen.getByRole('button', { name: 'dark dark' })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('test-theme')).toBe('dark');
  });

  it('reads a stored choice', async () => {
    localStorage.setItem('test-theme', 'dark');
    render(<ThemeProvider defaultTheme="light" storageKey="test-theme"><Chooser /></ThemeProvider>);
    expect(await screen.findByRole('button', { name: 'dark dark' })).toBeInTheDocument();
  });
});
