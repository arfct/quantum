import { StrictMode, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import '../dist/tokens.css';
import '../src/styles/quantum.css';
import './gallery.css';
import './before.css';
import './next.css';
import './euclid.css';
import euclidPalette from '../palette/euclid-palette.css?raw';
import {
  BottomNavigation,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  Fab,
  Icon,
  Snackbar,
  Switch,
  TextField,
} from '../src';

/* The page compares three states of the system. "after" is the package as it is. "before" and "next" are example-only
   stylesheets (before.css, next.css) scoped under attributes on <html>, so nothing here changes the package. */
type Variant = 'before' | 'after' | 'next';
const variants: { id: Variant; label: string }[] = [
  { id: 'before', label: 'Before' },
  { id: 'after', label: 'Current' },
  { id: 'next', label: 'Proposals' },
];
const proposals = [
  { id: 'labels', label: 'Sentence-case labels', note: 'Button and extended FAB labels drop uppercase and 1.25px tracking.' },
  { id: 'cards', label: 'Hairline cards', note: 'Cards take a divider border and no shadow.' },
  { id: 'switch', label: 'Inset switch', note: 'A 40 by 24px track with the thumb inside it.' },
  { id: 'fields', label: 'Bordered fields', note: 'The filled field gets a full border and four corners, and loses the underline.' },
  { id: 'height', label: '40px buttons', note: 'Button height 36px to 40px, side padding 16px to 20px.' },
];
const notes: Record<Variant, string[]> = {
  before: [
    'Neutral grey shadows under contained buttons and FABs.',
    'App bar at elevation 4, bottom navigation at elevation 8.',
    'Icons at weight 400.',
    'Corners at 4px.',
  ],
  after: [
    'Bars and colour regions are flush. A bar in the surface colour has a hairline on its content edge.',
    'Contained buttons and FABs cast a shadow in a darker shade of their own fill.',
    'Icons at weight 300.',
    'Corners at 6px on buttons, fields and snackbars, 8px on cards and dialogs.',
  ],
  next: ['The current version, plus the proposals ticked below. Each one is separate.'],
};

type Palette = 'tailwind' | 'euclid-500' | 'euclid-550';
const palettes: { id: Palette; label: string }[] = [
  { id: 'tailwind', label: 'Tailwind' },
  { id: 'euclid-500', label: 'Euclid 500' },
  { id: 'euclid-550', label: 'Euclid 550' },
];
/* The generated palette declares its steps on :root. Here they apply only while a Euclid option is on. */
const euclidStyle = document.createElement('style');
euclidStyle.textContent = euclidPalette.replace(/:root/g, 'html[data-palette^="euclid"]');
document.head.append(euclidStyle);

const params = new URLSearchParams(location.search);
const initialPalette = palettes.find((p) => p.id === params.get('palette'))?.id ?? 'tailwind';
const initialVariant = (['before', 'after', 'next'] as Variant[]).find((v) => v === params.get('variant')) ?? 'after';
const initialNext = params.has('next')
  ? (params.get('next') ?? '').split(',').filter(Boolean)
  : proposals.map((p) => p.id);

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="overline">{title}</h2>
      {children}
    </section>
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
function SampleScreen({ scroll }: { scroll: number }) {
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (body.current) body.current.scrollTop = scroll;
  }, [scroll]);
  return (
    <div className="x-phone">
      <div className="x-status" aria-hidden="true">
        <span>9:41</span>
      </div>
      <header className="x-appbar">
        <button type="button" className="x-iconbtn q-state q-focusable" aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <h3 className="headline6">Inbox</h3>
        <button type="button" className="x-iconbtn q-state q-focusable" aria-label="Search">
          <Icon name="search" />
        </button>
        <button type="button" className="x-iconbtn q-state q-focusable" aria-label="More options">
          <Icon name="more_vert" />
        </button>
      </header>
      <div className="x-body" ref={body} tabIndex={0} role="region" aria-label="Messages">
        <div className="x-filters">
          <Chip selected>Unread</Chip>
          <Chip icon="star">Starred</Chip>
          <Chip icon="attach_file">Files</Chip>
        </div>
        <Card
          className="x-feature"
          media
          title="Storage is almost full"
          subtitle="14.2 GB of 15 GB used"
          actions={
            <>
              <Button variant="contained">Free up space</Button>
              <Button>Not now</Button>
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
      </div>
      <Fab className="x-fab" icon="edit" aria-label="Write a message" />
      <BottomNavigation
        items={[
          { icon: 'inbox', label: 'Inbox' },
          { icon: 'send', label: 'Sent' },
          { icon: 'settings', label: 'Settings' },
        ]}
      />
    </div>
  );
}

