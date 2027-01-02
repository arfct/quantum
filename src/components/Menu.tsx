import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { Menu as Base } from '@base-ui/react/menu';
import {
  Children,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from 'react';
import { Icon } from './Icon';
import { AnchorContext, cx, useAnchorRef, useThemeRef } from './utils';

type CloseRef = { current: (() => void) | null };

/** What a panel tells the submenus inside it: where to register the one that is open. */
const PanelContext = createContext<CloseRef | null>(null);
/** True under a ContextMenu, whose panel opens at the pointer and takes no side or offset. */
const AtPointerContext = createContext(false);
/** What a MenuSub shares between its trigger and its content. */
const SubContext = createContext<{ close: () => void; heading: { current: ReactNode } } | null>(null);

export type DropdownMenuProps = ComponentPropsWithoutRef<typeof Base.Root>;

/** A menu that opens from a button. Holds a DropdownMenuTrigger and a DropdownMenuContent. */
export function DropdownMenu(props: DropdownMenuProps) {
  const anchor = useRef<Element | null>(null);
  return (
    <AnchorContext.Provider value={anchor}>
      <Base.Root {...props} />
    </AnchorContext.Provider>
  );
}

export type DropdownMenuTriggerProps = ComponentPropsWithoutRef<typeof Base.Trigger>;

/** A button by default; pass a Button or IconButton as `render`. */
export const DropdownMenuTrigger = forwardRef<HTMLElement, DropdownMenuTriggerProps>(function DropdownMenuTrigger(props, ref) {
  const anchorRef = useAnchorRef(ref);
  return <Base.Trigger {...props} ref={anchorRef} />;
});

export type ContextMenuProps = ComponentPropsWithoutRef<typeof BaseContextMenu.Root>;

/** A menu that opens on right click or long press. Holds a ContextMenuTrigger and a ContextMenuContent. */
export function ContextMenu(props: ContextMenuProps) {
  const anchor = useRef<Element | null>(null);
  return (
    <AnchorContext.Provider value={anchor}>
      <AtPointerContext.Provider value>
        <BaseContextMenu.Root {...props} />
      </AtPointerContext.Provider>
    </AnchorContext.Provider>
  );
}

export type ContextMenuTriggerProps = ComponentPropsWithoutRef<typeof BaseContextMenu.Trigger>;

/** The area that opens the menu. A <div> by default; pass another element as `render`. */
export const ContextMenuTrigger = forwardRef<HTMLDivElement, ContextMenuTriggerProps>(function ContextMenuTrigger(props, ref) {
  const anchorRef = useAnchorRef(ref);
  return (
    <BaseContextMenu.Trigger
      {...props}
      ref={anchorRef}
      onTouchEnd={(e) => {
        props.onTouchEnd?.(e);
        // After a long press, lifting the finger would click the item that opened under it.
        if (e.currentTarget.hasAttribute('data-popup-open')) e.preventDefault();
      }}
    />
  );
});

type PopupProps = Omit<ComponentPropsWithoutRef<typeof Base.Popup>, 'className'> & { className?: string };
type PositionerProps = ComponentPropsWithoutRef<typeof Base.Positioner>;
type Placement = Partial<Pick<PositionerProps, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'collisionPadding'>>;

const Panel = forwardRef<HTMLDivElement, PopupProps>(function Panel({ className, ...rest }, ref) {
  const openChild = useRef<(() => void) | null>(null);
  return (
    <PanelContext.Provider value={openChild}>
      <Base.Popup
        {...rest}
        ref={ref}
        className={cx('q-menu', className)}
        onClickCapture={(e) => {
          rest.onClickCapture?.(e);
          // Clicks in a submenu reach this handler through React, so check the DOM. A click on the dimmed parent only
          // closes the submenu; it must not run the item under the pointer.
          if (!openChild.current || !e.currentTarget.contains(e.target as Node)) return;
          e.preventDefault();
          e.stopPropagation();
          openChild.current();
        }}
      />
    </PanelContext.Provider>
  );
});

export interface MenuContentProps extends PopupProps, Placement {
  /** Where the panel is drawn. Default <body>. */
  container?: HTMLElement | null;
}

/** The panel, drawn at the end of <body>. The ref is the element with role="menu"; other attributes go to it as well. */
export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>(function MenuContent(
  { side, align, sideOffset, alignOffset, collisionPadding = 8, container, ...rest },
  ref,
) {
  const themeRef = useThemeRef();
  const atPointer = useContext(AtPointerContext);
  const placement = atPointer ? { side, align, sideOffset, alignOffset } : { side: side ?? 'bottom', align: align ?? 'start', sideOffset: sideOffset ?? 8, alignOffset };
  return (
    <Base.Portal container={container ?? undefined}>
      <Base.Positioner className="q-menu-positioner" ref={themeRef} {...placement} collisionPadding={collisionPadding}>
        <Panel {...rest} ref={ref} />
      </Base.Positioner>
    </Base.Portal>
  );
});

export interface MenuShortcutProps extends HTMLAttributes<HTMLSpanElement> {}

/** A key combination at the end of a row, as a reminder. It does not bind the keys. */
export function MenuShortcut({ className, ...rest }: MenuShortcutProps) {
  return <span {...rest} className={cx('q-menu__shortcut', className)} />;
}

interface RowProps {
  lead?: ReactNode;
  description?: ReactNode;
  trailing?: string;
  children: ReactNode;
}

/** Lays a row out as icon column, label and end. A MenuShortcut among the children goes to the end. */
function Row({ lead, description, trailing, children }: RowProps) {
  const label: ReactNode[] = [];
  const end: ReactNode[] = [];
  Children.forEach(children, (child) => (isValidElement(child) && child.type === MenuShortcut ? end : label).push(child));
  return (
    <>
      <span className="q-menu__lead">{lead}</span>
      <span className="q-menu__text">
        <span className="q-menu__label q-label">{label}</span>
        {description ? <span className="q-menu__description">{description}</span> : null}
      </span>
      {end}
      {trailing ? <Icon className="q-menu__trail" name={trailing} size={20} weight={500} /> : null}
    </>
  );
}

interface RowOptions {
  /** Leading Material Symbols Outlined name, 24px. When one row has an icon, every label in the menu lines up after it. */
  iconName?: string;
  /** Lines the label up after the icon column when no row in the menu has an icon. */
  inset?: boolean;
  /** A second line under the label. */
  description?: ReactNode;
  className?: string;
}

const itemClass = ({ inset, className }: RowOptions, ...more: Array<string | false | undefined>) =>
  cx('q-menu__item', inset && 'q-menu__item--inset', ...more, className);

export interface MenuItemProps extends Omit<ComponentPropsWithoutRef<typeof Base.Item>, 'className' | 'color'>, RowOptions {
  /** danger is for an action that deletes something: the label and icon take the error colour. */
  color?: 'default' | 'danger';
  /** Renders a link. A link can't be disabled. */
  href?: string;
  /** With href: opens in a new tab. */
  external?: boolean;
}

export const MenuItem = forwardRef<HTMLElement, MenuItemProps>(function MenuItem(
  { iconName, inset, description, color, href, external, className, children, ...rest },
  ref,
) {
  const classes = itemClass({ inset, className }, color === 'danger' && 'q-menu__item--danger');
  const row = (
    <Row lead={iconName ? <Icon name={iconName} /> : null} description={description}>
      {children}
    </Row>
  );
  if (href !== undefined) {
    const { disabled: _, ...link } = rest;
    return (
      <Base.LinkItem {...(link as object)} ref={ref as RefObject<HTMLAnchorElement>} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)} closeOnClick={rest.closeOnClick ?? true} className={classes}>
        {row}
      </Base.LinkItem>
    );
  }
  return (
    <Base.Item {...rest} ref={ref} className={classes}>
      {row}
    </Base.Item>
  );
});

