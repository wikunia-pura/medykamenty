import React from 'react';
import { IconClose } from './Icons';
import { useT } from '../i18n';

interface Props {
  icon: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  onClose: () => void;
  /** Color tint for the icon badge. Defaults to "neutral". */
  tone?: 'edit' | 'add' | 'danger' | 'warning' | 'neutral';
  /** On the title, so the dialog can point aria-labelledby at it. */
  id?: string;
}

const ModalHeader: React.FC<Props> = ({ icon, title, subtitle, onClose, tone = 'neutral', id }) => {
  const t = useT();
  return (
    <div className="modal-header">
      <div className="modal-header-row">
        <span className={`modal-header-icon modal-header-icon-${tone}`} aria-hidden>
          {icon}
        </span>
        <h2 className="modal-title" id={id}>
          {title}
        </h2>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          data-tooltip={t.close}
          aria-label={t.close}
        >
          <IconClose size={16} />
        </button>
      </div>
      {subtitle && <p className="modal-subtitle">{subtitle}</p>}
    </div>
  );
};

export default ModalHeader;
