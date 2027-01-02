import { Button as BaseButton } from '@base-ui/react/button';
import { forwardRef, type ComponentPropsWithoutRef } from 'react';

export type InteractiveProps = Omit<ComponentPropsWithoutRef<typeof BaseButton>, 'nativeButton'>;

/** Makes an element that is not a <button> act as one: focusable, with role="button", and pressed by Enter and Space.
    A <div> unless `render` names another element. It has no look of its own; add q-focusable for the focus ring. */
export const Interactive = forwardRef<HTMLElement, InteractiveProps>(function Interactive({ render = <div />, ...rest }, ref) {
  return <BaseButton {...rest} ref={ref} nativeButton={false} render={render} />;
});
