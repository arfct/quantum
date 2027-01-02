import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './utils';

export interface FabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  iconName?: string;
  /** md 56px (default) or sm 40px; ignored when the FAB has a label. */
  size?: 'sm' | 'md';
  /** A label makes an extended FAB, 48px tall. */
  children?: string;
}

export const Fab = forwardRef<HTMLButtonElement, FabProps>(function Fab({ iconName, size = 'md', className, children, ...rest }, ref) {
  const extended = !!children;
  return (
    <button
      type="button"
      {...rest}
      ref={ref}
      aria-label={rest['aria-label'] ?? (extended ? undefined : iconName)}
      className={cx(
        'q-fab',
        'q-state',
        'q-focusable',
        size === 'sm' && !extended && 'q-fab--sm',
        extended && 'q-fab--extended',
        extended && !iconName && 'q-fab--no-icon',
        className,
      )}
    >
      {iconName ? <Icon name={iconName} /> : null}
      {extended ? <span className="q-label">{children}</span> : null}
    </button>
  );
});