export interface MenuCheckboxItemProps extends Omit<ComponentPropsWithoutRef<typeof Base.CheckboxItem>, 'className'>, Omit<RowOptions, 'iconName'> {
  /** Leaves the menu open after a click. */
  keepOpenOnSelect?: boolean;
}

/** An option that is on or off. A check shows in the icon column when it is on. */
export const MenuCheckboxItem = forwardRef<HTMLElement, MenuCheckboxItemProps>(function MenuCheckboxItem(
  { keepOpenOnSelect, inset, description, className, children, ...rest },
  ref,
) {
  return (
    <Base.CheckboxItem closeOnClick={!keepOpenOnSelect} {...rest} ref={ref} className={itemClass({ inset, className })}>
      <Row lead={<Base.CheckboxItemIndicator keepMounted className="q-menu__check" render={<Icon name="check" />} />} description={description}>
        {children}
      </Row>
    </Base.CheckboxItem>
  );
});

/** A set of MenuRadioItems of which one is chosen. Name it with aria-label. */
export const MenuRadioGroup = Base.RadioGroup;
export type MenuRadioGroupProps = ComponentPropsWithoutRef<typeof Base.RadioGroup>;

export interface MenuRadioItemProps extends Omit<ComponentPropsWithoutRef<typeof Base.RadioItem>, 'className'>, Omit<RowOptions, 'iconName'> {}

