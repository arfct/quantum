import { StrictMode, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '../dist/tokens.css';
import '../src/styles/quantum.css';
import './catalog.css';
import {
  Alert,
  BottomNavigation,
  Button,
  Card,
  Checkbox,
  Chip,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Fab,
  Icon,
  IconButton,
  Interactive,
  ScrollArea,
  SegmentedControl,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Snackbar,
  Spinner,
  Switch,
  Text,
  TextField,
  ThemeProvider,
  Title,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useCloseAllDialogs,
  useTheme,
  type Theme,
} from '../src';

const params = new URLSearchParams(location.search);
const themes: Theme[] = ['light', 'dark', 'system'];
const paramTheme = themes.find((t) => t === params.get('theme'));

function Section({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z]+/g, '-');
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Title size="md" id={`${id}-title`} className="c-section-title">
        {title}
      </Title>
      {note ? (
        <Text size="sm" variant="secondary" render={<p />} className="c-note">
          {note}
        </Text>
      ) : null}
      {children}
    </section>
  );
}

function Row({ label, stack, children }: { label: string; stack?: boolean; children: ReactNode }) {
  return (
    <div className="c-row">
      <div className="c-row__label">{label}</div>
      <div className={stack ? 'c-row__items c-row__items--stack' : 'c-row__items'}>{children}</div>
    </div>
  );
}

const sections = [
  'Foundations', 'Icon', 'Text', 'Title', 'Button', 'IconButton', 'Interactive', 'Fab', 'Chip', 'Checkbox', 'Switch', 'SegmentedControl',
  'TextField', 'Select', 'Alert', 'Card', 'Tooltip', 'DropdownMenu', 'ContextMenu', 'Dialog', 'ScrollArea', 'Snackbar',
  'Spinner', 'BottomNavigation', 'Sample screen',
];

