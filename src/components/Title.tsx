import { useRender } from '@base-ui/react/use-render';
import { forwardRef } from 'react';
import type { LineClamp, Weight } from './Text';
import { cx } from './utils';

export interface TitleProps extends useRender.ComponentProps<'h2'> {
  /** xs 16px, sm 20px, md 24px, lg 34px (default), xl 48px. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Default medium. */
  weight?: Weight;
  italic?: boolean;
  /** Evens out the length of wrapped lines. */
  balanced?: boolean;
  /** One line, ending in an ellipsis. */
  truncate?: boolean;
  lineClamp?: LineClamp;
}

/** A heading. An <h2> unless `render` names another level. */
export const Title = forwardRef<HTMLElement, TitleProps>(function Title(
  { render, size = 'lg', weight = 'medium', italic, balanced, truncate, lineClamp, className, ...rest },
  ref,
) {
  return useRender({
    defaultTagName: 'h2',
    render,
    ref,
    props: {
      ...rest,
      className: cx(
        'q-title',
        `q-title--${size}`,
        `q-weight--${weight}`,
        italic && 'q-title--italic',
        balanced && 'q-title--balanced',
        truncate && 'q-truncate',
        lineClamp && `q-clamp q-clamp--${lineClamp}`,
        className,
      ),
    },
  });
});
