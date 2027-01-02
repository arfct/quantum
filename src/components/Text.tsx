import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';
import { cx, type Color } from './utils';

export type Weight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
export type LineClamp = 1 | 2 | 3 | 4 | 5 | 6;

export interface TextProps extends Omit<useRender.ComponentProps<'span'>, 'color'> {
  /** xs 12px, sm 14px, md 16px (default), lg 20px, xl 24px, 2xl 34px, 3xl 48px, 4xl 60px. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  /** Emphasis: primary is text-high (default), secondary is text-medium, muted is text-disabled, for hints. */
  variant?: 'primary' | 'secondary' | 'muted';
  /** A hue in place of the neutral ink. theme is the primary colour. */
  color?: Color;
  weight?: Weight;
  letterspacing?: 'normal' | 'wide' | 'wider' | 'widest';
  leading?: 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose';
  /** Monospace. */
  code?: boolean;
  uppercase?: boolean;
  capitalize?: boolean;
  /** One line, ending in an ellipsis. */
  truncate?: boolean;
  lineClamp?: LineClamp;
  /** Takes size, weight, colour and spacing from the parent. */
  inherit?: boolean;
}

/** Running text. A <span> unless `render` names another element. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { render, size = 'md', variant = 'primary', color = 'default', weight = 'normal', letterspacing, leading, code, uppercase, capitalize, truncate, lineClamp, inherit, className, ...rest },
  ref,
) {
  return useRender({
    defaultTagName: 'span',
    render,
    ref,
    props: {
      ...rest,
      className: cx(
        'q-text',
        inherit
          ? 'q-text--inherit'
          : cx(`q-text--${size}`, `q-text--${variant}`, color !== 'default' && `q-text--${color}`, `q-weight--${weight}`),
        letterspacing && letterspacing !== 'normal' && `q-text--tracking-${letterspacing}`,
        leading && `q-text--leading-${leading}`,
        code && 'q-text--code',
        uppercase && 'q-text--uppercase',
        capitalize && 'q-text--capitalize',
        truncate && 'q-truncate',
        lineClamp && `q-clamp q-clamp--${lineClamp}`,
        className,
      ),
    },
  });
});
