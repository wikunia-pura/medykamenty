import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { placeFloating, useAnchoredPosition } from '../utils/floating';

// The app's tooltip for plain elements: anything with a `data-tooltip`
// attribute gets the same compact hover label as IconButton, without wrapping
// it in HoverTooltip. Use it instead of a native `title`.
//
//   <button data-tooltip={t.close} aria-label={t.close}>✕</button>
//
// Optional `data-tooltip-align="right"` lines it up with the element's right
// edge; `data-tooltip-placement="right"` puts it beside the element.
// Mounted once, in App.
const TooltipLayer: React.FC = () => {
  const [hover, setHover] = useState<{ el: HTMLElement; seq: number } | null>(null);
  const tipRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let seq = 0;
    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-tooltip]') ?? null;
      setHover((prev) => {
        if (!el || !el.dataset.tooltip) return null;
        return prev?.el === el ? prev : { el, seq: ++seq };
      });
    };
    const hide = () => setHover(null);
    document.addEventListener('mouseover', onOver);
    // Clicking usually changes or removes the element (closes a modal,
    // toggles a label); typing means the pointer is not what matters.
    document.addEventListener('mousedown', hide, true);
    document.addEventListener('keydown', hide, true);
    document.documentElement.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mousedown', hide, true);
      document.removeEventListener('keydown', hide, true);
      document.documentElement.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, []);

  const el = hover?.el;
  const coords = useAnchoredPosition(
    !!el,
    () =>
      el && el.isConnected
        ? placeFloating(el, tipRef.current, {
            align: el.dataset.tooltipAlign === 'right' ? 'right' : 'left',
            placement: el.dataset.tooltipPlacement === 'right' ? 'right' : 'auto',
            fallbackWidth: 160,
            fallbackHeight: 28,
          })
        : null,
    true,
    hover?.seq,
  );

  if (!el || !el.dataset.tooltip) return null;
  return createPortal(
    <div
      ref={tipRef}
      role="tooltip"
      className="hover-tooltip hover-tooltip-compact"
      style={{
        left: coords?.left ?? -10000,
        top: coords?.top ?? -10000,
        visibility: coords ? 'visible' : 'hidden',
      }}
    >
      {el.dataset.tooltip}
    </div>,
    document.body,
  );
};

export default TooltipLayer;
