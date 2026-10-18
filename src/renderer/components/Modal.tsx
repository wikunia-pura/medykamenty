import React, { useId } from 'react';
import { useEscapeKey } from '../utils/useEscapeKey';
import ModalHeader from './ModalHeader';

interface Props {
  /** Overlay click, Escape and the header's close button. */
  onClose: () => void;
  /** Extra classes on the `.modal` box: size (modal-sm/md/lg/xl) and variants. */
  className?: string;
  /** The header is rendered only when a title is given. */
  icon?: React.ReactNode;
  tone?: React.ComponentProps<typeof ModalHeader>['tone'];
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  bodyClassName?: string;
  bodyStyle?: React.CSSProperties;
  /** Rendered in `.modal-footer`; omitted when empty. */
  footer?: React.ReactNode;
  /** Children go straight into `.modal` (no `.modal-body` wrapper), for
   *  dialogs with something between header and body, or a custom footer. */
  bare?: boolean;
  /** Stacked dialogs (e.g. a confirm opened from another modal) sit above. */
  zIndex?: number;
  /** Off while a dialog is busy, so a stray click doesn't abort the work. */
  closeOnOverlay?: boolean;
  closeOnEscape?: boolean;
  children?: React.ReactNode;
}

// The one dialog shell: overlay + `.modal` box + optional header/body/footer.
// Class names and nesting are what styles.css and useModalAutoWidth expect.
const Modal: React.FC<Props> = ({
  onClose,
  className,
  icon,
  tone,
  title,
  subtitle,
  bodyClassName,
  bodyStyle,
  footer,
  bare = false,
  zIndex,
  closeOnOverlay = true,
  closeOnEscape = true,
  children,
}) => {
  const titleId = useId();
  useEscapeKey(onClose, closeOnEscape);
  const hasHeader = title !== undefined;
  return (
    <div
      className="modal-overlay"
      style={zIndex !== undefined ? { zIndex } : undefined}
      onClick={closeOnOverlay ? onClose : undefined}
    >
      <div
        className={className ? `modal ${className}` : 'modal'}
        role="dialog"
        aria-modal="true"
        aria-labelledby={hasHeader ? titleId : undefined}
        onClick={(e) => e.stopPropagation()}
      >
        {hasHeader && (
          <ModalHeader
            id={titleId}
            icon={icon}
            tone={tone}
            title={title}
            subtitle={subtitle}
            onClose={onClose}
          />
        )}
        {bare ? (
          children
        ) : (
          <div
            className={bodyClassName ? `modal-body ${bodyClassName}` : 'modal-body'}
            style={bodyStyle}
          >
            {children}
          </div>
        )}
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Modal;
