import { Checkbox as Base } from '@base-ui/react/checkbox';
import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cx } from './utils';

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<typeof Base.Root>, 'className' | 'style' | 'children'> {
  /** Text beside the box. Without it, name the checkbox with aria-label. */
  label?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/** The ref is the element with role="checkbox"; className and style go to the root <label>. */
export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(function Checkbox({ label, className, style, ...rest }, ref) {
  return (
    <label className={cx('q-control', 'q-checkbox', rest.disabled && 'q-control--disabled', className)} style={style}>
      <Base.Root {...rest} ref={ref} className="q-control__ripple">
        <span className="q-checkbox__box">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="q-checkbox__check" d="M4.1 12.7 9 17.6 20.3 6.3" />
            <path className="q-checkbox__dash" d="M5 12h14" />
          </svg>
        </span>
      </Base.Root>
      {label ? <span>{label}</span> : null}
    </label>
  );
});
