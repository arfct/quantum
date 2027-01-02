import { createContext, useCallback, useContext, useMemo, useRef, type Ref } from 'react';

/** Joins truthy class names. */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(' ');
}

/** Joins space-separated id lists such as aria-describedby, dropping empty entries. */
export function joinIds(...ids: Array<string | false | null | undefined>): string | undefined {
  return cx(...ids) || undefined;
}

/** Sets several refs to one element. */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as { current: T | null }).current = node;
    }
  };
}

export type Size = 'xs' | 'sm' | 'md' | 'lg';
export type Shape = 'square' | 'round';
export type Color = 'default' | 'theme' | 'info' | 'warning' | 'danger';

/** Popups are drawn at the end of <body>, outside any themed ancestor. Each root holds its trigger here so the popup
    can copy the trigger's theme. */
export const AnchorContext = createContext<{ current: Element | null }>({ current: null });

/** The ref for the element that wraps a popup. It copies the theme of the trigger's nearest themed ancestor when the
    popup is drawn and each time it opens. A popup's parts are not rendered again on opening, and a select's list stays
    mounted while closed, so this watches the element rather than reading the theme in render. */
export function useThemeRef() {
  const anchor = useContext(AnchorContext);
  const observer = useRef<MutationObserver>();
  return useCallback(
    (node: HTMLElement | null) => {
      observer.current?.disconnect();
      if (!node) return;
      const sync = () => {
        const theme = anchor.current?.closest<HTMLElement>('[data-theme]')?.dataset.theme;
        if (theme && node.dataset.theme !== theme) node.dataset.theme = theme;
      };
      sync();
      observer.current = new MutationObserver(sync);
      observer.current.observe(node, { attributes: true, attributeFilter: ['data-open'] });
    },
    [anchor],
  );
}

/** The ref for a root's trigger: it sets the forwarded ref and records the element as the popup's anchor. The callback
    keeps its identity between renders, so the anchor is not cleared and set again on each one. */
export function useAnchorRef<T extends Element>(ref: Ref<T> | undefined) {
  const anchor = useContext(AnchorContext);
  return useMemo(() => mergeRefs<T>(ref, (node) => void (node && (anchor.current = node))), [ref, anchor]);
}
