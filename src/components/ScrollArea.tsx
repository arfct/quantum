import { ScrollArea as Base } from '@base-ui/react/scroll-area';
import { useRender } from '@base-ui/react/use-render';
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type ComponentPropsWithoutRef, type UIEventHandler } from 'react';
import { Icon } from './Icon';
import { cx } from './utils';

export interface ScrollAreaHandle {
  viewport: HTMLDivElement | null;
  scrollTo: (options: ScrollToOptions) => void;
  scrollToBottom: (options?: { animate?: boolean }) => void;
}

export interface ScrollAreaProps extends Omit<ComponentPropsWithoutRef<typeof Base.Root>, 'className' | 'onScroll'> {
  /** Scrolls smoothly when returning to the bottom. Default true; off under reduced motion. */
  animate?: boolean;
  /** Stays at the bottom as content is added, until the reader scrolls away. For logs and conversations. */
  autoScroll?: boolean;
  /** Shows a button that returns to the bottom when the reader has scrolled away. Defaults to `autoScroll`. */
  showReturnButton?: boolean;
  /** Replaces the return button. It receives the click handler and the accessible name. */
  renderReturnButton?: useRender.ComponentProps<'button'>['render'];
  /** Accessible name of the return button. Default "Scroll to bottom". */
  returnLabel?: string;
  onScroll?: UIEventHandler<HTMLDivElement>;
  className?: string;
  viewportClassName?: string;
  contentClassName?: string;
  thumbClassName?: string;
}

const NEAR = 8;

/** A scrolling region with thin overlay scrollbars. Give it a height, and an aria-label when it can take focus.
    The ref is a handle: the viewport element, scrollTo and scrollToBottom. */
export const ScrollArea = forwardRef<ScrollAreaHandle, ScrollAreaProps>(function ScrollArea(
  { animate = true, autoScroll = false, showReturnButton = autoScroll, renderReturnButton, returnLabel = 'Scroll to bottom', onScroll, className, viewportClassName, contentClassName, thumbClassName, children, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledby, ...rest },
  ref,
) {
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const stick = useRef(autoScroll);
  const lastTop = useRef(0);
  const [atBottom, setAtBottom] = useState(true);

  const distance = () => {
    const el = viewport.current;
    return el ? el.scrollHeight - el.scrollTop - el.clientHeight : 0;
  };
  const scrollToBottom = useCallback(
    (options?: { animate?: boolean }) => {
      const el = viewport.current;
      if (!el) return;
      const smooth = (options?.animate ?? animate) && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      stick.current = autoScroll;
      el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    },
    [animate, autoScroll],
  );
  useImperativeHandle(ref, () => ({
    get viewport() {
      return viewport.current;
    },
    scrollTo: (options) => viewport.current?.scrollTo(options),
    scrollToBottom,
  }));

  // Follow content as it grows, while the reader has not scrolled away.
  useEffect(() => {
    const el = viewport.current;
    const inner = content.current;
    if (!el || !inner) return;
    const settle = () => {
      if (stick.current) el.scrollTop = el.scrollHeight;
      setAtBottom(distance() <= NEAR);
    };
    settle();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(settle);
    observer.observe(inner);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const named = ariaLabel !== undefined || ariaLabelledby !== undefined;
  const returnButton = useRender({
    defaultTagName: 'button',
    render: renderReturnButton,
    props: {
      type: 'button',
      className: 'q-scroll-area__return q-state q-focusable',
      'aria-label': returnLabel,
      onClick: () => scrollToBottom(),
      children: <Icon name="arrow_downward" size={20} />,
    },
  });

  return (
    <Base.Root {...rest} className={cx('q-scroll-area', className)}>
      <Base.Viewport
        ref={viewport}
        role={named ? 'region' : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        className={cx('q-scroll-area__viewport', viewportClassName)}
        onScroll={(e) => {
          const near = distance() <= NEAR;
          const { scrollTop } = e.currentTarget;
          // Only a move upwards is the reader leaving; a click or a key press in the log is not.
          if (near) stick.current = autoScroll;
          else if (scrollTop < lastTop.current) stick.current = false;
          lastTop.current = scrollTop;
          setAtBottom(near);
          onScroll?.(e);
        }}
      >
        {/* Base UI sizes the content to its widest child; min-width 0 lets text wrap and truncate to the viewport instead. */}
        <Base.Content ref={content} style={{ minWidth: 0 }} className={cx('q-scroll-area__content', contentClassName)}>
          {children}
        </Base.Content>
      </Base.Viewport>
      <Base.Scrollbar className="q-scroll-area__bar">
        <Base.Thumb className={cx('q-scroll-area__thumb', thumbClassName)} />
      </Base.Scrollbar>
      <Base.Scrollbar orientation="horizontal" className="q-scroll-area__bar">
        <Base.Thumb className={cx('q-scroll-area__thumb', thumbClassName)} />
      </Base.Scrollbar>
      {showReturnButton && !atBottom ? returnButton : null}
    </Base.Root>
  );
});
