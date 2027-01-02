import { Select as Base } from '@base-ui/react/select';
import { createContext, forwardRef, useContext, useId, useRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Icon } from './Icon';
import { AnchorContext, cx, joinIds, useAnchorRef, useThemeRef, type Shape } from './utils';

const FieldContext = createContext<{ error?: boolean; helperId?: string }>({});

export type SelectProps<Value = string> = Base.Root.Props<Value> & {
  /** A label above the trigger. Without it, name the trigger with aria-label. */
  label?: ReactNode;
  /** A line under the trigger, as on TextField. */
  helperText?: ReactNode;
  /** Draws the trigger, label and helper text in the error colour and marks the trigger invalid. */
  error?: boolean;
  /** className and style go to the element that wraps the label, trigger and helper text. */
  className?: string;
  style?: CSSProperties;
};

/** Chooses one value from a list. Holds a SelectTrigger and a SelectContent; `name` submits the value with a form. */
export function Select<Value = string>({ label, helperText, error, className, style, children, onOpenChange, ...rest }: SelectProps<Value>) {
  const anchor = useRef<Element | null>(null);
  const helperId = useId();
  return (
    <Base.Root
      {...rest}
      onOpenChange={(open, details) => {
        onOpenChange?.(open, details);
        // Base UI returns focus when the closing transition ends, and a key pressed before then is lost in the closing list.
        // After a choice or Escape the trigger takes focus at once.
        if (!open && !details.isCanceled && (details.reason === 'item-press' || details.reason === 'escape-key')) {
          (anchor.current as HTMLElement | null)?.focus();
        }
      }}
    >
      <AnchorContext.Provider value={anchor}>
        <FieldContext.Provider value={{ error, helperId: helperText ? helperId : undefined }}>
          <div className={cx('q-select-field', error && 'q-select-field--error', className)} style={style}>
            {label ? <Base.Label className="q-select-field__label">{label}</Base.Label> : null}
            {children}
            {helperText ? (
              <p className="q-field__helper" id={helperId}>
                {helperText}
              </p>
            ) : null}
          </div>
        </FieldContext.Provider>
      </AnchorContext.Provider>
    </Base.Root>
  );
}

export interface SelectTriggerProps extends Omit<ComponentPropsWithoutRef<typeof Base.Trigger>, 'className'> {
  /** outline (default) has a border; borderless has a tinted ground. */
  variant?: 'outline' | 'borderless';
  /** sm 32px, md 36px (default), lg 44px. */
  size?: 'sm' | 'md' | 'lg';
  /** square (default) has the shape-small corner; round is a pill. */
  shape?: Shape;
  className?: string;
}

/** The button that shows the value and opens the list. Put a SelectValue inside, after an optional Icon. */
export const SelectTrigger = forwardRef<HTMLElement, SelectTriggerProps>(function SelectTrigger(
  { variant = 'outline', size = 'md', shape = 'square', className, children, ...rest },
  ref,
) {
  const anchorRef = useAnchorRef(ref);
  const field = useContext(FieldContext);
  return (
    <Base.Trigger
      {...rest}
      ref={anchorRef}
      aria-invalid={field.error || rest['aria-invalid'] || undefined}
      aria-describedby={joinIds(field.helperId, rest['aria-describedby'])}
      className={cx('q-select', `q-select--${variant}`, `q-select--${size}`, shape === 'round' && 'q-select--round', 'q-state', 'q-focusable', className)}
    >
      {children}
      <Base.Icon className="q-select__arrow" render={<Icon name="expand_more" size={20} />} />
    </Base.Trigger>
  );
});

export type SelectValueProps = Omit<ComponentPropsWithoutRef<typeof Base.Value>, 'className'> & { className?: string };

/** The chosen item's text, or `placeholder` when nothing is chosen. */
export const SelectValue = forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue({ className, ...rest }, ref) {
  return <Base.Value {...rest} ref={ref} className={cx('q-select__value q-label', className)} />;
});

type PositionerProps = ComponentPropsWithoutRef<typeof Base.Positioner>;

export interface SelectContentProps
  extends Omit<ComponentPropsWithoutRef<typeof Base.Popup>, 'className'>,
    Partial<Pick<PositionerProps, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'alignItemWithTrigger'>> {
  className?: string;
}

/** The list, on the same sheet as a menu, drawn at the end of <body>. The ref is the popup. */
export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent(
  { side = 'bottom', align = 'start', sideOffset = 8, alignOffset, alignItemWithTrigger = false, className, children, ...rest },
  ref,
) {
  const themeRef = useThemeRef();
  return (
    <Base.Portal>
      <Base.Positioner
        className="q-menu-positioner"
        ref={themeRef}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        collisionPadding={8}
      >
        <Base.Popup {...rest} ref={ref} className={cx('q-menu', className)}>
          <Base.List>{children}</Base.List>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
});

export interface SelectItemProps extends Omit<ComponentPropsWithoutRef<typeof Base.Item>, 'className'> {
  /** A second line under the label. It is not part of the value shown in the trigger. */
  description?: ReactNode;
  className?: string;
}

/** One option. A check shows in the leading column of the chosen one. */
export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem({ description, className, children, ...rest }, ref) {
  return (
    <Base.Item {...rest} ref={ref} className={cx('q-menu__item', className)}>
      <span className="q-menu__lead">
        <Base.ItemIndicator keepMounted className="q-menu__check" render={<Icon name="check" />} />
      </span>
      <span className="q-menu__text">
        <Base.ItemText className="q-menu__label q-label">{children}</Base.ItemText>
        {description ? <span className="q-menu__description">{description}</span> : null}
      </span>
    </Base.Item>
  );
});

/** Groups options; put a SelectLabel first to name the group. */
export const SelectGroup = Base.Group;
export type SelectGroupProps = ComponentPropsWithoutRef<typeof Base.Group>;

export type SelectLabelProps = Omit<ComponentPropsWithoutRef<typeof Base.GroupLabel>, 'className'> & { className?: string };

/** A small heading inside a SelectGroup. */
export const SelectLabel = forwardRef<HTMLDivElement, SelectLabelProps>(function SelectLabel({ className, ...rest }, ref) {
  return <Base.GroupLabel {...rest} ref={ref} className={cx('q-menu__heading', className)} />;
});

export type SelectSeparatorProps = Omit<ComponentPropsWithoutRef<typeof Base.Separator>, 'className'> & { className?: string };

export const SelectSeparator = forwardRef<HTMLDivElement, SelectSeparatorProps>(function SelectSeparator({ className, ...rest }, ref) {
  return <Base.Separator {...rest} ref={ref} className={cx('q-menu__separator', className)} />;
});
