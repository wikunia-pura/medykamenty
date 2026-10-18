import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { placeFloating, useAnchoredPosition } from '../utils/floating';

interface Props {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
  triggerClassName?: string;
}

const HoverTooltip: React.FC<Props> = ({
  trigger,
  children,
  align = 'left',
  className,
  triggerClassName,
}) => {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const coords = useAnchoredPosition(
    open,
    () =>
      triggerRef.current
        ? placeFloating(triggerRef.current, tooltipRef.current, {
            align,
            fallbackHeight: 240,
            boundToContent: true,
          })
        : null,
    true,
  );

  return (
    <>
      <span
        ref={triggerRef}
        className={triggerClassName}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {trigger}
      </span>
      {open &&
        createPortal(
          <div
            ref={tooltipRef}
            className={`hover-tooltip ${className ?? ''}`}
            style={{
              left: coords?.left ?? -10000,
              top: coords?.top ?? -10000,
              visibility: coords ? 'visible' : 'hidden',
            }}
          >
            {children}
          </div>,
          document.body,
        )}
    </>
  );
};

export default HoverTooltip;
