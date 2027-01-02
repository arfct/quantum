import { forwardRef, type ButtonHTMLAttributes, type CSSProperties } from 'react';
import { Icon } from './Icon';
import { cx } from './utils';

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  /** Set for choice and filter chips; leave undefined for action chips. */
  toggled?: boolean;
  /** solid (default) has a tinted ground; outline has a divider border. */
  variant?: 'solid' | 'outline';
  /** Leading icon; a check takes its place when toggled, unless `filter` is false. */
  iconName?: string;
  /** false keeps the leading icon when toggled (choice chips). */
  filter?: boolean;
  /** Adds a remove button after the label. */
  onRemove?: () => void;
  /** Keeps the remove button's space but hides it. */
  hideRemove?: boolean;
  /** Accessible name of the remove button. Default "Remove". */
  removeLabel?: string;
  className?: string;
  style?: CSSProperties;
}

/** The ref and other attributes go to the chip's <button>; className and style go to the root. */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { toggled, variant = 'solid', iconName, filter, onRemove, hideRemove, removeLabel = 'Remove', className, style, children, ...rest },
  ref,
) {
  const leading = toggled && filter !== false ? 'check' : iconName;
  return (
    <span
      className={cx('q-chip', variant === 'outline' && 'q-chip--outline', toggled && 'q-chip--toggled', onRemove && 'q-chip--removable', rest.disabled && 'q-chip--disabled', className)}
      style={style}
    >
      <button type="button" aria-pressed={toggled === undefined ? undefined : !!toggled} {...rest} ref={ref} className="q-chip__action q-state q-focusable">
        {leading ? <Icon name={leading} /> : null}
        <span className="q-label">{children}</span>
      </button>
      {onRemove ? (
        <button type="button" className="q-chip__remove q-state q-focusable" aria-label={removeLabel} disabled={rest.disabled} hidden={hideRemove} onClick={onRemove}>
          <Icon name="close" />
        </button>
      ) : null}
    </span>
  );
});
