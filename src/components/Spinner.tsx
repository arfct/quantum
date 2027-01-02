import { forwardRef, type CSSProperties, type SVGAttributes } from 'react';
import { cx, type Size } from './utils';

export interface SpinnerProps extends SVGAttributes<SVGSVGElement> {
  /** xs 12px, sm 16px, md 24px (default), lg 40px, or a number of pixels. */
  size?: Size | number;
  /** In the 50-unit view box. Default 5. */
  strokeWidth?: number;
  /** Seconds for one cycle of the arc. Default 1.5. */
  duration?: number;
}

/** An indeterminate progress ring in the current text colour. Decorative unless it has an aria-label. */
export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(function Spinner(
  { size = 'md', strokeWidth = 5, duration = 1.5, className, style, ...rest },
  ref,
) {
  const numeric = typeof size === 'number';
  const labelled = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  return (
    <svg
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
      {...rest}
      ref={ref}
      viewBox="0 0 50 50"
      className={cx('q-spinner', !numeric && `q-spinner--${size}`, className)}
      style={{ ...(numeric ? { width: size, height: size } : null), '--q-spinner-duration': `${duration}s`, ...style } as CSSProperties}
    >
      <circle cx="25" cy="25" r={25 - strokeWidth} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" pathLength={100} />
    </svg>
  );
});