function Gallery() {
  const [dark, setDark] = useState(params.get('theme') === 'dark');
  const [variant, setVariant] = useState<Variant>(initialVariant);
  const [palette, setPalette] = useState<Palette>(initialPalette);
  const [next, setNext] = useState<string[]>(initialNext);
  const icons = ['home', 'favorite', 'search', 'settings', 'delete', 'share', 'add_circle', 'check_circle'];

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = dark ? 'dark' : 'light';
    root.dataset.variant = variant;
    root.dataset.palette = palette;
    if (variant === 'next') root.dataset.next = next.join(' ');
    else delete root.dataset.next;
  }, [dark, variant, palette, next]);

  return (
    <main className="gallery">
      <header>
        <h1 className="headline4">Quantum</h1>
        <div className="x-controls">
          <div className="x-seg" role="group" aria-label="Version">
            {variants.map((v) => (
              <button key={v.id} type="button" aria-pressed={variant === v.id} onClick={() => setVariant(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="x-seg" role="group" aria-label="Palette">
            {palettes.map((p) => (
              <button key={p.id} type="button" aria-pressed={palette === p.id} onClick={() => setPalette(p.id)}>
                {p.label}
              </button>
            ))}
          </div>
          <div className="x-seg" role="group" aria-label="Theme">
            <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>Light</button>
            <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>Dark</button>
          </div>
        </div>
      </header>

      <div className="x-notes">
        <ul>
          {notes[variant].map((n) => <li key={n}>{n}</li>)}
        </ul>
        {variant === 'next' ? (
          <div className="x-proposals">
            {proposals.map((p, i) => (
              <label key={p.id}>
                <input
                  type="checkbox"
                  checked={next.includes(p.id)}
                  onChange={(e) => setNext(e.target.checked ? [...next, p.id] : next.filter((x) => x !== p.id))}
                />
                <span>
                  <b>{i + 1}. {p.label}</b>
                  <span>{p.note}</span>
                </span>
              </label>
            ))}
          </div>
        ) : null}
      </div>

      <Section title="Sample screen">
        <div className="x-stage">
          <SampleScreen scroll={0} />
          <SampleScreen scroll={150} />
        </div>
        <p className="caption x-caption">Left: at the top. Right: scrolled, with content under both bars.</p>
      </Section>

      <Section title="Icon">
        <div className="row" style={{ color: 'var(--text-medium)', gap: 16 }}>
          {icons.map((n) => <Icon key={n} name={n} />)}
        </div>
        <div className="row" style={{ color: 'var(--primary)', gap: 16 }}>
          {icons.map((n) => <Icon key={n} name={n} fill />)}
        </div>
        <div className="row" style={{ color: 'var(--text-high)', gap: 16, alignItems: 'flex-end' }}>
          <Icon name="home" size={18} />
          <Icon name="home" />
          <Icon name="home" size={36} />
          <Icon name="home" size={48} />
          <span className="body2" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Icon name="schedule" size={18} /> Opens at 9:00
          </span>
        </div>
      </Section>

      <Section title="Button">
        <div className="row">
          <Button variant="contained">Save</Button>
          <Button variant="contained" icon="add">Add item</Button>
          <Button variant="outlined">Preview</Button>
          <Button>Cancel</Button>
          <Button variant="contained" disabled>Disabled</Button>
        </div>
        <div className="row">
          <Button variant="contained" style={{ '--q-fill': 'var(--emerald-700)' } as CSSProperties}>Custom fill</Button>
          <Button variant="contained" style={{ '--q-fill': 'var(--violet-600)' } as CSSProperties}>Custom fill</Button>
          <span className="caption" style={{ color: 'var(--text-medium)' }}>Setting --q-fill changes the fill and its shadow.</span>
        </div>
      </Section>

      <Section title="Fab">
        <div className="row" style={{ gap: 16 }}>
          <Fab icon="add" aria-label="Create" />
          <Fab icon="edit" mini aria-label="Edit" />
          <Fab icon="navigation" label="Navigate" />
          <Fab icon="add" aria-label="Create, unavailable" disabled />
        </div>
      </Section>

      <Section title="Card">
        <div className="row" style={{ alignItems: 'flex-start', gap: 16 }}>
          <Card
            media
            title="Our changing planet"
            subtitle="by Kurt Wagner"
            actions={<><Button>Read</Button><Button>Bookmark</Button></>}
          >
            Visit ten places on our planet that are undergoing the biggest changes today.
          </Card>
          <Card outlined title="Outlined card" subtitle="No elevation" style={{ width: 280 }}>
            Use outlined cards to group content without adding depth.
          </Card>
        </div>
      </Section>

      <Section title="TextField">
        <div className="row" style={{ gap: 24, alignItems: 'flex-start' }}>
          <TextField label="Name" defaultValue="Ada Lovelace" helperText="As shown on your ID" />
          <TextField label="Email" variant="outlined" helperText="We never share it" />
          <TextField label="Password" type="password" defaultValue="abc" error helperText="Use 8 or more characters" />
        </div>
      </Section>

      <Section title="Chip">
        <div className="row">
          <Chip icon="place">Nearby</Chip>
          <Chip selected>Vegetarian</Chip>
          <Chip selected={false}>Open now</Chip>
          <Chip outlined icon="event">Set date</Chip>
        </div>
      </Section>

      <Section title="Checkbox and Switch">
        <div className="row">
          <Checkbox label="Email updates" defaultChecked />
          <Checkbox label="SMS updates" />
          <Checkbox label="Unavailable" disabled />
        </div>
        <div className="row">
          <Switch label="Wi-Fi" defaultChecked />
          <Switch label="Bluetooth" />
          <Switch label="Airplane mode" disabled />
        </div>
      </Section>

      <Section title="BottomNavigation">
        <div className="col">
          <BottomNavigation
            items={[
              { icon: 'restore', label: 'Recents' },
              { icon: 'favorite', label: 'Favorites' },
              { icon: 'location_on', label: 'Nearby' },
            ]}
          />
        </div>
      </Section>

      <Section title="Dialog">
        <Dialog contained title="Discard draft?" actions={<><Button>Cancel</Button><Button>Discard</Button></>}>
          Your unsent message will be deleted. This cannot be undone.
        </Dialog>
      </Section>

      <Section title="Snackbar">
        <div className="row">
          <Snackbar message="Photo archived" action="Undo" />
        </div>
      </Section>

      <Section title="Corners">
        <div className="tiles">
          <figure>
            <div className="tile rounded-continuous" style={{ background: 'var(--primary)' }} />
            <figcaption className="caption">Continuous, 24px</figcaption>
          </figure>
          <figure>
            <div className="tile rounded-continuous" style={{ width: 192, background: 'var(--fab)' }} />
            <figcaption className="caption">Continuous, 24px on 192 × 96</figcaption>
          </figure>
          <figure>
            <div
              className="tile rounded-continuous"
              style={{ background: 'var(--slate-700)', ['--squircle-radius' as string]: '12px' }}
            />
            <figcaption className="caption">Continuous, 12px</figcaption>
          </figure>
          <figure>
            <div className="tile rounded-squircle" style={{ background: 'var(--secondary)' }} />
            <figcaption className="caption">Squircle, 24px</figcaption>
          </figure>
          <figure>
            <div className="tile squircle-icon" style={{ background: 'var(--slate-700)' }} />
            <figcaption className="caption">Icon mask, 26%</figcaption>
          </figure>
        </div>
      </Section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