export const MenuRadioItem = forwardRef<HTMLElement, MenuRadioItemProps>(function MenuRadioItem(
  { inset, description, className, children, ...rest },
  ref,
) {
  return (
    <Base.RadioItem {...rest} ref={ref} className={itemClass({ inset, className })}>
      <Row lead={<Base.RadioItemIndicator keepMounted className="q-menu__check" render={<Icon name="check" />} />} description={description}>
        {children}
      </Row>
    </Base.RadioItem>
  );
});

/** Groups items; put a MenuLabel first to name the group. */
export const MenuGroup = Base.Group;
export type MenuGroupProps = ComponentPropsWithoutRef<typeof Base.Group>;

export interface MenuLabelProps extends Omit<ComponentPropsWithoutRef<typeof Base.GroupLabel>, 'className'> {
  /** Lines the heading up with the labels after the icon column. */
  inset?: boolean;
  className?: string;
}

/** A small heading inside a MenuGroup. */
export const MenuLabel = forwardRef<HTMLDivElement, MenuLabelProps>(function MenuLabel({ inset, className, ...rest }, ref) {
  return <Base.GroupLabel {...rest} ref={ref} className={cx('q-menu__heading', inset && 'q-menu__heading--inset', className)} />;
});

export type MenuSeparatorProps = Omit<ComponentPropsWithoutRef<typeof Base.Separator>, 'className'> & { className?: string };

export const MenuSeparator = forwardRef<HTMLDivElement, MenuSeparatorProps>(function MenuSeparator({ className, ...rest }, ref) {
  return <Base.Separator {...rest} ref={ref} className={cx('q-menu__separator', className)} />;
});

export const MenuPortal = Base.Portal;

export type MenuSubProps = ComponentPropsWithoutRef<typeof Base.SubmenuRoot>;

/** A submenu: a MenuSubTrigger row and a MenuSubContent that opens over it. Use one level. */
export function MenuSub({ open, defaultOpen, onOpenChange, actionsRef, ...rest }: MenuSubProps) {
  const [inner, setInner] = useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const heading = useRef<ReactNode>(null);
  const handle = useRef(onOpenChange);
  handle.current = onOpenChange;
  const ownActions = useRef<Base.Root.Actions | null>(null);
  const actions = actionsRef ?? ownActions;
  // Closing goes through Base UI, so onOpenChange hears of it and a controlled submenu can close.
  const sub = useMemo(() => ({ heading, close: () => actions.current?.close() }), [actions]);
  const parentChild = useContext(PanelContext);
  useEffect(() => {
    if (!isOpen || !parentChild) return;
    parentChild.current = sub.close;
    return () => {
      if (parentChild.current === sub.close) parentChild.current = null;
    };
  }, [isOpen, parentChild, sub]);
  return (
    <SubContext.Provider value={sub}>
      <Base.SubmenuRoot
        {...rest}
        actionsRef={actions}
        open={isOpen}
        onOpenChange={(next, details) => {
          setInner(next);
          handle.current?.(next, details);
        }}
      />
    </SubContext.Provider>
  );
}

