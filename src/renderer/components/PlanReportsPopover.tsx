import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ShortageReportEntry, EmailBatch } from '../../shared/types';
import { useT } from '../i18n';
import type { T } from '../translations';
import { placeFloating, useAnchoredPosition } from '../utils/floating';
import { appLocale } from '../utils/format';

// "1 email" / "2 emaile" / "5 emaili" — Polish plural; English uses the first
// two forms.
function emailCountLabel(t: T, n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  const form =
    n === 1
      ? t.emailCount1
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? t.emailCount2
        : t.emailCount5;
  return form.replace('{n}', String(n));
}

interface Props {
  trigger: React.ReactNode;
  triggerClassName?: string;
  // Accessible name of the trigger. Not a native `title` — the popover itself
  // is the hover hint.
  triggerTitle?: string;
  reports: ShortageReportEntry[];
  batches: EmailBatch[];
  onSelectReport: (entry: ShortageReportEntry) => void;
  onSelectBatch: (batch: EmailBatch) => void;
}

const CLOSE_DELAY_MS = 120;

const PlanReportsPopover: React.FC<Props> = ({
  trigger,
  triggerClassName,
  triggerTitle,
  reports,
  batches,
  onSelectReport,
  onSelectBatch,
}) => {
  const t = useT();
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => () => cancelClose(), []);

  const coords = useAnchoredPosition(
    open,
    () =>
      triggerRef.current ? placeFloating(triggerRef.current, popoverRef.current) : null,
    true,
  );

  const total = reports.length + batches.length;

  return (
    <>
      <span
        ref={triggerRef}
        className={triggerClassName}
        aria-label={triggerTitle}
        onMouseEnter={() => {
          cancelClose();
          setOpen(true);
        }}
        onMouseLeave={scheduleClose}
      >
        {trigger}
      </span>
      {open &&
        createPortal(
          <div
            ref={popoverRef}
            className="plan-reports-popover"
            style={{
              left: coords?.left ?? -10000,
              top: coords?.top ?? -10000,
              visibility: coords ? 'visible' : 'hidden',
            }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="shortage-tooltip-header">
              {t.planLinkedReports} — {total}
            </div>
            {total === 0 && <div className="hint">{t.planNoLinkedReports}</div>}
            {reports.length > 0 && (
              <>
                <div className="plan-reports-section-title">
                  {t.planLinkedShortageReports} — {reports.length}
                </div>
                <ul className="plan-reports-list">
                  {reports.map((e) => (
                    <li key={e.id}>
                      <button
                        type="button"
                        className="plan-reports-item"
                        onClick={() => onSelectReport(e)}
                      >
                        <span className="plan-reports-item-name">{e.planName}</span>
                        <span className="plan-reports-item-meta">
                          {new Date(e.computedAt).toLocaleString(appLocale())}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {batches.length > 0 && (
              <>
                <div className="plan-reports-section-title">
                  {t.planLinkedEmailBatches} — {batches.length}
                </div>
                <ul className="plan-reports-list">
                  {batches.map((b) => (
                    <li key={b.id}>
                      <button
                        type="button"
                        className="plan-reports-item"
                        onClick={() => onSelectBatch(b)}
                      >
                        <span className="plan-reports-item-name">
                          {emailCountLabel(t, b.emails.length)}
                        </span>
                        <span className="plan-reports-item-meta">
                          {new Date(b.generatedAt).toLocaleString(appLocale())}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  );
};

export default PlanReportsPopover;
