import React, { useState } from 'react';
import type { TaskInstance } from '../../shared/types';
import { useT } from '../i18n';
import Modal from './Modal';
import { IconNote, IconTrash } from './Icons';

interface Props {
  task: TaskInstance;
  onCancel: () => void;
  onSave: (note: string) => void | Promise<void>;
}

const TaskNoteDialog: React.FC<Props> = ({ task, onCancel, onSave }) => {
  const t = useT();
  const [note, setNote] = useState<string>(task.note ?? '');
  const hadNote = !!task.note;

  return (
    <Modal
      className="modal-sm task-note-modal"
      icon={<IconNote size={18} />}
      tone="edit"
      title={hadNote ? t.taskEditNote : t.taskAddNote}
      onClose={onCancel}
      footer={
        <>
          {hadNote && (
            <button
              type="button"
              className="btn soft-danger task-note-modal-clear"
              onClick={() => void onSave('')}
            >
              <IconTrash size={13} /> {t.delete}
            </button>
          )}
          <button type="button" className="btn" onClick={onCancel}>
            {t.cancel}
          </button>
          <button type="button" className="btn primary-filled" onClick={() => void onSave(note)}>
            {t.save}
          </button>
        </>
      }
    >
      <div className="task-note-modal-task">
        <span className="task-note-modal-task-name">{task.name}</span>
        <span className="task-note-modal-task-dates">
          {task.startDate} → {task.endDate}
        </span>
      </div>
      <div className="form-row">
        <label className="form-label">{t.taskNote}</label>
        <textarea
          className="input task-note-textarea"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t.taskNotePlaceholder}
          rows={5}
          autoFocus
        />
      </div>
    </Modal>
  );
};

export default TaskNoteDialog;