const roles = ['default-fill', 'inverse-fill', 'primary', 'primary-fill', 'fab', 'secondary', 'error', 'error-fill', 'info', 'info-fill', 'warning', 'warning-fill'];
const surfaces = ['background', 'surface', 'surface-dp04', 'surface-dp08', 'surface-dp24', 'divider', 'outline', 'disabled-fill'];
const families = ['red', 'orange', 'amber', 'yellow', 'chartreuse', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'cobalt', 'indigo', 'iris', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone'];
const steps = Array.from({ length: 19 }, (_, i) => 50 + i * 50);

function Swatches({ names }: { names: string[] }) {
  return (
    <ul className="c-swatches">
      {names.map((name) => (
        <li key={name}>
          <span className="c-swatch" style={{ background: `var(--${name})` }} />
          <Text size="xs" variant="secondary">{name}</Text>
        </li>
      ))}
    </ul>
  );
}

function Foundations() {
  return (
    <Section title="Foundations" note="Semantic roles come first. The Euclid palette is for data and illustration, and for amber and sky in warnings and information.">
      <Row label="Colour roles"><Swatches names={roles} /></Row>
      <Row label="Surfaces and lines"><Swatches names={surfaces} /></Row>
      <Row label="Text">
        <Text>text-high</Text>
        <Text variant="secondary">text-medium</Text>
        <Text variant="muted">text-disabled</Text>
      </Row>
      <Row label="Palette">
        <div className="c-palette" role="img" aria-label="The Euclid palette: 25 families, each in 19 steps from 50 to 950">
          {families.map((family) => (
            <div key={family} className="c-palette__row">
              <span className="c-palette__name">{family}</span>
              {steps.map((step) => (
                <span key={step} className="c-palette__cell" style={{ background: `var(--${family}-${step})` }} />
              ))}
            </div>
          ))}
        </div>
      </Row>
      <Row label="Type" stack>
        <span className="headline4">Headline 4</span>
        <span className="headline6">Headline 6</span>
        <span className="subtitle1">Subtitle 1</span>
        <span className="body1">Body 1. The engine weaves patterns as the loom weaves flowers and leaves.</span>
        <span className="body2">Body 2. Its store holds the numbers and its mill works on them.</span>
        <span className="caption">Caption</span>
        <span className="overline">Overline</span>
      </Row>
      <Row label="Elevation">
        {[1, 2, 4, 8, 16, 24].map((n) => (
          <span key={n} className="c-tile" style={{ boxShadow: `var(--shadow-${n})`, background: `var(--surface-dp${String(n).padStart(2, '0')})` }}>
            {n}
          </span>
        ))}
      </Row>
      <Row label="Corners">
        {['small', 'medium', 'chip', 'squircle'].map((name) => (
          <span key={name} className="c-tile c-tile--line rounded-continuous" style={{ ['--squircle-radius' as string]: `var(--shape-${name})` }}>
            {name}
          </span>
        ))}
      </Row>
    </Section>
  );
}

const messages = [
  { from: 'Ada Lovelace', subject: 'Notes on the engine', text: 'I have added the table of operations to the draft.', time: '09:12', unread: true },
  { from: 'Grace Hopper', subject: 'Compiler review', text: 'The second pass is ready for you to read.', time: '08:47', unread: true },
  { from: 'Alan Turing', subject: 'Lunch on Thursday', text: 'Does 12:30 at the usual place suit you?', time: 'Tue', unread: false },
  { from: 'Katherine Johnson', subject: 'Trajectory figures', text: 'The corrected numbers are in the shared folder.', time: 'Mon', unread: false },
  { from: 'Edsger Dijkstra', subject: 'Shortest route', text: 'It took about twenty minutes to work out.', time: 'Sun', unread: false },
  { from: 'Margaret Hamilton', subject: 'Flight software', text: 'Priority display is fixed in the new build.', time: 'Sat', unread: false },
];

/* A representative screen. The app bar is example markup (x-appbar), not a package component. */
function SampleScreen() {
  const [filter, setFilter] = useState(true);
  return (
    <div className="x-phone">
      <div className="x-status" aria-hidden="true">
        <span>9:41</span>
      </div>
      <header className="x-appbar">
        <IconButton iconName="menu" size="lg" ariaLabel="Open navigation" />
        <h3 className="headline6">Inbox</h3>
        <IconButton iconName="search" size="lg" ariaLabel="Search" />
        <DropdownMenu>
          <DropdownMenuTrigger render={<IconButton iconName="more_vert" size="lg" ariaLabel="More options" />} />
          <DropdownMenuContent align="end">
            <DropdownMenuItem iconName="mark_email_read">Mark all as read</DropdownMenuItem>
            <DropdownMenuItem iconName="settings">Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <ScrollArea className="x-body" aria-label="Messages">
        <div className="x-filters">
          <Chip toggled={filter} onClick={() => setFilter(!filter)}>Unread</Chip>
          <Chip iconName="star">Starred</Chip>
          <Chip iconName="attach_file">Files</Chip>
        </div>
        <Card
          className="x-feature"
          media
          title="Storage is almost full"
          subtitle="14.2 GB of 15 GB used"
          actions={
            <>
              <Button>Free up space</Button>
              <Button variant="plain">Not now</Button>
            </>
          }
        />
        <ul className="x-list">
          {messages.map((m) => (
            <li key={m.from} className={m.unread ? 'x-unread' : undefined}>
              <span className="x-avatar" aria-hidden="true">{m.from[0]}</span>
              <span className="x-text">
                <span className="x-from">{m.from}</span>
                <span className="x-subject">{m.subject}</span>
                <span className="x-snippet">{m.text}</span>
              </span>
              <span className="x-time">{m.time}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
      <Fab className="x-fab" iconName="edit" aria-label="Write a message" />
      <BottomNavigation
        items={[
          { iconName: 'inbox', label: 'Inbox' },
          { iconName: 'send', label: 'Sent' },
          { iconName: 'settings', label: 'Settings' },
        ]}
      />
    </div>
  );
}

function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  return (
    <SegmentedControl
      aria-label="Theme"
      items={[{ label: 'Light' }, { label: 'Dark' }, { label: 'System' }]}
      value={themes.indexOf(theme)}
      onValueChange={(i) => setTheme(themes[i])}
    />
  );
}

function Chips() {
  const [filters, setFilters] = useState({ Unread: true, Starred: false, Files: false });
  const [people, setPeople] = useState(['Ada Lovelace', 'Grace Hopper', 'Alan Turing']);
  const [size, setSize] = useState('Medium');
  return (
    <Section title="Chip">
      <Row label="Variant">
        <Chip>Solid</Chip>
        <Chip variant="outline">Outline</Chip>
      </Row>
      <Row label="With icon">
        <Chip iconName="event">Add to calendar</Chip>
        <Chip variant="outline" iconName="directions">Get directions</Chip>
      </Row>
      <Row label="Filter">
        {(Object.keys(filters) as Array<keyof typeof filters>).map((name) => (
          <Chip key={name} toggled={filters[name]} onClick={() => setFilters({ ...filters, [name]: !filters[name] })}>
            {name}
          </Chip>
        ))}
      </Row>
      <Row label="Choice">
        {['Small', 'Medium', 'Large'].map((name) => (
          <Chip key={name} variant="outline" filter={false} toggled={size === name} onClick={() => setSize(name)}>
            {name}
          </Chip>
        ))}
      </Row>
      <Row label="Removable">
        {people.map((name) => (
          <Chip key={name} removeLabel={`Remove ${name}`} onRemove={() => setPeople(people.filter((p) => p !== name))}>
            {name}
          </Chip>
        ))}
        {people.length < 3 ? (
          <Button variant="plain" size="sm" onClick={() => setPeople(['Ada Lovelace', 'Grace Hopper', 'Alan Turing'])}>
            Restore
          </Button>
        ) : null}
      </Row>
      <Row label="State">
        <Chip disabled>Disabled</Chip>
        <Chip disabled toggled>Disabled</Chip>
      </Row>
    </Section>
  );
}

const periods = { day: 'Day', week: 'Week', month: 'Month' };
const languages = { en: 'English', fr: 'French', ja: 'Japanese' };

function Selects() {
  const [plan, setPlan] = useState<string | null>('team');
  return (
    <Section title="Select" note="The list is the menu sheet: the same rows, highlight, check column and motion.">
      <Row label="Variant">
        <Select defaultValue="week" items={periods}>
          <SelectTrigger aria-label="Period"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Day</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="week" items={periods}>
          <SelectTrigger variant="borderless" aria-label="Period, borderless"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Day</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectContent>
        </Select>
      </Row>
      <Row label="Size">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Select key={size} defaultValue="en" items={languages}>
            <SelectTrigger size={size} aria-label={`Language, ${size}`}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="fr">French</SelectItem>
              <SelectItem value="ja">Japanese</SelectItem>
            </SelectContent>
          </Select>
        ))}
      </Row>
      <Row label="Shape">
        <Select defaultValue="newest" items={{ newest: 'Newest first', oldest: 'Oldest first', name: 'By name' }}>
          <SelectTrigger shape="round" aria-label="Sort order">
            <Icon name="sort" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="oldest">Oldest first</SelectItem>
            <SelectItem value="name">By name</SelectItem>
          </SelectContent>
        </Select>
      </Row>
      <Row label="Descriptions">
        <Select
          label="Plan"
          helperText="You can change this at any time."
          name="plan"
          value={plan}
          onValueChange={setPlan}
          items={{ free: 'Free', team: 'Team', company: 'Company' }}
        >
          <SelectTrigger className="c-wide"><SelectValue placeholder="Choose a plan" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="free" description="One person, three projects">Free</SelectItem>
            <SelectItem value="team" description="Up to 20 people, shared projects">Team</SelectItem>
            <SelectItem value="company" description="Unlimited people, single sign-on">Company</SelectItem>
          </SelectContent>
        </Select>
      </Row>
      <Row label="Groups">
        <Select label="Time zone" items={{ lon: 'London', par: 'Paris', nyc: 'New York', sfo: 'San Francisco', tyo: 'Tokyo' }}>
          <SelectTrigger className="c-wide"><SelectValue placeholder="Choose a city" /></SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Europe</SelectLabel>
              <SelectItem value="lon">London</SelectItem>
              <SelectItem value="par">Paris</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Americas</SelectLabel>
              <SelectItem value="nyc">New York</SelectItem>
              <SelectItem value="sfo">San Francisco</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Asia</SelectLabel>
              <SelectItem value="tyo">Tokyo</SelectItem>
              <SelectItem value="sel" disabled>Seoul</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Row>
      <Row label="State">
        <Select label="Country" error helperText="Choose a country to continue." items={{ ca: 'Canada', mx: 'Mexico' }}>
          <SelectTrigger className="c-wide"><SelectValue placeholder="Choose a country" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="ca">Canada</SelectItem>
            <SelectItem value="mx">Mexico</SelectItem>
          </SelectContent>
        </Select>
        <Select label="Region" disabled defaultValue="eu" items={{ eu: 'Europe' }}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="eu">Europe</SelectItem>
          </SelectContent>
        </Select>
      </Row>
    </Section>
  );
}

