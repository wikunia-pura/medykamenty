// Shared plumbing for everything that floats next to a trigger: dropdowns,
// pickers, popovers and tooltips. Each of them used to carry its own copy of
// the measure / listen-to-scroll / close-on-outside-click code.

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

const VIEWPORT_MARGIN = 8;

/**
 * Coordinates for an open floating element, recomputed on every scroll (in any
 * scroll container) and resize. `compute` reads the DOM and returns null when
 * it cannot measure yet. With `remeasure`, it runs once more after the first
 * paint, when a floating element sized by its content has real dimensions.
 * A change in `anchorKey` (e.g. another segment clicked while open) re-measures.
 */
export function useAnchoredPosition<T>(
  open: boolean,
  compute: () => T | null,
  remeasure = false,
  anchorKey?: string | number | null,
): T | null {
  const [coords, setCoords] = useState<T | null>(null);
  const computeRef = useRef(compute);
  computeRef.current = compute;

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    const update = () => {
      const next = computeRef.current();
      if (next) setCoords(next);
    };
    update();
    const id = remeasure ? window.setTimeout(update, 0) : undefined;
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      if (id !== undefined) window.clearTimeout(id);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, remeasure, anchorKey]);

  return coords;
}

/**
 * Close an open floating element on a mouse press outside `refs` and, unless
 * `escape` is false (the element handles keys itself), on Escape.
 */
export function useDismiss(
  open: boolean,
  refs: RefObject<HTMLElement | null>[],
  onClose: () => void,
  escape = true,
): void {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const refsRef = useRef(refs);
  refsRef.current = refs;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (refsRef.current.some((r) => r.current?.contains(target))) return;
      onCloseRef.current();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('mousedown', onDown);
    if (escape) document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      if (escape) document.removeEventListener('keydown', onKey);
    };
  }, [open, escape]);
}

/**
 * A dropdown list as wide as its trigger: below it when there is `minSpace`
 * (or at least as much room as above), otherwise above, `maxHeight` tall.
 */
export function placeDropdown(
  rect: DOMRect,
  maxHeight: number,
  minSpace: number,
): { left: number; top: number; width: number } {
  const spaceBelow = window.innerHeight - rect.bottom;
  const placeBelow = spaceBelow >= minSpace || spaceBelow >= rect.top;
  const top = placeBelow
    ? rect.bottom + 4
    : Math.max(VIEWPORT_MARGIN, rect.top - 4 - maxHeight);
  return { left: rect.left, top, width: rect.width };
}

export interface FloatingOptions {
  /** Which edge of the trigger the floating element lines up with. */
  align?: 'left' | 'right' | 'center';
  /** `right` puts it beside the trigger (e.g. a collapsed sidebar). */
  placement?: 'auto' | 'right';
  /** Size to assume before the floating element has been laid out. */
  fallbackWidth?: number;
  fallbackHeight?: number;
  /** Keep it inside the page's content column rather than the window. */
  boundToContent?: boolean;
  gap?: number;
}

/**
 * Position a content-sized floating element (popover, tooltip) next to its
 * trigger: below when it fits (or when there is no more room above), else
 * above, and clamped horizontally into the window or the content column.
 */
export function placeFloating(
  trigger: Element,
  floating: HTMLElement | null,
  {
    align = 'left',
    placement = 'auto',
    fallbackWidth = 320,
    fallbackHeight = 200,
    boundToContent = false,
    gap = 6,
  }: FloatingOptions = {},
): { left: number; top: number } {
  const rect = trigger.getBoundingClientRect();
  const height = floating?.offsetHeight ?? fallbackHeight;
  const width = floating?.offsetWidth ?? fallbackWidth;
  const vh = window.innerHeight;
  const vw = window.innerWidth;

  if (placement === 'right') {
    const top = rect.top + rect.height / 2 - height / 2;
    return {
      left: Math.min(rect.right + gap, vw - width - VIEWPORT_MARGIN),
      top: Math.max(VIEWPORT_MARGIN, Math.min(top, vh - height - VIEWPORT_MARGIN)),
    };
  }

  let minLeft = VIEWPORT_MARGIN;
  let maxRight = vw - VIEWPORT_MARGIN;
  // The .main area minus its padding, i.e. flush with the cards, so a wide
  // tooltip does not slide all the way to the window edge.
  const content = boundToContent ? trigger.closest('.main') : null;
  if (content) {
    const crect = content.getBoundingClientRect();
    const cs = window.getComputedStyle(content);
    minLeft = Math.max(minLeft, crect.left + parseFloat(cs.paddingLeft || '0'));
    maxRight = Math.min(maxRight, crect.right - parseFloat(cs.paddingRight || '0'));
  }

  const fitsBelow = rect.bottom + height + gap <= vh;
  const placeBelow = fitsBelow || rect.top < height + gap;
  let left =
    align === 'right'
      ? rect.right - width
      : align === 'center'
        ? rect.left + rect.width / 2 - width / 2
        : rect.left;
  left = Math.max(minLeft, Math.min(left, maxRight - width));
  const top = placeBelow
    ? rect.bottom + gap
    : Math.max(VIEWPORT_MARGIN, rect.top - height - gap);
  return { left, top };
}
