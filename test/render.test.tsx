import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import {
  Alert,
  BottomNavigation,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Fab,
  Icon,
  IconButton,
  ScrollArea,
  SegmentedControl,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Snackbar,
  Spinner,
  Switch,
  Text,
  TextField,
  Title,
  type ScrollAreaHandle,
} from '../src';

const destinations = [
  { iconName: 'restore', label: 'Recents' },
  { iconName: 'favorite', label: 'Favorites' },
  { iconName: 'location_on', label: 'Nearby' },
];

describe('render', () => {
  it('Icon renders its ligature hidden from assistive technology', () => {
    const { container } = render(<Icon name="favorite" filled spin size={36} />);
    const icon = container.querySelector('.q-icon');
    expect(icon).toHaveTextContent('favorite');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).toHaveClass('q-icon--filled', 'q-icon--spin');
    expect(icon).toHaveStyle({ fontSize: '36px' });
  });

  it('Button is a solid, medium, typed button by default and wraps its text in a label', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('q-btn--solid', 'q-btn--md');
    expect(button.querySelector('.q-label')).toHaveTextContent('Save');
  });

  it('Button takes variant, color, size and shape', () => {
    render(<Button variant="outline" color="danger" size="lg" shape="round">Delete</Button>);
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('q-btn--outline', 'q-btn--danger', 'q-btn--lg', 'q-btn--round');
  });

  it('Button with href is a link, and external opens a new tab safely', () => {
    render(<Button href="https://example.com" external>Read the guide</Button>);
    const link = screen.getByRole('link', { name: 'Read the guide' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('Button while loading is busy, disabled and keeps its name', () => {
    const { rerender } = render(<Button loading>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button.querySelector('.q-spinner')).toBeInTheDocument();
    rerender(<Button loading loadingText="Saving">Save</Button>);
    expect(screen.getByRole('button', { name: 'Saving' })).toBeInTheDocument();
  });

  it('IconButton takes its name from ariaLabel or tooltip', () => {
    render(
      <>
        <IconButton iconName="star" ariaLabel="Add to favourites" variant="solid" color="danger" size="lg" shape="square" />
        <IconButton iconName="delete" tooltip="Delete" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Add to favourites' })).toHaveClass('q-icon-btn--solid', 'q-icon-btn--danger', 'q-icon-btn--lg', 'q-icon-btn--square');
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('q-icon-btn--plain', 'q-icon-btn--md');
  });

  it('Fab takes its accessible name from aria-label or its label', () => {
    render(
      <>
        <Fab iconName="add" aria-label="Create" size="sm" />
        <Fab iconName="navigation">Navigate</Fab>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Create' })).toHaveClass('q-fab', 'q-fab--sm');
    expect(screen.getByRole('button', { name: 'Navigate' })).toHaveClass('q-fab--extended');
  });

  it('Card renders title, subtitle, body and actions', () => {
    const { container } = render(
      <Card variant="elevated" title="Our changing planet" subtitle="by Kurt Wagner" actions={<Button>Read</Button>}>
        Body copy
      </Card>,
    );
    expect(container.firstChild).toHaveClass('q-card--elevated');
    expect(screen.getByRole('heading', { name: 'Our changing planet' })).toBeInTheDocument();
    expect(screen.getByText('by Kurt Wagner')).toBeInTheDocument();
    expect(screen.getByText('Body copy')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Read' })).toBeInTheDocument();
  });

  it('Alert shows its title and text with an icon by colour', () => {
    const { container } = render(<Alert color="warning" title="Storage is almost full">New files may not upload.</Alert>);
    expect(container.firstChild).toHaveClass('q-alert--warning');
    expect(container.querySelector('.q-alert__icon')).toHaveTextContent('warning');
    expect(screen.getByText('Storage is almost full')).toBeInTheDocument();
    expect(screen.getByText('New files may not upload.')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('TextField labels its input and links helper text', () => {
    const { container } = render(<TextField variant="outline" label="Password" helperText="Use 8 or more characters" error aria-describedby="extra" />);
    expect(container.firstChild).toHaveClass('q-field--outline');
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Use 8 or more characters');
    expect(input.getAttribute('aria-describedby')).toMatch(/ extra$/);
  });

  it('Select names its trigger by the label, shows the value and links helper text', () => {
    render(
      <Select label="Plan" helperText="Choose a plan to continue." error defaultValue="team" items={{ free: 'Free', team: 'Team' }} name="plan">
        <SelectTrigger variant="borderless" size="lg" shape="round"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="team">Team</SelectItem>
        </SelectContent>
      </Select>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    expect(trigger).toHaveClass('q-select--borderless', 'q-select--lg', 'q-select--round');
    expect(trigger).toHaveTextContent('Team');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('Choose a plan to continue.');
    expect(document.querySelector('input[name="plan"]')).toHaveValue('team');
  });

  it('Chip sets aria-pressed only when it can be toggled', () => {
    render(
      <>
        <Chip>Nearby</Chip>
        <Chip toggled variant="outline">Vegetarian</Chip>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Nearby' })).not.toHaveAttribute('aria-pressed');
    const toggled = screen.getByRole('button', { name: 'Vegetarian' });
    expect(toggled).toHaveAttribute('aria-pressed', 'true');
    expect(toggled.parentElement).toHaveClass('q-chip--toggled', 'q-chip--outline');
  });

  it('Checkbox renders a labelled checkbox, and a mixed one', () => {
    render(
      <>
        <Checkbox label="Email updates" defaultChecked />
        <Checkbox label="All" indeterminate />
      </>,
    );
    expect(screen.getByRole('checkbox', { name: 'Email updates' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'All' })).toHaveAttribute('aria-checked', 'mixed');
  });

  it('Switch renders a labelled switch with its variant and size', () => {
    const { container } = render(<Switch label="Wi-Fi" variant="outline" size="sm" />);
    expect(screen.getByRole('switch', { name: 'Wi-Fi' })).not.toBeChecked();
    expect(container.firstChild).toHaveClass('q-switch--outline', 'q-switch--sm');
  });

  it('SegmentedControl renders links with the current page marked, or a radio group', () => {
    const { rerender } = render(
      <SegmentedControl aria-label="Main" value={1} items={[{ label: 'Documents', href: '/' }, { label: 'People', href: '/people' }]} />,
    );
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('link', { current: 'page' })).toHaveTextContent('People');
    rerender(<SegmentedControl aria-label="Range" value={0} items={[{ label: 'Day' }, { label: 'Week' }]} />);
    expect(screen.getByRole('radiogroup', { name: 'Range' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
  });

  it('BottomNavigation marks the current destination', () => {
    render(<BottomNavigation items={destinations} defaultValue={1} />);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Favorites' })).toHaveAttribute('aria-current', 'page');
  });

  it('Dialog is named by its title, described by its description, and absent when closed', () => {
    const content = (
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Discard draft?</DialogTitle>
          <DialogDescription>Your changes will be lost.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    );
    const { rerender } = render(<Dialog open>{content}</Dialog>);
    const dialog = screen.getByRole('dialog', { name: 'Discard draft?' });
    expect(dialog).toHaveAccessibleDescription('Your changes will be lost.');
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    rerender(<Dialog open={false}>{content}</Dialog>);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('Snackbar renders a polite status with its action', () => {
    render(<Snackbar message="Photo archived" action="Undo" />);
    expect(screen.getByRole('status')).toHaveTextContent('Photo archived');
    expect(screen.getByRole('button', { name: 'Undo' })).toHaveClass('q-btn--plain');
  });

  it('Spinner is decorative unless it is named', () => {
    const { container } = render(
      <>
        <Spinner />
        <Spinner size={30} aria-label="Loading messages" />
      </>,
    );
    expect(container.querySelector('.q-spinner--md')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('img', { name: 'Loading messages' })).toHaveStyle({ width: '30px' });
  });

  it('Text is a span and Title an h2, unless render names another element', () => {
    render(
      <>
        <Text size="sm" variant="secondary" color="danger" weight="bold" truncate>Note</Text>
        <Text render={<p />}>Paragraph</Text>
        <Title>Heading</Title>
        <Title render={<h1 />} size="xl" lineClamp={2}>Page</Title>
      </>,
    );
    expect(screen.getByText('Note')).toHaveClass('q-text--sm', 'q-text--secondary', 'q-text--danger', 'q-weight--bold', 'q-truncate');
    expect(screen.getByText('Note').tagName).toBe('SPAN');
    expect(screen.getByText('Paragraph').tagName).toBe('P');
    expect(screen.getByRole('heading', { level: 2, name: 'Heading' })).toHaveClass('q-title--lg', 'q-weight--medium');
    expect(screen.getByRole('heading', { level: 1, name: 'Page' })).toHaveClass('q-title--xl', 'q-clamp--2');
  });

  it('ScrollArea is a named region when it has a label', () => {
    render(<ScrollArea aria-label="Messages">Content</ScrollArea>);
    expect(screen.getByRole('region', { name: 'Messages' })).toHaveTextContent('Content');
  });
});

describe('refs', () => {
  it('DialogContent forwards to the dialog element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog open>
        <DialogContent ref={ref}>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(ref.current).toBe(screen.getByRole('dialog'));
  });

  it('forward to the underlying element', () => {
    const refs = {
      icon: createRef<HTMLSpanElement>(),
      button: createRef<HTMLElement>(),
      iconButton: createRef<HTMLElement>(),
      fab: createRef<HTMLButtonElement>(),
      chip: createRef<HTMLButtonElement>(),
      card: createRef<HTMLDivElement>(),
      alert: createRef<HTMLDivElement>(),
      field: createRef<HTMLInputElement>(),
      select: createRef<HTMLElement>(),
      checkbox: createRef<HTMLElement>(),
      toggle: createRef<HTMLElement>(),
      segmented: createRef<HTMLElement>(),
      nav: createRef<HTMLElement>(),
      snackbar: createRef<HTMLDivElement>(),
      spinner: createRef<SVGSVGElement>(),
      text: createRef<HTMLElement>(),
      title: createRef<HTMLElement>(),
      scroll: createRef<ScrollAreaHandle>(),
    };
    render(
      <>
        <Icon ref={refs.icon} name="home" />
        <Button ref={refs.button}>Save</Button>
        <IconButton ref={refs.iconButton} iconName="star" ariaLabel="Star" />
        <Fab ref={refs.fab} iconName="add" aria-label="Create" />
        <Chip ref={refs.chip}>Nearby</Chip>
        <Card ref={refs.card} />
        <Alert ref={refs.alert}>Saved</Alert>
        <TextField ref={refs.field} label="Name" />
        <Select>
          <SelectTrigger ref={refs.select} aria-label="Plan"><SelectValue /></SelectTrigger>
        </Select>
        <Checkbox ref={refs.checkbox} label="Email" />
        <Switch ref={refs.toggle} label="Wi-Fi" />
        <SegmentedControl ref={refs.segmented} aria-label="Range" items={[{ label: 'Day' }, { label: 'Week' }]} />
        <BottomNavigation ref={refs.nav} items={destinations} />
        <Snackbar ref={refs.snackbar} message="Saved" />
        <Spinner ref={refs.spinner} />
        <Text ref={refs.text}>Text</Text>
        <Title ref={refs.title}>Title text</Title>
        <ScrollArea ref={refs.scroll} aria-label="Log">Lines</ScrollArea>
      </>,
    );
    expect(refs.icon.current).toHaveClass('q-icon');
    expect(refs.button.current).toHaveClass('q-btn');
    expect(refs.iconButton.current).toHaveClass('q-icon-btn');
    expect(refs.fab.current).toHaveClass('q-fab');
    expect(refs.chip.current).toHaveClass('q-chip__action');
    expect(refs.card.current).toHaveClass('q-card');
    expect(refs.alert.current).toHaveClass('q-alert');
    expect(refs.field.current).toBe(screen.getByLabelText('Name'));
    expect(refs.select.current).toBe(screen.getByRole('combobox', { name: 'Plan' }));
    expect(refs.checkbox.current).toBe(screen.getByRole('checkbox', { name: 'Email' }));
    expect(refs.toggle.current).toBe(screen.getByRole('switch', { name: 'Wi-Fi' }));
    expect(refs.segmented.current).toHaveClass('q-segmented');
    expect(refs.nav.current?.tagName).toBe('NAV');
    expect(refs.snackbar.current).toHaveClass('q-snackbar');
    expect(refs.spinner.current).toHaveClass('q-spinner');
    expect(refs.text.current).toHaveClass('q-text');
    expect(refs.title.current).toHaveClass('q-title');
    expect(refs.scroll.current?.viewport).toHaveClass('q-scroll-area__viewport');
  });
});
