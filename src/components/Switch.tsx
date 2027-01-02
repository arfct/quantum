import { Switch as Base } from '@base-ui/react/switch';
import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from './utils';

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<typeof Base.Root>, 'className' | 'style' | 'children' | 'color'> {
  /** solid (default) fills the track; outline draws its edge and a thumb in the ink colour. */
  variant?: 'solid' | 'outline';
  /** default is near-black when on, near-white in dark theme; theme is the primary blue. */
  color?: 'default' | 'theme';
  /** sm 36 by 16px, md 54 by 24px (default), lg 72 by 32px. */
  size?: 'sm' | 'md' | 'lg';
  /** Text beside the switch. Without it, name the switch with aria-label. */
  label?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** The ref is the element with role="switch"; className and style go to the root <label>. */
export const Switch = forwardRef<HTMLElement, SwitchProps>(function Switch(
  { variant = 'solid', color = 'default', size = 'md', label, className, style, ...rest },
  ref,
) {
  return (
    <label className={cx('q-control', 'q-switch', `q-switch--${variant}`, `q-switch--${size}`, color === 'theme' && 'q-switch--theme', rest.disabled && 'q-control--disabled', className)} style={style}>
      <Base.Root {...rest} ref={ref} className="q-switch__track">
        <Base.Thumb className="q-switch__thumb" />
      </Base.Root>
      {label ? <span>{label}</span> : null}
    </label>
  );
});
