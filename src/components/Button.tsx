import { Button as BaseButton } from '@base-ui/react/button';
import { Children, forwardRef, type ComponentPropsWithoutRef, type ReactNode, type Ref } from 'react';
import { Spinner } from './Spinner';
import { cx, type Shape, type Size } from './utils';

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<typeof BaseButton>, 'className' | 'color'> {
  /** solid (high emphasis, default, one per surface) · outline (medium) · borderless (a tinted ground) · plain (low) */
  variant?: 'solid' | 'outline' | 'borderless' | 'plain';
  /** default is near-black, near-white in dark theme; inverse is the reverse, for a coloured ground; theme is the primary blue; danger is for actions that destroy something. */
  color?: 'default' | 'inverse' | 'theme' | 'danger';
  /** xs 24px, sm 32px, md 36px (default), lg 44px. */
  size?: Size;
  /** square (default) has the shape-small corner; round is a pill. */
  shape?: Shape;
  /** Renders a link, an <a>. */
  href?: string;
  /** With href: opens in a new tab. */
  external?: boolean;
  /** Shows a spinner and disables the button. The label keeps its place, so the width holds. */
  loading?: boolean;
  /** Shown beside the spinner while loading, in place of the label. */
  loadingText?: string;
  className?: string;
}

/** Text among the children becomes a label centred on its capitals; icons and other elements are left as they are. */
export const wrapLabels = (children: ReactNode) =>
  Children.map(children, (child) =>
    typeof child === 'string' || typeof child === 'number' ? (
      String(child).trim() ? <span className="q-label">{child}</span> : null
    ) : (
      child
    ),
  );

/** Put an Icon before or after the text. The ref is the <button>, or the <a> when href is set. */
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { variant = 'solid', color = 'default', size = 'md', shape = 'square', href, external, loading, loadingText, disabled, render, className, children, ...rest },
  ref,
) {
  const off = disabled || loading;
  const classes = cx(
    'q-btn',
    `q-btn--${variant}`,
    `q-btn--${size}`,
    color !== 'default' && `q-btn--${color}`,
    shape === 'round' && 'q-btn--round',
    loading && 'q-btn--loading',
    'q-state',
    'q-focusable',
    variant === 'solid' && 'q-on-fill',
    className,
  );
  const content =
    loading && loadingText ? (
      <>
        <Spinner className="q-btn__spinner" size="sm" />
        <span className="q-label">{loadingText}</span>
      </>
    ) : (
      <>
        {loading ? <Spinner className="q-btn__spinner q-btn__spinner--over" size="sm" /> : null}
        {wrapLabels(children)}
      </>
    );
  // A link stays a link: it keeps its role, and loses its href while it is disabled or loading.
  if (href != null && render == null) {
    const { nativeButton: _native, focusableWhenDisabled: _focusable, ...anchor } = rest as Record<string, unknown>;
    return (
      <a
        {...anchor}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
        ref={ref as Ref<HTMLAnchorElement>}
        href={off ? undefined : href}
        aria-disabled={off || undefined}
        data-disabled={off ? '' : undefined}
        aria-busy={loading || undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }
  return (
    <BaseButton
      {...rest}
      ref={ref}
      render={render}
      disabled={off}
      focusableWhenDisabled={rest.focusableWhenDisabled ?? loading}
      aria-busy={loading || undefined}
      className={classes}
    >
      {content}
    </BaseButton>
  );
});
