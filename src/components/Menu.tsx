import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';
import { Icon } from './Icon';
import { cx } from './utils';

type CloseRef = RefObject<(() => void) | null>;

/** What a panel tells the submenus inside it: the theme to draw in, and where to register the one that is open. */
const PanelContext = createContext<{ theme?: string; openChild: { current: (() => void) | null } } | null>(null);

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Called on a click on this panel while one of its submenus is open. */
  openChild: CloseRef;
}

const Panel = forwardRef<HTMLDivElement, PanelProps>(function Panel({ openChild, className, children, ...rest }, ref) {
  return (
    <BaseMenu.Popup
      {...rest}
      ref={ref}
      className={cx('q-menu', className)}
      onClickCapture={(e: MouseEvent<HTMLDivElement>) => {
        rest.onClickCapture?.(e);
        // Clicks in a submenu reach this handler through React, so check the DOM. A click on the dimmed parent only
        // closes the submenu; it must not run the item under the pointer.
        if (!openChild.current || !e.currentTarget.contains(e.target as Node)) return;
        e.preventDefault();
        e.stopPropagation();
        openChild.current();
      }}
    >
      {children}
    </BaseMenu.Popup>
  );
});

interface MenuBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** MenuItem, MenuCheckboxItem, MenuRadioGroup, MenuGroup, Submenu and MenuSeparator. */
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export interface MenuProps extends MenuBaseProps {
  /** The button that opens the menu, such as a Button. It must forward its ref and accept button attributes. */
  trigger: ReactElement;
  /** The edge of the trigger the menu lines up with. Default start. */
  align?: 'start' | 'center' | 'end';
  /** The side of the trigger the menu opens on, when there is room. Default bottom. */
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export interface ContextMenuProps extends MenuBaseProps {
  /** The element that opens the menu on right click or long press. It must forward its ref. */
  trigger: ReactElement;
}

/** The panel is drawn at the end of <body>, outside any themed ancestor, so it copies the trigger's theme. */
function themeOf(element: Element | null) {
  return element?.closest<HTMLElement>('[data-theme]')?.dataset.theme;
}

/** The ref is the menu panel; other HTML attributes go to it as well. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu(
  { trigger, align = 'start', side = 'bottom', open, defaultOpen, onOpenChange, children, ...rest },
  ref,
) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openChild = useRef<(() => void) | null>(null);
  const [theme, setTheme] = useState<string>();
  useEffect(() => setTheme(themeOf(triggerRef.current)), [open]);
  return (
    <BaseMenu.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        setTheme(themeOf(triggerRef.current));
        onOpenChange?.(next);
      }}
    >
      <BaseMenu.Trigger ref={triggerRef} render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner className="q-menu-positioner" data-theme={theme} side={side} align={align} sideOffset={8} collisionPadding={8}>
          <PanelContext.Provider value={{ theme, openChild }}>
            <Panel {...rest} ref={ref} openChild={openChild}>
              {children}
            </Panel>
          </PanelContext.Provider>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
});

/** The ref is the menu panel; other HTML attributes go to it as well. */
export const ContextMenu = forwardRef<HTMLDivElement, ContextMenuProps>(function ContextMenu(
  { trigger, open, defaultOpen, onOpenChange, children, ...rest },
  ref,
) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const openChild = useRef<(() => void) | null>(null);
  const [theme, setTheme] = useState<string>();
  useEffect(() => setTheme(themeOf(triggerRef.current)), [open]);
  return (
    <BaseContextMenu.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        setTheme(themeOf(triggerRef.current));
        onOpenChange?.(next);
      }}
    >
      <BaseContextMenu.Trigger
        ref={triggerRef}
        render={trigger}
        onTouchEnd={(e) => {
          // After a long press, lifting the finger would click the item that opened under it.
          if (e.currentTarget.hasAttribute('data-popup-open')) e.preventDefault();
        }}
      />
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner className="q-menu-positioner" data-theme={theme} collisionPadding={8}>
          <PanelContext.Provider value={{ theme, openChild }}>
            <Panel {...rest} ref={ref} openChild={openChild}>
              {children}
            </Panel>
          </PanelContext.Provider>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
});

function Row({ icon, trailing, children }: { icon?: ReactNode; trailing?: string; children: ReactNode }) {
  return (
    <>
      <span className="q-menu__lead">{icon}</span>
      <span className="q-menu__label q-label">{children}</span>
      {trailing ? <Icon className="q-menu__trail" name={trailing} size={20} weight={500} /> : null}
    </>
  );
}

interface ItemBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  disabled?: boolean;
  /** Close the menu on click. */
  closeOnClick?: boolean;
}

export interface MenuItemProps extends ItemBaseProps {
  /** Leading Material Symbols Outlined name, 24px. */
  icon?: string;
  /** Renders a link. A link can't be disabled. */
  href?: string;
  target?: string;
  rel?: string;
  /** For an action that deletes something: the label and icon take the error colour. */
  destructive?: boolean;
}