function Alerts() {
  const [shown, setShown] = useState(true);
  const [opened, setOpened] = useState(0);
  return (
    <Section title="Alert">
      <Row label="Default">
        <Alert title="A new version is ready">Restart the app to finish updating.</Alert>
      </Row>
      <Row label="Info">
        <Alert color="info" title="Maintenance on Sunday">Saving will be unavailable from 02:00 to 03:00 UTC.</Alert>
      </Row>
      <Row label="Warning">
        <Alert color="warning" title="Storage is almost full">14.2 GB of 15 GB used. New files may not upload.</Alert>
      </Row>
      <Row label="Danger">
        <Alert color="danger" title="Payment failed">Your card was declined. Update it to keep your plan.</Alert>
      </Row>
      <Row label="With close">
        {shown ? (
          <Alert color="info" title="Two people joined your team" onClose={() => setShown(false)}>
            Ada and Grace can now see shared projects.
          </Alert>
        ) : (
          <Button variant="plain" onClick={() => setShown(true)}>Show the alert again</Button>
        )}
      </Row>
      <Row label="Interactive">
        <Alert title="Review 3 pending invitations" iconName="mail" onClick={() => setOpened(opened + 1)}>
          {opened ? `Opened ${opened} ${opened === 1 ? 'time' : 'times'}.` : 'The whole alert is one button.'}
        </Alert>
      </Row>
      <Row label="Text only">
        <Alert color="warning" iconName="">You have unsaved changes.</Alert>
      </Row>
    </Section>
  );
}