export interface MenuSubTriggerProps extends Omit<ComponentPropsWithoutRef<typeof Base.SubmenuTrigger>, 'className'>, RowOptions {}

/** The row that opens the submenu, on click. Its icon and label are repeated as the submenu's first row. */
export const MenuSubTrigger = forwardRef<HTMLElement, MenuSubTriggerProps>(function MenuSubTrigger(
  { iconName, inset, description, className, children, ...rest },
  ref,
) {
  const sub = useContext(SubContext);
  const lead = iconName ? <Icon name={iconName} /> : null;
  if (sub) sub.heading.current = <Row lead={lead} trailing="expand_more">{children}</Row>;
  return (
    <Base.SubmenuTrigger openOnHover={false} {...rest} ref={ref} className={itemClass({ inset, className })}>
      <Row lead={lead} description={description} trailing="chevron_right">
        {children}
      </Row>
    </Base.SubmenuTrigger>
  );
});

const PADDING = 8;
const OVERHANG = 8;

export interface MenuSubContentProps extends PopupProps, Placement {}

/** The submenu's panel. It covers its trigger row and overhangs the parent, which dims. The ref is the panel. */
export const MenuSubContent = forwardRef<HTMLDivElement, MenuSubContentProps>(function MenuSubContent(
  { side = 'bottom', align = 'start', sideOffset, alignOffset = -PADDING - OVERHANG, collisionPadding = 8, className, children, ...rest },
  ref,
) {
  const themeRef = useThemeRef();
  const sub = useContext(SubContext);
  return (
    <Base.Portal>
      <Base.Positioner
        className="q-menu-positioner"
        ref={themeRef}
        side={side}
        align={align}
        sideOffset={sideOffset ?? (({ anchor: row }) => -row.height - PADDING)}
        alignOffset={alignOffset}
        collisionAvoidance={{ side: 'shift', align: 'shift' }}
        collisionPadding={collisionPadding}
      >
        <Panel {...rest} ref={ref} className={cx('q-menu--sub', className)}>
          <Base.Item className="q-menu__item q-menu__item--heading" closeOnClick={false} aria-expanded onClick={sub?.close}>
            {sub?.heading.current}
          </Base.Item>
          <MenuSeparator className="q-menu__separator--inset" />
          {children}
        </Panel>
      </Base.Positioner>
    </Base.Portal>
  );
});

export {
  MenuCheckboxItem as DropdownMenuCheckboxItem,
  MenuContent as DropdownMenuContent,
  MenuGroup as DropdownMenuGroup,
  MenuItem as DropdownMenuItem,
  MenuLabel as DropdownMenuLabel,
  MenuPortal as DropdownMenuPortal,
  MenuRadioGroup as DropdownMenuRadioGroup,
  MenuRadioItem as DropdownMenuRadioItem,
  MenuSeparator as DropdownMenuSeparator,
  MenuShortcut as DropdownMenuShortcut,
  MenuSub as DropdownMenuSub,
  MenuSubContent as DropdownMenuSubContent,
  MenuSubTrigger as DropdownMenuSubTrigger,
  MenuCheckboxItem as ContextMenuCheckboxItem,
  MenuContent as ContextMenuContent,
  MenuGroup as ContextMenuGroup,
  MenuItem as ContextMenuItem,
  MenuLabel as ContextMenuLabel,
  MenuPortal as ContextMenuPortal,
  MenuRadioGroup as ContextMenuRadioGroup,
  MenuRadioItem as ContextMenuRadioItem,
  MenuSeparator as ContextMenuSeparator,
  MenuShortcut as ContextMenuShortcut,
  MenuSub as ContextMenuSub,
  MenuSubContent as ContextMenuSubContent,
  MenuSubTrigger as ContextMenuSubTrigger,
};
