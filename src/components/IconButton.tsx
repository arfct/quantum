import { Button as BaseButton } from '@base-ui/react/button';
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Icon } from './Icon';
import { Spinner } from './Spinner';
import { Tooltip, TooltipContent, TooltipTrigger } from './Tooltip';
import { cx, type Color, type Shape } from './utils';

const iconSizes = { sm: 20, md: 24, lg: 28 } as const;

export interface IconButtonProps extends Omit<ComponentPropsWithoutRef<typeof BaseButton>, 'className' | 'color'> {
  /** Material Symbols Outlined name. */
  iconName?: string;
  /** Pixels. Default 20, 24 or 28 by size. */
  iconSize?: number;
  /** plain (default) · outline · borderless (a tinted ground) · solid */
  variant?: 'plain' | 'outline' | 'borderless' | 'solid';
  /** default is neutral, and near-black or near-white when solid; theme is the primary blue. */
  color?: Color;
  /** sm 32px, md 40px (default), lg 48px. */
  size?: 'sm' | 'md' | 'lg';
  /** round (default) or square, with the shape-small corner. */
  shape?: Shape;
  /** Shows a spinner in place of the icon and disables the button. */
  loading?: boolean;
  /** Shown on hover and focus. Also the accessible name when there is no ariaLabel. */
  tooltip?: string;
  /** Milliseconds before the tooltip shows. Default 300. */
  tooltipDelay?: number;
  /** The accessible name. aria-label works as well. */
  ariaLabel?: string;
  className?: string;
  iconClassName?: string;
  /** Replaces the icon. */
  children?: ReactNode;
}

/** A button that holds one icon. Give it a name through ariaLabel or tooltip. The ref is the <button>. */
export const IconButton = forwardRef<HTMLElement, IconButtonProps>(function IconButton(
  { iconName, iconSize, variant = 'plain', color = 'default', size = 'md', shape = 'round', loading, tooltip, tooltipDelay = 300, ariaLabel, disabled, className, iconClassName, children, ...rest },
  ref,
) {
  const button = (
    <BaseButton
      aria-label={ariaLabel ?? tooltip}
      {...rest}
      ref={ref}
      disabled={disabled || loading}
      focusableWhenDisabled={rest.focusableWhenDisabled ?? loading}
      aria-busy={loading || undefined}
      className={cx(
        'q-icon-btn',
        `q-icon-btn--${variant}`,
        `q-icon-btn--${size}`,
        `q-icon-btn--${color}`,
        shape === 'square' && 'q-icon-btn--square',
        'q-state',
        'q-focusable',
        variant === 'solid' && 'q-on-fill',
        className,
      )}
    >
      {loading ? (
        <Spinner size={(iconSize ?? iconSizes[size]) - 4} />
      ) : (
        (children ?? <Icon name={iconName ?? ''} size={iconSize ?? iconSizes[size]} className={iconClassName} />)
      )}
    </BaseButton>
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger render={button} delay={tooltipDelay} />
      <TooltipContent sideOffset={8}>{tooltip}</TooltipContent>
    </Tooltip>
  );
});