function Menus() {
  const [wrap, setWrap] = useState(true);
  const [minimap, setMinimap] = useState(false);
  const [sort, setSort] = useState('name');
  return (
    <>
      <Section title="DropdownMenu" note="A translucent sheet with 44px rows. A submenu opens over its own row and the parent dims.">
        <Row label="Items">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button />}>Link options</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem iconName="explore">Open</DropdownMenuItem>
              <DropdownMenuItem iconName="add_to_photos">Open in new tab</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger iconName="arrow_outward">Open in tab group</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem iconName="add_to_photos">New tab group</DropdownMenuItem>
                  <DropdownMenuItem iconName="tab">Reading</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem iconName="eyeglasses">Add to reading list</DropdownMenuItem>
              <DropdownMenuItem iconName="content_copy">Copy link</DropdownMenuItem>
              <DropdownMenuItem iconName="ios_share" disabled>Share</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem iconName="delete" color="danger">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
        <Row label="Shortcuts">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Edit</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem iconName="undo">Undo<DropdownMenuShortcut>⌘Z</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem iconName="redo">Redo<DropdownMenuShortcut>⇧⌘Z</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem iconName="content_cut">Cut<DropdownMenuShortcut>⌘X</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem iconName="content_copy">Copy<DropdownMenuShortcut>⌘C</DropdownMenuShortcut></DropdownMenuItem>
              <DropdownMenuItem iconName="content_paste">Paste<DropdownMenuShortcut>⌘V</DropdownMenuShortcut></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
        <Row label="Checks and radios">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>View</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuCheckboxItem checked={wrap} onCheckedChange={setWrap} keepOpenOnSelect>Wrap lines</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={minimap} onCheckedChange={setMinimap} keepOpenOnSelect>Show minimap</DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel inset>Sort by</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                  <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="date">Date changed</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
        <Row label="Text only">
          <DropdownMenu>
            <DropdownMenuTrigger render={<IconButton iconName="more_horiz" variant="borderless" ariaLabel="Account" />} />
            <DropdownMenuContent>
              <DropdownMenuItem description="ada@example.com">Profile</DropdownMenuItem>
              <DropdownMenuItem href="https://github.com/arfct/quantum" external>Quantum on GitHub</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
      </Section>
      <Section title="ContextMenu">
        <Row label="Area">
          <ContextMenu>
            <ContextMenuTrigger className="c-context" tabIndex={0}>
              Right-click or long-press here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem iconName="content_copy">Copy</ContextMenuItem>
              <ContextMenuItem iconName="edit">Rename</ContextMenuItem>
              <ContextMenuItem iconName="drive_file_move">Move to folder</ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem iconName="delete" color="danger">Delete</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </Row>
      </Section>
    </>
  );
}

function DiscardAll() {
  const closeAll = useCloseAllDialogs();
  return <Button color="danger" onClick={closeAll}>Delete project</Button>;
}

function Dialogs() {
  return (
    <Section title="Dialog" note="Escape, the close button and a click on the scrim close a dialog. Focus stays inside while it is open.">
      <Row label="Basic">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>People with the old link will still reach it.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <TextField variant="outline" label="Name" defaultValue="Analytical engine" />
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="plain" />}>Cancel</DialogClose>
              <DialogClose render={<Button />}>Rename</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
      <Row label="Stacked">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Project settings</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Project settings</DialogTitle>
              <DialogDescription>Analytical engine, created 3 March.</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <Switch label="Let anyone with the link view" defaultChecked />
            </DialogBody>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button variant="plain" color="danger" />}>Delete project</DialogTrigger>
                <DialogContent hideClose>
                  <DialogHeader>
                    <DialogTitle>Delete this project?</DialogTitle>
                    <DialogDescription>Its 42 files will be removed for everyone. You can't undo this.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="plain" />}>Keep project</DialogClose>
                    <DiscardAll />
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button />}>Done</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
      <Row label="Long content">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>Read the terms</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Terms of use</DialogTitle>
            </DialogHeader>
            <DialogBody tabIndex={0} aria-label="Terms of use">
              {Array.from({ length: 12 }, (_, i) => (
                <p key={i}>
                  {i + 1}. The engine weaves patterns as the loom weaves flowers and leaves. Its store holds the numbers and its mill works on them.
                </p>
              ))}
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="plain" />}>Decline</DialogClose>
              <DialogClose render={<Button />}>Accept</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
    </Section>
  );
}

