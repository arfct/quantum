import { Dialog as Base } from '@base-ui/react/dialog';
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type HTMLAttributes,
  type RefObject,
} from 'react';
import { IconButton } from './IconButton';
import { AnchorContext, cx, useAnchorRef, useThemeRef } from './utils';

type Actions = RefObject<Base.Root.Actions | null>;

/** Open dialogs, oldest first, for useCloseAllDialogs. */
const openDialogs = new Set<Actions>();
const ActionsContext = createContext<Actions | null>(null);

/** Returns a function that closes every open dialog, the top one first. */
export function useCloseAllDialogs() {
  return useCallback(() => {
    for (const actions of [...openDialogs].reverse()) actions.current?.close();
  }, []);
}

export type DialogProps = ComponentPropsWithoutRef<typeof Base.Root>;

/** Holds a DialogTrigger and a DialogContent, or is opened with `open`. A Dialog inside another's content stacks on it. */
export function Dialog({ actionsRef, ...rest }: DialogProps) {
  const anchor = useRef<Element | null>(null);
  const ownActions = useRef<Base.Root.Actions | null>(null);
  const actions = (actionsRef ?? ownActions) as Actions;
  return (
    <AnchorContext.Provider value={anchor}>
      <ActionsContext.Provider value={actions}>
        <Base.Root {...rest} actionsRef={actions} />
      </ActionsContext.Provider>
    </AnchorContext.Provider>
  );
}

export type DialogTriggerProps = ComponentPropsWithoutRef<typeof Base.Trigger>;

/** A button by default; pass a Button as `render`. */
export const DialogTrigger = forwardRef<HTMLElement, DialogTriggerProps>(function DialogTrigger(props, ref) {
  const anchorRef = useAnchorRef(ref);
  return <Base.Trigger {...props} ref={anchorRef} />;
});

/** Closes the dialog. A button by default; pass a Button as `render`. */
export const DialogClose = Base.Close;
export type DialogCloseProps = ComponentPropsWithoutRef<typeof Base.Close>;

export const DialogPortal = Base.Portal;

export type DialogOverlayProps = Omit<ComponentPropsWithoutRef<typeof Base.Backdrop>, 'className'> & { className?: string };

/** The scrim. DialogContent draws one; use this only when composing the parts yourself. */
export const DialogOverlay = forwardRef<HTMLDivElement, DialogOverlayProps>(function DialogOverlay({ className, ...rest }, ref) {
  return <Base.Backdrop {...rest} ref={ref} className={cx('q-scrim', className)} />;
});

export interface DialogContentProps extends Omit<ComponentPropsWithoutRef<typeof Base.Popup>, 'className'> {
  /** Leaves out the close button in the corner. Escape and a click on the scrim still close the dialog. */
  hideClose?: boolean;
  /** Accessible name of the close button. Default "Close". */
  closeLabel?: string;
  className?: string;
  /** Class of the element that wraps the children. */
  contentWrapperClassName?: string;
}

/** The sheet, with its scrim, drawn at the end of <body>. The ref is the element with role="dialog". */
export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { hideClose, closeLabel = 'Close', className, contentWrapperClassName, children, ...rest },
  ref,
) {
  const themeRef = useThemeRef();
  const actions = useContext(ActionsContext);
  useEffect(() => {
    if (!actions) return;
    openDialogs.add(actions);
    return () => void openDialogs.delete(actions);
  }, [actions]);
  return (
    <Base.Portal>
      <DialogOverlay />
      <Base.Viewport className="q-dialog-viewport" ref={themeRef}>
        <Base.Popup {...rest} ref={ref} className={cx('q-dialog', className)}>
          <div className={cx('q-dialog__wrap', contentWrapperClassName)}>{children}</div>
          {hideClose ? null : <Base.Close render={<IconButton className="q-dialog__close" iconName="close" size="sm" ariaLabel={closeLabel} />} />}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
});

/** Holds the title and description. */
export const DialogHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function DialogHeader({ className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={cx('q-dialog__header', className)} />;
});

export type DialogTitleProps = Omit<ComponentPropsWithoutRef<typeof Base.Title>, 'className'> & { className?: string };

/** Names the dialog. */
export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle({ className, ...rest }, ref) {
  return <Base.Title {...rest} ref={ref} className={cx('q-dialog__title', className)} />;
});

export type DialogDescriptionProps = Omit<ComponentPropsWithoutRef<typeof Base.Description>, 'className'> & { className?: string };

/** Describes the dialog to assistive technology as well as to the eye. */
export const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(function DialogDescription({ className, ...rest }, ref) {
  return <Base.Description {...rest} ref={ref} className={cx('q-dialog__description', className)} />;
});

/** Longer content. It scrolls when the dialog is taller than the window; the header and footer stay in view. */
export const DialogBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function DialogBody({ className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={cx('q-dialog__body', className)} />;
});

/** The actions: dismissive first, confirming last. */
export const DialogFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function DialogFooter({ className, ...rest }, ref) {
  return <div {...rest} ref={ref} className={cx('q-dialog__footer', className)} />;
});
