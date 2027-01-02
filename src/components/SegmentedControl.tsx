import { forwardRef, useId, useState, type CSSProperties, type HTMLAttributes, type Ref, type SyntheticEvent } from 'react';
import { cx } from './utils';

export interface Segment {
  label: string;
  /** Makes the segment a link. Set it on every item or on none. */
  href?: string;
}

export interface SegmentedControlProps
  extends Omit<HTMLAttributes<HTMLElement>, 'defaultValue' | 'children' | 'aria-label'> {
  /** 2 to 5 short labels. */
  items: Segment[];
  value?: number;
  defaultValue?: number;
  /** For links, `event` is the click: call `preventDefault()` to route in the page. */
  onValueChange?: (index: number, event: SyntheticEvent<HTMLElement>) => void;
  /** For use on a coloured bar. */
  onFill?: boolean;
  'aria-label': string;
}

/** Links render a <nav>; other items render a radio group. The ref is that root element. */
export const SegmentedControl = forwardRef<HTMLElement, SegmentedControlProps>(function SegmentedControl(
  { items, value, defaultValue = 0, onValueChange, onFill, className, style, ...rest },
  ref,
) {
  const name = useId();
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue);
  const current = controlled ? value : inner;
  const select = (i: number, event: SyntheticEvent<HTMLElement>) => {
    if (!controlled) setInner(i);
    onValueChange?.(i, event);
  };
  const root = {
    ...rest,
    className: cx('q-segmented', onFill && 'q-segmented--on-fill', className),
    style: { '--q-segments': items.length, '--q-segment': current, ...style } as CSSProperties,
  };

  if (items.some((item) => item.href !== undefined)) {
    return (
      <nav {...root} ref={ref}>
        {items.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            className="q-segmented__item"
            aria-current={i === current ? 'page' : undefined}
            onClick={(event) => select(i, event)}
          >
            <span className="q-segmented__label q-label">{item.label}</span>
          </a>
        ))}
      </nav>
    );
  }
  return (
    <div role="radiogroup" {...root} ref={ref as Ref<HTMLDivElement>}>
      {items.map((item, i) => (
        <label key={item.label} className="q-segmented__item">
          <input type="radio" name={name} checked={i === current} onChange={(event) => select(i, event)} />
          <span className="q-segmented__label q-label">{item.label}</span>
        </label>
      ))}
    </div>
  );
});