function ScrollAreas() {
  const [lines, setLines] = useState(8);
  return (
    <Section title="ScrollArea">
      <Row label="Basic">
        <ScrollArea className="c-scroll" aria-label="Release notes">
          <div className="c-scroll__pad">
            {Array.from({ length: 14 }, (_, i) => (
              <Text key={i} size="sm" render={<p />}>Version 1.{14 - i}: fixed {3 + ((i * 7) % 5)} faults and made saving faster.</Text>
            ))}
          </div>
        </ScrollArea>
      </Row>
      <Row label="Auto scroll" stack>
        <ScrollArea className="c-scroll" autoScroll aria-label="Build log">
          <div className="c-scroll__pad">
            {Array.from({ length: lines }, (_, i) => (
              <Text key={i} size="sm" code render={<p />}>{String(i + 1).padStart(2, '0')} Built module {i + 1} in {40 + ((i * 13) % 50)} ms</Text>
            ))}
          </div>
        </ScrollArea>
        <div className="c-inline">
          <Button variant="outline" size="sm" onClick={() => setLines(lines + 1)}>Add a line</Button>
          <Text size="xs" variant="secondary">Scroll up and a button to return appears.</Text>
        </div>
      </Row>
    </Section>
  );
}

function Catalog() {
  const [saving, setSaving] = useState(false);
  const [pressed, setPressed] = useState(0);
  const timer = useRef<number>();
  const [snack, setSnack] = useState(true);
  const [tab, setTab] = useState(0);
  const [all, setAll] = useState([true, false, true]);
  const icons = ['home', 'favorite', 'search', 'settings', 'delete', 'share', 'add_circle', 'check_circle'];
  const save = () => {
    setSaving(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaving(false), 1600);
  };
  return (
    <div className="c-page">
      <header className="c-header">
        <div className="c-header__inner">
          <a className="c-brand" href="#top">Quantum <span>2.0</span></a>
          <ThemeSwitch />
        </div>
      </header>
      <main className="c-main" id="top">
        <Title size="xl" weight="normal" render={<h1 />}>Catalog</Title>
        <Text variant="secondary" render={<p />} className="c-lede">
          Every component in the package, in each variant, size and state. Switch the theme at the top right.
        </Text>
        <nav className="c-nav" aria-label="Sections">
          {sections.map((name) => (
            <a key={name} href={`#${name.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{name}</a>
          ))}
        </nav>

        <Foundations />

        <Section title="Icon" note="Material Symbols Outlined, by ligature name.">
          <Row label="Outlined">{icons.map((name) => <Icon key={name} name={name} />)}</Row>
          <Row label="Filled">{icons.map((name) => <Icon key={name} name={name} filled style={{ color: 'var(--primary)' }} />)}</Row>
          <Row label="Size">{[16, 20, 24, 32, 48].map((size) => <Icon key={size} name="home" size={size} />)}</Row>
          <Row label="Weight">{([100, 300, 500, 700] as const).map((weight) => <Icon key={weight} name="settings" weight={weight} />)}</Row>
          <Row label="Spin"><Icon name="progress_activity" spin /><Icon name="sync" spin /></Row>
        </Section>

        <Section title="Text">
          <Row label="Size">
            <Text size="xs">Extra small</Text>
            <Text size="sm">Small</Text>
            <Text size="md">Medium</Text>
            <Text size="lg">Large</Text>
            <Text size="xl">Extra large</Text>
          </Row>
          <Row label="Variant">
            <Text>Primary</Text>
            <Text variant="secondary">Secondary</Text>
            <Text variant="muted">Muted</Text>
          </Row>
          <Row label="Color">
            <Text>Default</Text>
            <Text color="theme">Theme</Text>
            <Text color="info">Info</Text>
            <Text color="warning">Warning</Text>
            <Text color="danger">Danger</Text>
          </Row>
          <Row label="Weight">
            <Text weight="light">Light</Text>
            <Text weight="normal">Normal</Text>
            <Text weight="medium">Medium</Text>
            <Text weight="bold">Bold</Text>
          </Row>
          <Row label="Style">
            <Text code>Monospace</Text>
            <Text uppercase letterspacing="wider" size="sm">Uppercase</Text>
          </Row>
          <Row label="Truncate">
            <Text truncate className="c-measure">This text is cut short with an ellipsis when it runs past the end of its line.</Text>
          </Row>
          <Row label="Line clamp">
            <Text lineClamp={2} className="c-measure">
              This text is held to two lines. The engine weaves patterns as the loom weaves flowers and leaves, and its store holds the numbers while its mill works on them.
            </Text>
          </Row>
          <Row label="Inherit">
            <Text size="lg" weight="bold" color="theme">Parent <Text inherit>inherited</Text> parent</Text>
          </Row>
        </Section>

        <Section title="Title">
          <Row label="Size">
            <Title size="xs">Extra small</Title>
            <Title size="sm">Small</Title>
            <Title size="md">Medium</Title>
            <Title size="lg">Large</Title>
          </Row>
          <Row label="Weight">
            <Title size="md" weight="light">Light</Title>
            <Title size="md" weight="normal">Normal</Title>
            <Title size="md" weight="medium">Medium</Title>
            <Title size="md" weight="bold">Bold</Title>
          </Row>
          <Row label="Balanced">
            <Title size="md" balanced className="c-measure">A balanced title wraps into lines of even length</Title>
          </Row>
          <Row label="Line clamp" stack>
            <Title size="md" lineClamp={1} className="c-measure">This title is held to one line however long it gets</Title>
            <Title size="md" lineClamp={2} className="c-measure">This title is held to two lines at most when it gets long enough to need a third</Title>
          </Row>
        </Section>

        <Section title="Button" note="One solid button per surface. Labels are verbs that name the result.">
          <Row label="Variant">
            <Button>Solid</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="borderless">Borderless</Button>
            <Button variant="plain">Plain</Button>
          </Row>
          <Row label="Size">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
          <Row label="With icon">
            <Button><Icon name="add" />Add item</Button>
            <Button variant="outline">Continue<Icon name="arrow_forward" /></Button>
          </Row>
          <Row label="Shape">
            <Button>Square</Button>
            <Button shape="round">Round</Button>
            <Button variant="outline" shape="round">Round</Button>
          </Row>
          <Row label="State">
            <Button disabled>Disabled</Button>
            <Button variant="outline" disabled>Disabled</Button>
            <Button loading aria-label="Saving">Save</Button>
            <Button loading loadingText="Saving">Save</Button>
            <Button variant="outline" loading={saving} onClick={save}>Save changes</Button>
          </Row>
          <Row label="Link">
            <Button href="#button">Internal link</Button>
            <Button variant="outline" href="https://github.com/arfct/quantum" external>External link<Icon name="open_in_new" /></Button>
          </Row>
          <Row label="Inverse color">
            <Button color="inverse">Continue</Button>
            <Button color="inverse" variant="outline">Continue</Button>
            <Button color="inverse" variant="borderless">Continue</Button>
            <Button color="inverse" variant="plain">Continue</Button>
          </Row>
          <Row label="Theme color">
            <Button color="theme">Publish</Button>
            <Button color="theme" variant="outline">Publish</Button>
            <Button color="theme" variant="borderless">Publish</Button>
            <Button color="theme" variant="plain">Publish</Button>
          </Row>
          <Row label="Danger color">
            <Button color="danger">Delete</Button>
            <Button color="danger" variant="outline">Delete</Button>
            <Button color="danger" variant="borderless">Delete</Button>
            <Button color="danger" variant="plain">Delete</Button>
          </Row>
          <Row label="Custom fill">
            <Button color="theme" style={{ ['--q-fill' as string]: 'var(--emerald-700)' }}>Approve</Button>
            <Button color="theme" style={{ ['--q-fill' as string]: 'var(--violet-600)' }}>Upgrade</Button>
          </Row>
        </Section>

        <Section title="IconButton" note="Name each one with ariaLabel or tooltip.">
          <Row label="Variant">
            <IconButton iconName="star" ariaLabel="Add to favourites, plain" />
            <IconButton iconName="star" variant="outline" ariaLabel="Add to favourites, outline" />
            <IconButton iconName="star" variant="borderless" ariaLabel="Add to favourites, borderless" />
            <IconButton iconName="star" variant="solid" ariaLabel="Add to favourites, solid" />
          </Row>
          <Row label="Color">
            {(['default', 'theme', 'info', 'warning', 'danger'] as const).map((color) => (
              <IconButton key={color} iconName={color === 'danger' ? 'delete' : 'star'} variant="borderless" color={color} ariaLabel={`Borderless, ${color}`} />
            ))}
          </Row>
          <Row label="Solid color">
            {(['default', 'theme', 'info', 'warning', 'danger'] as const).map((color) => (
              <IconButton key={color} iconName={color === 'danger' ? 'delete' : 'star'} variant="solid" color={color} ariaLabel={`Solid, ${color}`} />
            ))}
          </Row>
          <Row label="Size">
            <IconButton iconName="star" variant="borderless" size="sm" ariaLabel="Small" />
            <IconButton iconName="star" variant="borderless" size="md" ariaLabel="Medium" />
            <IconButton iconName="star" variant="borderless" size="lg" ariaLabel="Large" />
          </Row>
          <Row label="Shape">
            <IconButton iconName="star" variant="borderless" shape="square" ariaLabel="Square" />
            <IconButton iconName="star" variant="borderless" ariaLabel="Round" />
          </Row>
          <Row label="State">
            <IconButton iconName="star" variant="borderless" disabled ariaLabel="Disabled" />
            <IconButton iconName="star" variant="borderless" loading ariaLabel="Loading" />
            <IconButton iconName="star" variant="solid" loading ariaLabel="Loading, solid" />
          </Row>
          <Row label="Tooltip">
            <IconButton iconName="star" variant="borderless" tooltip="Add to favourites" />
            <IconButton iconName="delete" variant="borderless" tooltip="Delete" />
          </Row>
        </Section>

        <Section title="Interactive" note="Makes an element that is not a button act as one. It has no look of its own.">
          <Row label="As a card">
            <Interactive render={<Card className="q-focusable c-press" title="Quarterly report" subtitle="Edited 2 hours ago" />} onClick={() => setPressed((n) => n + 1)} />
            <Text size="sm" variant="secondary">{pressed === 0 ? 'Press the card, or focus it and press Enter.' : `Pressed ${pressed} ${pressed === 1 ? 'time' : 'times'}.`}</Text>
          </Row>
        </Section>

        <Section title="Fab" note="Red, and only for the one main action of a screen. Never for deleting.">
          <Row label="Size">
            <Fab iconName="add" aria-label="Add an item" />
            <Fab iconName="edit" size="sm" aria-label="Edit" />
          </Row>
          <Row label="Extended">
            <Fab iconName="navigation">Navigate</Fab>
            <Fab>Start a route</Fab>
          </Row>
          <Row label="State"><Fab iconName="add" disabled aria-label="Add an item, disabled" /></Row>
        </Section>

        <Chips />

        <Section title="Checkbox">
          <Row label="State">
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled" disabled defaultChecked />
          </Row>
          <Row label="Indeterminate" stack>
            <Checkbox
              label="All notifications"
              checked={all.every(Boolean)}
              indeterminate={all.some(Boolean) && !all.every(Boolean)}
              onCheckedChange={(checked) => setAll(all.map(() => checked))}
            />
            <div className="c-indent">
              {['Mentions', 'Replies', 'New followers'].map((name, i) => (
                <Checkbox key={name} label={name} checked={all[i]} onCheckedChange={(checked) => setAll(all.map((v, j) => (j === i ? checked : v)))} />
              ))}
            </div>
          </Row>
          <Row label="No label"><Checkbox aria-label="Select the row" /></Row>
          <Row label="Beside primary">
            <Checkbox label="Send me a copy" defaultChecked />
            <Switch label="Notify the team" defaultChecked />
            <Button>Send invitation</Button>
          </Row>
        </Section>

        <Section title="Switch">
          <Row label="Variant">
            <Switch aria-label="Solid, off" />
            <Switch aria-label="Solid, on" defaultChecked />
            <Switch variant="outline" aria-label="Outline, off" />
            <Switch variant="outline" aria-label="Outline, on" defaultChecked />
          </Row>
          <Row label="Theme color">
            <Switch color="theme" aria-label="Theme, solid" defaultChecked />
            <Switch color="theme" variant="outline" aria-label="Theme, outline" defaultChecked />
          </Row>
          <Row label="Size">
            <Switch size="sm" defaultChecked aria-label="Small" />
            <Switch size="md" defaultChecked aria-label="Medium" />
            <Switch size="lg" defaultChecked aria-label="Large" />
          </Row>
          <Row label="State">
            <Switch disabled aria-label="Disabled, off" />
            <Switch disabled defaultChecked aria-label="Disabled, on" />
          </Row>
          <Row label="With label"><Switch label="Send me a weekly summary" defaultChecked /></Row>
        </Section>

        <Section title="SegmentedControl">
          <Row label="Items">
            <SegmentedControl aria-label="Period" items={[{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }]} value={tab} onValueChange={setTab} />
            <SegmentedControl aria-label="Layout" items={[{ label: 'List' }, { label: 'Grid' }]} />
          </Row>
          <Row label="Links">
            <SegmentedControl aria-label="Views" items={[{ label: 'Overview', href: '#segmentedcontrol' }, { label: 'Activity', href: '#segmentedcontrol' }]} onValueChange={(_, e) => e.preventDefault()} />
          </Row>
          <Row label="On a fill">
            <div className="c-bar">
              <SegmentedControl onFill aria-label="Mailbox" items={[{ label: 'All' }, { label: 'Unread' }, { label: 'Flagged' }]} />
            </div>
          </Row>
        </Section>

        <Section title="TextField">
          <Row label="Variant">
            <TextField label="Full name" />
            <TextField variant="outline" label="Full name" />
          </Row>
          <Row label="With value">
            <TextField label="Email" type="email" defaultValue="ada@example.com" helperText="We send receipts here." />
            <TextField variant="outline" label="City" defaultValue="London" />
          </Row>
          <Row label="State">
            <TextField label="Email" defaultValue="ada@" error helperText="Enter a full email address." />
            <TextField variant="outline" label="Team name" disabled defaultValue="Engines" />
          </Row>
        </Section>

        <Selects />
        <Alerts />

        <Section title="Card">
          <Row label="Variant">
            <Card title="Outline" subtitle="Lies on the page" actions={<><Button variant="plain">Share</Button><Button variant="plain">Open</Button></>}>
              A hairline border and no shadow.
            </Card>
            <Card variant="elevated" title="Elevated" subtitle="Floats above the page" actions={<><Button variant="plain">Share</Button><Button variant="plain">Open</Button></>}>
              A neutral shadow and no border.
            </Card>
          </Row>
          <Row label="With media">
            <Card media title="Trip to Kyoto" subtitle="12 photos, 3 notes" actions={<Button variant="plain">View album</Button>} />
          </Row>
        </Section>

        <Section title="Tooltip" note="Shown on hover and on keyboard focus.">
          <Row label="Side">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <Tooltip key={side}>
                <TooltipTrigger render={<Button variant="outline" />}>{side[0].toUpperCase() + side.slice(1)}</TooltipTrigger>
                <TooltipContent side={side}>Shown on the {side}</TooltipContent>
              </Tooltip>
            ))}
          </Row>
          <Row label="On an icon button">
            <IconButton iconName="content_copy" tooltip="Copy the link" />
            <IconButton iconName="archive" tooltip="Archive" />
          </Row>
        </Section>

        <Menus />
        <Dialogs />
        <ScrollAreas />

        <Section title="Snackbar">
          <Row label="Message"><Snackbar message="Draft saved" /></Row>
          <Row label="With action">
            {snack ? (
              <Snackbar message="Conversation archived" action="Undo" onAction={() => setSnack(false)} />
            ) : (
              <Button variant="plain" onClick={() => setSnack(true)}>Archive again</Button>
            )}
          </Row>
        </Section>

        <Section title="Spinner">
          <Row label="Size">
            <Spinner size="xs" aria-label="Loading" />
            <Spinner size="sm" aria-label="Loading" />
            <Spinner size="md" aria-label="Loading" />
            <Spinner size="lg" aria-label="Loading" />
          </Row>
          <Row label="Color">
            <Spinner style={{ color: 'var(--primary)' }} aria-label="Loading" />
            <Spinner style={{ color: 'var(--text-medium)' }} aria-label="Loading" />
            <Spinner style={{ color: 'var(--error)' }} aria-label="Loading" />
          </Row>
          <Row label="Stroke">
            <Spinner strokeWidth={3} aria-label="Loading" />
            <Spinner strokeWidth={7} aria-label="Loading" />
          </Row>
        </Section>

        <Section title="BottomNavigation">
          <Row label="Items">
            <BottomNavigation
              aria-label="Example destinations"
              items={[
                { iconName: 'home', label: 'Home' },
                { iconName: 'search', label: 'Search' },
                { iconName: 'favorite', label: 'Saved' },
                { iconName: 'person', label: 'Profile' },
              ]}
            />
          </Row>
        </Section>

        <Section title="Sample screen" note="The components together on a phone screen. The app bar is example markup.">
          <Row label="Inbox"><SampleScreen /></Row>
        </Section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider storageKey="quantum-catalog-theme" defaultTheme={paramTheme ?? 'system'}>
      <Catalog />
    </ThemeProvider>
  </StrictMode>,
);
