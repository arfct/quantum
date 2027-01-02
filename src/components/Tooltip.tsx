import { Tooltip as Base } from '@base-ui/react/tooltip';
import { createContext, forwardRef, useContext, useRef, type ComponentPropsWithoutRef } from 'react';
import { AnchorContext, cx, useAnchorRef, useThemeRef } from './utils';

/** Whether a TooltipProvider is above, so a Tooltip joins its group rather than starting one of its own. */
const GroupContext = createContext(false);

export type TooltipProviderProps = ComponentPropsWithoutRef<typeof Base.Provider>;

/** Shares one delay among the tooltips inside it, so moving from one trigger to the next shows the next at once. */
export function TooltipProvider({ delay = 50, ...rest }: TooltipProviderProps) {
  return (
    <GroupContext.Provider value>
      <Base.Provider delay={delay} {...rest} />
    </GroupContext.Provider>
  );
}

export type TooltipProps = ComponentPropsWithoutRef<typeof Base.Root>;

/** Holds a TooltipTrigger and a TooltipContent. */
export function Tooltip(props: TooltipProps) {
  const anchor = useRef<Element | null>(null);
  const grouped = useContext(GroupContext);
  const root = <Base.Root {...props} />;
  return <AnchorContext.Provider value={anchor}>{grouped ? root : <TooltipProvider>{root}</TooltipProvider>}</AnchorContext.Provider>;
}

export type TooltipTriggerProps = ComponentPropsWithoutRef<typeof Base.Trigger>;

/** A button by default; pass the control it describes as `render`. */
export const TooltipTrigger = forwardRef<HTMLElement, TooltipTriggerProps>(function TooltipTrigger(props, ref) {
  const anchorRef = useAnchorRef(ref);
  return <Base.Trigger {...props} ref={anchorRef} />;
});

export interface TooltipContentProps extends Omit<ComponentPropsWithoutRef<typeof Base.Popup>, 'className'> {
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  className?: string;
}

/** A short plain-text hint. The ref is the popup. */
export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent(
  { side = 'top', align, sideOffset = 6, className, ...rest },
  ref,
) {
  const themeRef = useThemeRef();
  return (
    <Base.Portal>
      <Base.Positioner className="q-tooltip-positioner" ref={themeRef} side={side} align={align} sideOffset={sideOffset} collisionPadding={8}>
        <Base.Popup {...rest} ref={ref} className={cx('q-tooltip', className)} />
      </Base.Positioner>
    </Base.Portal>
  );
});
