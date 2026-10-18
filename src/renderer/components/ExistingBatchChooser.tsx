import React from 'react';
import type { EmailBatch } from '../../shared/types';
import { useT } from '../i18n';
import Modal from './Modal';
import { IconArrowLeft, IconClose, IconMail, IconPlus } from './Icons';
import { appLocale } from '../utils/format';

interface Props {
  batches: EmailBatch[];
  onOpen: (batch: EmailBatch) => void;
  onCreateNew: () => void;
  onCancel: () => void;
}

const ExistingBatchChooser: React.FC<Props> = ({
  batches,
  onOpen,
  onCreateNew,
  onCancel,
}) => {
  const t = useT();
  const isSingle = batches.length === 1;
  return (
    <Modal
      className="modal-md existing-batch-chooser"
      icon={<IconMail size={18} />}
      tone="edit"
      title={t.existingBatchChooserTitle}
      subtitle={isSingle ? t.existingBatchChooserHintOne : t.existingBatchChooserHint}
      onClose={onCancel}
      footer={
        <>
          <button type="button" className="btn" onClick={onCancel}>
            <IconClose size={12} /> {t.existingBatchCancelAction}
          </button>
          <button type="button" className="btn soft-edit" onClick={onCreateNew}>
            <IconPlus size={13} /> {t.existingBatchCreateNewAction}
          </button>
        </>
      }
    >
      <ul className="existing-batch-list">
        {batches.map((b, idx) => {
          const sent = b.emails.filter((e) => !!e.sentAt).length;
          const total = b.emails.length;
          const allSent = total > 0 && sent === total;
          const isLatest = idx === 0;
          return (
            <li key={b.id} className="existing-batch-row">
              <button
                type="button"
                className="existing-batch-row-btn"
                onClick={() => onOpen(b)}
                data-tooltip={t.existingBatchOpenAction}
              >
                <span className="existing-batch-row-main">
                  <span className="existing-batch-row-title">
                    {b.batchName || b.reportName}
                    {isLatest && !isSingle && (
                      <span className="tag" style={{ marginLeft: 8 }}>
                        {t.existingBatchOpenLatestAction}
                      </span>
                    )}
                  </span>
                  <span className="hint existing-batch-row-meta">
                    {new Date(b.generatedAt).toLocaleString(appLocale())}
                  </span>
                </span>
                <span className="existing-batch-row-stats">
                  <span
                    className={`tag ${
                      allSent ? 'success' : sent > 0 ? 'warn' : ''
                    }`}
                  >
                    {sent}/{total} {t.sentCount}
                  </span>
                  <IconArrowLeft
                    size={12}
                    className="existing-batch-row-arrow"
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </Modal>
  );
};

export default ExistingBatchChooser;
