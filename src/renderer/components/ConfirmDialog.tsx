import React from 'react';
import { useT } from '../i18n';
import Modal from './Modal';
import { IconInfo, IconTrash } from './Icons';

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}

// Same shell as every other dialog (ModalHeader + body + footer). Sits above
// other modals, since it is often opened from one.
const ConfirmDialog: React.FC<Props> = ({ message, onConfirm, onCancel, danger }) => {
  const t = useT();
  return (
    <Modal
      className="modal-sm"
      icon={danger ? <IconTrash size={18} /> : <IconInfo size={18} />}
      tone={danger ? 'danger' : 'neutral'}
      title={t.confirm}
      onClose={onCancel}
      zIndex={1000}
      bodyStyle={{ whiteSpace: 'pre-wrap' }}
      footer={
        <>
          <button type="button" className="btn" onClick={onCancel}>
            {t.cancel}
          </button>
          <button
            type="button"
            className={`btn ${danger ? 'danger-filled' : 'primary-filled'}`}
            onClick={onConfirm}
          >
            {t.confirm}
          </button>
        </>
      }
    >
      {message}
    </Modal>
  );
};

export default ConfirmDialog;
