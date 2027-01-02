import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { cx } from './utils';

const icons = { default: undefined, info: 'info', warning: 'warning', danger: 'error' } as const;

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'color' | 'onClick'> {
  /** default is neutral; info, warning and danger tint the alert and give it an icon. */
  color?: 'default' | 'info' | 'warning' | 'danger';
  title?: ReactNode;
  /** Leading icon. Defaults by colour; pass "" for none. */
  iconName?: string;
  /** Makes the whole alert one button, named by its title and text. */
  onClick?: () => void;
  /** Adds a close button. */
  onClose?: () => void;
  /** Accessible name of the close button. Default "Dismiss". */
  closeLabel?: string;
}

/** A message in the flow of the page. Give an alert that appears in response to an action role="alert" or role="status". */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { color = 'default', title, iconName = icons[color], onClick, onClose, closeLabel = 'Dismiss', className, children, ...rest },
  ref,
) {
  const textId = useId();
  const text = (
    <span className="q-alert__text" id={textId}>
      {title ? <span className="q-alert__title">{title}</span> : null}
      {children != null && children !== false ? <span className="q-alert__body">{children}</span> : null}
    </span>
  );
  return (
    <div {...rest} ref={ref} className={cx('q-alert', `q-alert--${color}`, onClick && 'q-alert--interactive q-state', className)}>
      {iconName ? <Icon className="q-alert__icon" name={iconName} size={20} /> : null}
      {text}
      {/* The button lies over the whole alert; the close button sits above it, so neither is inside the other. */}
      {onClick ? <button type="button" className="q-alert__action" aria-labelledby={textId} onClick={onClick} /> : null}
      {onClose ? <IconButton className="q-alert__close" iconName="close" size="sm" shape="square" ariaLabel={closeLabel} onClick={onClose} /> : null}
    </div>
  );
});