export const MenuItem = forwardRef<HTMLElement, MenuItemProps>(function MenuItem(
  { icon, href, target, rel, destructive, disabled, closeOnClick = true, className, children, ...rest },
  ref,
) {
  const classes = cx('q-menu__item', destructive && 'q-menu__item--destructive', className);
  const row = <Row icon={icon ? <Icon name={icon} /> : null}>{children}</Row>;
  if (href !== undefined) {
    return (
      <BaseMenu.LinkItem {...rest} ref={ref as RefObject<HTMLAnchorElement>} href={href} target={target} rel={rel} closeOnClick={closeOnClick} className={classes}>
        {row}
      </BaseMenu.LinkItem>
    );
  }
  return (
    <BaseMenu.Item {...rest} ref={ref} disabled={disabled} closeOnClick={closeOnClick} className={classes}>
      {row}
    </BaseMenu.Item>
  );
});

export interface MenuCheckboxItemProps extends ItemBaseProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
}

/** An option that is on or off. A check takes the icon's place when it is on. The menu stays open on click. */
export const MenuCheckboxItem = forwardRef<HTMLElement, MenuCheckboxItemProps>(function MenuCheckboxItem(
  { onChange, className, children, ...rest },
  ref,
) {
  return (
    <BaseMenu.CheckboxItem {...rest} ref={ref} onCheckedChange={(checked) => onChange?.(checked)} className={cx('q-menu__item', className)}>
      <Row icon={<BaseMenu.CheckboxItemIndicator keepMounted className="q-menu__check" render={<Icon name="check" />} />}>{children}</Row>
    </BaseMenu.CheckboxItem>
  );
});

export interface MenuRadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

/** A set of MenuRadioItems of which one is chosen. Name it with aria-label. */
export const MenuRadioGroup = forwardRef<HTMLDivElement, MenuRadioGroupProps>(function MenuRadioGroup({ onChange, ...rest }, ref) {
  return <BaseMenu.RadioGroup {...rest} ref={ref} onValueChange={(value: string) => onChange?.(value)} />;
});

export interface MenuRadioItemProps extends ItemBaseProps {
  value: string;
}

export const MenuRadioItem = forwardRef<HTMLElement, MenuRadioItemProps>(function MenuRadioItem(
  { closeOnClick = true, className, children, ...rest },
  ref,
) {
  return (
    <BaseMenu.RadioItem {...rest} ref={ref} closeOnClick={closeOnClick} className={cx('q-menu__item', className)}>
      <Row icon={<BaseMenu.RadioItemIndicator keepMounted className="q-menu__check" render={<Icon name="check" />} />}>{children}</Row>
    </BaseMenu.RadioItem>
  );
});

export interface MenuGroupProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
}

/** Items under a small heading. */
export const MenuGroup = forwardRef<HTMLDivElement, MenuGroupProps>(function MenuGroup({ label, children, ...rest }, ref) {
  return (
    <BaseMenu.Group {...rest} ref={ref}>
      <BaseMenu.GroupLabel className="q-menu__heading">{label}</BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  );
});

export const MenuSeparator = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function MenuSeparator({ className, ...rest }, ref) {
  return <BaseMenu.Separator {...rest} ref={ref} className={cx('q-menu__separator', className)} />;
});

export interface SubmenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The row that opens the submenu, repeated as its heading. */
  label: string;
  icon?: string;
  disabled?: boolean;
  children: ReactNode;
}

const PADDING = 8;
const OVERHANG = 8;

/** Opens over its own row, on click. The heading row closes it again. The ref is the submenu panel. */
export const Submenu = forwardRef<HTMLDivElement, SubmenuProps>(function Submenu({ label, icon, disabled, children, className, ...rest }, ref) {
  const [open, setOpen] = useState(false);
  const parent = useContext(PanelContext);
  const openChild = useRef<(() => void) | null>(null);
  const parentChild = parent?.openChild;
  useEffect(() => {
    if (!open || !parentChild) return;
    const close = () => setOpen(false);
    parentChild.current = close;
    return () => {
      if (parentChild.current === close) parentChild.current = null;
    };
  }, [open, parentChild]);
  const leading = icon ? <Icon name={icon} /> : null;
  return (
    <BaseMenu.SubmenuRoot open={open} onOpenChange={setOpen}>
      <BaseMenu.SubmenuTrigger className="q-menu__item" disabled={disabled} openOnHover={false} label={label}>
        <Row icon={leading} trailing="chevron_right">{label}</Row>
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal>
        <BaseMenu.Positioner
          className="q-menu-positioner"
          data-theme={parent?.theme}
          side="bottom"
          align="start"
          sideOffset={({ anchor }) => -anchor.height - PADDING}
          alignOffset={-PADDING - OVERHANG}
          collisionAvoidance={{ side: 'shift', align: 'shift' }}
          collisionPadding={8}
        >
          <PanelContext.Provider value={{ theme: parent?.theme, openChild }}>
            <Panel {...rest} ref={ref} openChild={openChild} className={cx('q-menu--sub', className)}>
              <BaseMenu.Item className="q-menu__item q-menu__item--heading" closeOnClick={false} aria-expanded onClick={() => setOpen(false)}>
                <Row icon={leading} trailing="expand_more">{label}</Row>
              </BaseMenu.Item>
              <MenuSeparator className="q-menu__separator--inset" />
              {children}
            </Panel>
          </PanelContext.Provider>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  );
});
