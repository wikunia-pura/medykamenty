import React, { useEffect, useRef, useState } from 'react';
import { useLang, useT } from '../i18n';
import { VIEW_ICONS } from '../viewIcons';
import { HeaderNav, useNavigation } from '../navigation';
import type {
  AppSettings,
  EmailBatch,
  Order,
  ProductionPlan,
  Product,
  RFQEmailRecord,
  ShortageGroup,
  ShortageLine,
  ShortageReport,
  ShortageReportEntry,
  Supplier,
  ExpiredBatchRef,
  DependencyShortageRef,
  PackagingComponent,
} from '../../shared/types';
import type { ViewKey } from './types';
import ExpiredStockModal from '../components/ExpiredStockModal';
import DependencyShortageModal, {
  DependencyDecisionTable,
  buildSubstituteCandidates,
  type DependencyRowChoice,
} from '../components/DependencyShortageModal';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingOverlay from '../components/LoadingOverlay';
import { SkeletonTable } from '../components/SkeletonRows';
import { useMinimumLoading } from '../utils/useMinimumLoading';
import NoPlansEmptyState from '../components/NoPlansEmptyState';
import {
  IconArchive,
  IconArrowLeft,
  IconCheck,
  IconClose,
  IconEdit,
  IconLink,
  IconMail,
  IconPlus,
  IconSettings,
  IconTrash,
  IconUnlink,
} from '../components/Icons';
import Toggle from '../components/Toggle';
import IconButton from '../components/IconButton';
import SearchableSelect from '../components/SearchableSelect';
import SupplierPickerModal from '../components/SupplierPickerModal';
import PlanEditorModal from '../components/PlanEditorModal';
import ShortageReportTooltip from '../components/ShortageReportTooltip';
import ModalHeader from '../components/ModalHeader';
import SegmentedControl from '../components/SegmentedControl';
import WarehouseMailModal from '../components/WarehouseMailModal';
import { useEscapeKey } from '../utils/useEscapeKey';
import { formatPrepareDate } from '../utils/warehouseMail';
import { localDateIso } from '../../shared/dates';
import HoverTooltip from '../components/HoverTooltip';
import { appLocale } from '../utils/format';

interface Props {
  selectedPlanId: string;
  onSelectPlan: (id: string) => void;
  onNavigate: (key: ViewKey) => void;
  onNavigateToEmails: (reportId: string) => void;
  focusReportId?: string;
  onFocusReportConsumed?: () => void;
  // When the view was opened from an order's workflow task, generated reports
  // are linked back to that order so they appear in the order's report list.
  orderTaskContextOrderId?: string;
  // Lets the user jump to an order from the "linked order" pill or column.
  onNavigateToOrder?: (orderId: string) => void;
  taskBanner?: React.ReactNode;
  // Prefills the warehouse pick-list mail; edits there are saved back to settings.
  warehouseEmail?: string;
  onSettingsChange?: (s: AppSettings) => void;
}

type ReportMode = 'preview' | 'edit';
type RequirementFilter = 'all' | 'short';

interface FocusState {
  report: ShortageReport;
  planId: string;
  planName: string;
  reportName: string;
  entryId: string | null;
  mode: ReportMode;
  originFromNav?: boolean;
}

// Module-level cache so the focused report survives navigating away and back.
const cache: { focus: FocusState | null } = { focus: null };

export const resetShortageReportFocus = () => {
  cache.focus = null;
};

const ShortageReportView: React.FC<Props> = ({
  selectedPlanId,
  onSelectPlan,
  onNavigate,
  onNavigateToEmails,
  focusReportId,
  onFocusReportConsumed,
  orderTaskContextOrderId,
  onNavigateToOrder,
  taskBanner,
  warehouseEmail,
  onSettingsChange,
}) => {
  const t = useT();
  const lang = useLang();
  const navCtx = useNavigation();
  // True after the initial data fetch (plans, suppliers, products, orders,
  // history). Used to gate the "linked plan / order deleted" warnings so they
  // don't flash during initial render while the lists are still empty.
  const [dataLoaded, setDataLoaded] = useState(false);
  const [plans, setPlans] = useState<ProductionPlan[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [batches, setBatches] = useState<EmailBatch[]>([]);
  const [supplierActionKey, setSupplierActionKey] = useState<string | null>(null);
  const [focus, setFocus] = useState<FocusState | null>(cache.focus);
  const [history, setHistory] = useState<ShortageReportEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState<string | null>(null);
  // First load: skeleton list instead of a blocking overlay.
  const [initialLoading, setInitialLoading] = useState(true);
  const showSkeleton = useMinimumLoading(initialLoading);
  // A supplier reassign (one line or a whole group) is running. Only one at a
  // time: every supplier picker is disabled meanwhile, and the ref guards
  // against a second pick landing before the re-render.
  const [reassigning, setReassigning] = useState(false);
  const reassigningRef = useRef(false);
  // Group whose supplier the user is currently changing via the modal.
  // null = modal closed.
  const [groupPickerTarget, setGroupPickerTarget] = useState<ShortageGroup | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<ShortageReportEntry | null>(null);
  // Ids the "delete all" confirm will remove — the rows visible when it was
  // opened, never the hidden archived ones.
  const [confirmDeleteAll, setConfirmDeleteAll] = useState<string[] | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [editingPlan, setEditingPlan] = useState<Partial<ProductionPlan> | null>(null);
  const [planModalReadOnly, setPlanModalReadOnly] = useState(false);
  const [titleDraft, setTitleDraft] = useState<string | null>(null);
  // Expired-stock gate: when the plan's materials have expired batches, the
  // user decides per-run which to count. `pendingExpired` drives the modal;
  // `expiredIncludeIds` remembers the decision so recomputes (e.g. after a
  // supplier reassign) stay consistent without re-prompting.
  const [pendingExpired, setPendingExpired] = useState<
    { batches: ExpiredBatchRef[]; planId: string; planName: string } | null
  >(null);
  const [expiredIncludeIds, setExpiredIncludeIds] = useState<string[]>([]);
  // "Zużywa"-shortage gate: when a cascade-consumed component (tape via
  // carton) would run short, the user decides per-run whether to accept the
  // shortage (a substitute exists — leave it out) or count it normally.
  // `acceptedDepIds` remembers the decision for recomputes.
  const [pendingDeps, setPendingDeps] = useState<
    { refs: DependencyShortageRef[]; planId: string; expiredIds: string[] } | null
  >(null);
  const [acceptedDepIds, setAcceptedDepIds] = useState<string[]>([]);
  const [depSubstitutions, setDepSubstitutions] = useState<Record<string, string>>({});
  // Full component catalog — used to offer substitution candidates in the
  // shared-packaging shortage prompt.
  const [components, setComponents] = useState<PackagingComponent[]>([]);
  // Editable copy of the "count this expired batch?" decision shown on the
  // generated report, so the user can change their mind and regenerate. Synced
  // from the report's own `included` flags whenever a fresh report loads.
  const [expiredDraft, setExpiredDraft] = useState<Set<string>>(new Set());
  // Same idea for the packaging decisions (licz brak / zaakceptuj / podmień):
  // an editable copy of what the report was computed with, so the user can
  // change their mind on the generated report and regenerate.
  const [depDraft, setDepDraft] = useState<Record<string, DependencyRowChoice>>({});
  const [depSubDraft, setDepSubDraft] = useState<Record<string, string>>({});
  // "Pełne zapotrzebowanie" card: every item of the plan, or only the short ones.
  const [requirementFilter, setRequirementFilter] = useState<RequirementFilter>('all');
  // Report whose warehouse pick-list mail is open (from the focus bar or a list row).
  const [warehouseMailEntryId, setWarehouseMailEntryId] = useState<string | null>(null);

  // Re-seed the expired-batch draft from whichever report is in focus.
  useEffect(() => {
    const eb = focus?.report?.expiredBatches ?? [];
    const included = eb.filter((b) => b.included).map((b) => b.batchId);
    setExpiredDraft(new Set(included));
    // Also the ids an in-place recompute (supplier reassign) runs with, so a
    // report opened from history keeps its own expired-batch decisions.
    setExpiredIncludeIds(included);
  }, [focus?.report?.computedAt, focus?.entryId]);

  // Re-seed the packaging-decision draft the same way. This also refreshes the
  // ids in-place recomputes use (supplier reassign), so opening an older report
  // and reassigning a supplier no longer silently drops its decisions.
  useEffect(() => {
    const refs = focus?.report?.dependencyShortages ?? [];
    const choices: Record<string, DependencyRowChoice> = {};
    const subs: Record<string, string> = {};
    for (const r of refs) {
      if (r.substitutedWithId) {
        choices[r.componentId] = 'substitute';
        subs[r.componentId] = r.substitutedWithId;
      } else {
        choices[r.componentId] = r.accepted ? 'accept' : 'count';
      }
    }
    setDepDraft(choices);
    setDepSubDraft(subs);
    setAcceptedDepIds(refs.filter((r) => r.accepted).map((r) => r.componentId));
    setDepSubstitutions(subs);
  }, [focus?.report?.computedAt, focus?.entryId]);

  const openPlanModal = (planId: string) => {
    const plan = plans.find((p) => p.id === planId);
    if (!plan) return;
    setEditingPlan({ ...plan });
    setPlanModalReadOnly(true);
  };

  const setFocusAndCache = (next: FocusState | null) => {
    setFocus(next);
    cache.focus = next;
  };

  const loadHistory = async () => {
    const list = await window.electronAPI.listShortageReports();
    setHistory(list);
    return list;
  };

  // Put an updated report (as returned by the mutation) into the history list
  // instead of re-fetching every report.
  const patchEntry = (entry: ShortageReportEntry | undefined) => {
    if (!entry) return;
    setHistory((prev) =>
      prev.some((e) => e.id === entry.id)
        ? prev.map((e) => (e.id === entry.id ? entry : e))
        : [entry, ...prev],
    );
  };

  // Batches carry a copy of their report's order link / archived flag; the
  // server cascades those changes, this mirrors them locally.
  const patchBatchesOfReport = (reportId: string, patch: Partial<EmailBatch>) =>
    setBatches((prev) =>
      prev.map((b) => {
        if (b.reportId !== reportId) return b;
        const next: EmailBatch = { ...b, ...patch };
        if (patch.orderId === undefined && 'orderId' in patch) delete next.orderId;
        if (patch.archived === false) delete next.archived;
        return next;
      }),
    );

  const reloadPlans = async () => {
    const ps = await window.electronAPI.listPlans();
    setPlans(ps);
    return ps;
  };

  useEffect(() => {
    void (async () => {
      setInitialLoading(true);
      try {
        const [ps, ss, pr, os, bs, cs, hs] = await Promise.all([
          window.electronAPI.listPlans(),
          window.electronAPI.listSuppliers(),
          window.electronAPI.listProducts(),
          window.electronAPI.listOrders().catch(() => [] as Order[]),
          window.electronAPI.listEmailBatches().catch(() => [] as EmailBatch[]),
          window.electronAPI.listComponents().catch(() => [] as PackagingComponent[]),
          window.electronAPI.listShortageReports(),
        ]);
        setPlans(ps);
        setSuppliers(ss);
        setProducts(pr);
        setOrders(os);
        setBatches(bs);
        setComponents(cs);
        setHistory(hs);
        if (!selectedPlanId && ps[0]) onSelectPlan(ps[0].id);
        setDataLoaded(true);
      } catch (err) {
        setError(t.loadDataFailed.replace('{error}', (err as Error).message));
      } finally {
        setInitialLoading(false);
      }
    })();
  }, []);

  // Open a specific report when navigated here from another view.
  useEffect(() => {
    if (!focusReportId) return;
    const entry = history.find((e) => e.id === focusReportId);
    if (entry) {
      openEntry(entry, 'preview', true);
      onFocusReportConsumed?.();
    }
  }, [focusReportId, history]);

  const openAddPlan = () => {
    setPlanModalReadOnly(false);
    setEditingPlan({
      name: `Plan ${localDateIso()}`,
      items: [],
      bulkMass: [],
      status: 'draft',
    });
  };

  const closePlanModal = () => {
    setEditingPlan(null);
    setPlanModalReadOnly(false);
  };

  const savePlan = async () => {
    if (!editingPlan || !editingPlan.name?.trim()) return;
    const payload = {
      name: editingPlan.name.trim(),
      items: editingPlan.items ?? [],
      bulkMass: editingPlan.bulkMass ?? [],
      status: editingPlan.status ?? 'draft',
    };
    const created = editingPlan.id
      ? await window.electronAPI.updatePlan(editingPlan.id, payload)
      : await window.electronAPI.createPlan(payload);
    closePlanModal();
    const ps = await reloadPlans();
    // Auto-select the freshly created plan so user can immediately compute.
    if (created && !editingPlan.id) {
      const newId = (created as ProductionPlan).id;
      if (newId && ps.some((p) => p.id === newId)) onSelectPlan(newId);
    }
  };

  // Runs the actual shortage computation + focuses the fresh report.
  const runCompute = async (
    planId: string,
    includeExpiredBatchIds: string[],
    acceptedDependencyIds: string[],
    substitutions: Record<string, string>,
  ) => {
    const plan = plans.find((p) => p.id === planId);
    setBusy(true);
    setLoaderMessage(t.loaderComputing);
    setError(null);
    try {
      const r = await window.electronAPI.computeShortages(
        planId,
        orderTaskContextOrderId,
        includeExpiredBatchIds,
        acceptedDependencyIds,
        substitutions,
      );
      const list = await loadHistory();
      const newest = list.find((e) => e.planId === planId);
      setFocusAndCache({
        report: r,
        planId,
        planName: plan?.name ?? '',
        reportName: newest?.reportName ?? '',
        entryId: newest?.id ?? null,
        mode: 'edit',
      });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
      setLoaderMessage(null);
    }
  };

  // "Przelicz ponownie" on an open report (expired-batch / packaging panels).
  // In edit mode the report is recomputed IN PLACE — same id, name, order
  // link, archive flag, receipts and warehouse notice. A report merely viewed
  // from history is a record of what was computed then: recomputing it from
  // today's stock creates a new report instead of rewriting the old one.
  const regenerateFocused = async (
    includeExpiredBatchIds: string[],
    acceptedDependencyIds: string[],
    substitutions: Record<string, string>,
  ) => {
    const cur = cache.focus;
    if (!cur) return;
    if (!cur.entryId || cur.mode !== 'edit') {
      await runCompute(cur.planId, includeExpiredBatchIds, acceptedDependencyIds, substitutions);
      return;
    }
    const entryId = cur.entryId;
    setBusy(true);
    setLoaderMessage(t.loaderComputing);
    setError(null);
    try {
      const entry = await window.electronAPI.recomputeShortageReport(entryId, {
        includeExpiredBatchIds,
        acceptedDependencyIds,
        substitutions,
      });
      patchEntry(entry);
      const latest = cache.focus;
      if (latest && latest.entryId === entryId) {
        setFocusAndCache({ ...latest, report: entry.report, reportName: entry.reportName });
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
      setLoaderMessage(null);
    }
  };

  // Second gate (after the expired one): shortages of components consumed
  // only via the "zużywa" cascade. If any exist, ask the user before the real
  // compute; otherwise compute straight away with nothing accepted.
  const gateDependencyShortages = async (planId: string, includeExpiredBatchIds: string[]) => {
    setBusy(true);
    setLoaderMessage(t.loaderComputing);
    try {
      const refs = await window.electronAPI.previewDependencyShortages(
        planId,
        includeExpiredBatchIds,
      );
      if (refs.length > 0) {
        setPendingDeps({ refs, planId, expiredIds: includeExpiredBatchIds });
        return;
      }
    } catch {
      // If the preview fails, fall through and compute with every shortage counted.
    } finally {
      setBusy(false);
      setLoaderMessage(null);
    }
    setAcceptedDepIds([]);
    setDepSubstitutions({});
    await runCompute(planId, includeExpiredBatchIds, [], {});
  };

  const compute = async () => {
    if (!selectedPlanId) return;
    const plan = plans.find((p) => p.id === selectedPlanId);
    setError(null);
    // Gate on expired stock first: if the plan's materials have expired
    // batches, let the user decide (per run) which to count before computing.
    try {
      const expired = await window.electronAPI.previewExpiredForPlan(selectedPlanId);
      if (expired.length > 0) {
        setPendingExpired({ batches: expired, planId: selectedPlanId, planName: plan?.name ?? '' });
        return;
      }
    } catch {
      // If the preview fails, fall through and compute with expired excluded.
    }
    setExpiredIncludeIds([]);
    await gateDependencyShortages(selectedPlanId, []);
  };

  // Makes `supplierId` the preferred supplier of `lines`' items, then
  // recomputes the focused report IN PLACE (same id, name, order link, archive
  // flag, receipts and warehouse notice) so the lines move to their new group.
  // A report that was never saved falls back to computing a fresh one.
  const reassignLines = async (lines: ShortageLine[], supplierId: string | null) => {
    if (!focus || focus.mode !== 'edit' || reassigningRef.current) return;
    if (lines.length === 0) return;
    reassigningRef.current = true;
    setReassigning(true);
    setError(null);
    const entryId = focus.entryId;
    const planId = focus.planId;
    try {
      await window.electronAPI.setPreferredSupplier(
        lines.map((l) => ({ kind: l.itemKind, id: l.itemId })),
        supplierId,
      );
      if (entryId) {
        const entry = await window.electronAPI.recomputeShortageReport(entryId, {
          includeExpiredBatchIds: expiredIncludeIds,
          acceptedDependencyIds: acceptedDepIds,
          substitutions: depSubstitutions,
        });
        patchEntry(entry);
        const cur = cache.focus;
        if (cur && cur.entryId === entryId) {
          setFocusAndCache({ ...cur, report: entry.report, reportName: entry.reportName });
        }
      } else {
        const r = await window.electronAPI.computeShortages(
          planId,
          orderTaskContextOrderId,
          expiredIncludeIds,
          acceptedDepIds,
          depSubstitutions,
        );
        const list = await loadHistory();
        const newest = list.find((e) => e.planId === planId);
        const cur = cache.focus;
        if (cur && cur.planId === planId && !cur.entryId) {
          setFocusAndCache({
            ...cur,
            report: r,
            reportName: newest?.reportName ?? cur.reportName,
            entryId: newest?.id ?? null,
          });
        }
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      reassigningRef.current = false;
      setReassigning(false);
    }
  };

  const reassignSupplier = (line: ShortageLine, newSupplierId: string) =>
    reassignLines([line], newSupplierId || null);

  // Bulk-reassign every line in `group` to `newSupplierId`.
  const reassignGroup = async (group: ShortageGroup, newSupplierId: string) => {
    setGroupPickerTarget(null);
    if (!newSupplierId || newSupplierId === group.supplierId) return;
    setLoaderMessage(t.loading);
    try {
      await reassignLines([...group.rawLines, ...group.componentLines], newSupplierId);
    } finally {
      setLoaderMessage(null);
    }
  };

  // Detect whether a group contains raw materials, components, or a mix —
  // drives the supplier-type filter on the picker so the user only sees
  // suppliers relevant to what they're reassigning.
  const groupTypeFilter = (group: ShortageGroup): 'raw' | 'component' | undefined => {
    const hasRaw = group.rawLines.length > 0;
    const hasComp = group.componentLines.length > 0;
    if (hasRaw && !hasComp) return 'raw';
    if (hasComp && !hasRaw) return 'component';
    return undefined;
  };

  const openEntry = (
    entry: ShortageReportEntry,
    mode: ReportMode,
    originFromNav = false,
  ) => {
    onSelectPlan(entry.planId);
    setError(null);
    setFocusAndCache({
      report: entry.report,
      planId: entry.planId,
      planName: entry.planName,
      reportName: entry.reportName,
      entryId: entry.id,
      mode,
      originFromNav,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const exitFocus = () => {
    setFocusAndCache(null);
    setError(null);
  };

  const handleBack = () => {
    if (focus?.originFromNav && navCtx?.canGoBack) {
      navCtx.goBack();
    } else {
      exitFocus();
    }
  };

  const commitTitleRename = async () => {
    if (!focus || titleDraft === null) return;
    const next = titleDraft.trim();
    setTitleDraft(null);
    if (!next || next === focus.reportName) return;
    if (!focus.entryId) {
      setError(t.reportRenameUnsaved);
      return;
    }
    try {
      const entry = await window.electronAPI.updateShortageReport(focus.entryId, {
        reportName: next,
      });
      patchEntry(entry);
      const cur = cache.focus;
      if (cur && cur.entryId === focus.entryId) {
        setFocusAndCache({ ...cur, reportName: entry?.reportName ?? next });
      }
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const onConfirmDelete = async () => {
    if (!confirmDelete) return;
    const id = confirmDelete.id;
    setConfirmDelete(null);
    setError(null);
    try {
      await window.electronAPI.deleteShortageReport(id);
      setHistory((prev) => prev.filter((e) => e.id !== id));
      if (cache.focus?.entryId === id) setFocusAndCache(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const onConfirmDeleteAll = async () => {
    const ids = confirmDeleteAll ?? [];
    setConfirmDeleteAll(null);
    if (ids.length === 0) return;
    setError(null);
    setInfo(null);
    setBusy(true);
    setLoaderMessage(t.deleteAllInProgress);
    try {
      const { deleted } = await window.electronAPI.deleteShortageReports(ids);
      const gone = new Set(ids);
      setHistory((prev) => prev.filter((e) => !gone.has(e.id)));
      if (cache.focus?.entryId && gone.has(cache.focus.entryId)) setFocusAndCache(null);
      setInfo(t.deleteAllSuccess.replace('{n}', String(deleted)));
    } catch (err) {
      setError((err as Error).message);
      await loadHistory();
    } finally {
      setBusy(false);
      setLoaderMessage(null);
    }
  };

  const fmt = (n: number, unit: ShortageLine['unit']) =>
    n.toFixed(unit === 'pcs' ? 0 : 2);

  const hasPlans = plans.length > 0;

  // ID of the report whose order link is being changed. Drives the
  // ReportOrderPicker overlay (rendered in both list and focus return paths
  // below). null = picker closed.
  const [pickerEntryId, setPickerEntryId] = useState<string | null>(null);

  const setReportOrder = async (entryId: string, orderId: string | null) => {
    setBusy(true);
    try {
      // The focus bar reads the order link from the history entry.
      const entry = await window.electronAPI.updateShortageReport(entryId, { orderId });
      patchEntry(entry);
      patchBatchesOfReport(entryId, { orderId: orderId ?? undefined });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
      setPickerEntryId(null);
    }
  };

  const setReportArchived = async (entryId: string, archived: boolean) => {
    setBusy(true);
    try {
      const entry = await window.electronAPI.updateShortageReport(entryId, { archived });
      patchEntry(entry);
      // The server cascades the archived flag to linked email batches.
      patchBatchesOfReport(entryId, { archived });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  // For a given supplier group, find the latest RFQ email record across all
  // email batches that were generated from the currently focused report.
  // Returns the most-recent match (or null if none) so the user can toggle
  // its sent status directly from the shortage report view.
  const findLatestEmailForGroup = (
    g: ShortageGroup,
  ): { batch: EmailBatch; email: RFQEmailRecord } | null => {
    if (!focus?.entryId) return null;
    const reportBatches = batches
      .filter((b) => b.reportId === focus.entryId)
      .sort(
        (a, b) =>
          new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime(),
      );
    for (const b of reportBatches) {
      const email = b.emails.find((e) => {
        if (g.supplierId) return e.supplierId === g.supplierId;
        // Unassigned group: match the email with no supplierId.
        return !e.supplierId;
      });
      if (email) return { batch: b, email };
    }
    return null;
  };

  const supplierReceiptKey = (g: ShortageGroup): string => g.supplierId ?? '__none__';

  const getGroupReceipt = (g: ShortageGroup): { receivedAt: string } | null => {
    const entry = focus?.entryId
      ? history.find((e) => e.id === focus.entryId)
      : null;
    const key = supplierReceiptKey(g);
    const found = (entry?.supplierReceipts ?? []).find(
      (r) => r.supplierId === key,
    );
    return found ? { receivedAt: found.receivedAt } : null;
  };

  const toggleEmailSentForGroup = async (g: ShortageGroup) => {
    const match = findLatestEmailForGroup(g);
    if (!match) return;
    const actionKey = `mail:${supplierReceiptKey(g)}`;
    setSupplierActionKey(actionKey);
    setError(null);
    try {
      const nextSentAt = match.email.sentAt ? null : new Date().toISOString();
      const updated = await window.electronAPI.markEmailSent(
        match.batch.id,
        match.email.id,
        nextSentAt,
      );
      if (updated) setBatches((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSupplierActionKey(null);
    }
  };

  const toggleReceiptForGroup = async (g: ShortageGroup) => {
    if (!focus?.entryId) return;
    const actionKey = `receipt:${supplierReceiptKey(g)}`;
    setSupplierActionKey(actionKey);
    setError(null);
    try {
      const current = getGroupReceipt(g);
      const nextReceivedAt = current ? null : new Date().toISOString();
      const entry = await window.electronAPI.setReportSupplierReceived(
        focus.entryId,
        supplierReceiptKey(g),
        nextReceivedAt,
      );
      patchEntry(entry);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSupplierActionKey(null);
    }
  };

  // Marks (or, with null, unmarks) the warehouse pick-list mail as sent.
  // Errors propagate to the mail modal, which shows them in place.
  const setWarehouseNotice = async (entryId: string, prepareFor: string | null) => {
    const entry = await window.electronAPI.updateShortageReport(entryId, {
      warehouseNotice: prepareFor ? { prepareFor, sentAt: new Date().toISOString() } : null,
    });
    patchEntry(entry);
  };

  // Suppliers whose delivery is not yet marked as received. Empty = everything
  // is complete ("skompletowane"), including when nothing had to be ordered.
  const pendingSuppliersOf = (
    report: ShortageReport,
    receipts: ShortageReportEntry['supplierReceipts'],
  ): string[] => {
    const received = new Set((receipts ?? []).map((r) => r.supplierId));
    return report.groups
      .filter(
        (g) =>
          g.rawLines.length + g.componentLines.length > 0 &&
          !received.has(supplierReceiptKey(g)),
      )
      .map((g) => g.supplierName);
  };

  // The warehouse mail modal for `warehouseMailEntryId` — rendered in both the
  // focused view and the list, so it works from either.
  const renderWarehouseMail = () => {
    const entry = warehouseMailEntryId
      ? history.find((e) => e.id === warehouseMailEntryId)
      : undefined;
    if (!entry) return null;
    const order = entry.orderId ? orders.find((o) => o.id === entry.orderId) : undefined;
    const planName = plans.find((p) => p.id === entry.planId)?.name ?? entry.planName;
    const notice = entry.warehouseNotice;
    // Default "prepare for" day: the one already sent, else the linked order's
    // start date while it still lies ahead, else left for the user to pick.
    const orderStart = order?.startDate;
    const initialDate =
      notice?.prepareFor ?? (orderStart && orderStart >= localDateIso() ? orderStart : '');
    return (
      <WarehouseMailModal
        key={entry.id}
        runName={order?.name ?? planName}
        rawLines={entry.report.rawLines ?? []}
        componentLines={entry.report.componentLines ?? []}
        pendingSuppliers={pendingSuppliersOf(entry.report, entry.supplierReceipts)}
        initialDate={initialDate}
        initialTo={warehouseEmail ?? ''}
        sentAt={notice?.sentAt}
        onSaveTo={(email) => void saveWarehouseEmail(email)}
        onToggleSent={(prepareFor) => setWarehouseNotice(entry.id, prepareFor)}
        onClose={() => setWarehouseMailEntryId(null)}
      />
    );
  };

  const saveWarehouseEmail = async (email: string) => {
    try {
      const next = await window.electronAPI.updateSettings({ warehouseEmail: email });
      onSettingsChange?.(next);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  // ----- Focused view (compute / edit / preview a single report) -----
  if (focus) {
    const { report, mode, reportName } = focus;
    const linkedPlan = focus.planId
      ? plans.find((p) => p.id === focus.planId)
      : undefined;
    const planMissing = dataLoaded && !!focus.planId && !linkedPlan;
    const livePlanName = linkedPlan?.name ?? focus.planName;
    const focusedEntry = focus.entryId
      ? history.find((e) => e.id === focus.entryId)
      : null;
    const focusOrderId = focusedEntry?.orderId;
    const linkedOrder = focusOrderId ? orders.find((o) => o.id === focusOrderId) : null;
    const orderMissing = dataLoaded && !!focusOrderId && !linkedOrder;

    // Every item the plan consumes — the lines carry shortage-free items too;
    // only the supplier groups are filtered to what is short.
    const allLines = [...(report.rawLines ?? []), ...(report.componentLines ?? [])];
    const shortLines = allLines.filter((l) => l.shortage > 0);
    const visibleRequirementLines = requirementFilter === 'short' ? shortLines : allLines;
    const pendingSuppliers = pendingSuppliersOf(report, focusedEntry?.supplierReceipts);
    const warehouseNotice = focusedEntry?.warehouseNotice;

    // Packaging decisions carried on the report (see the panel below).
    const depRefs = report.dependencyShortages ?? [];
    const depRows = depRefs.map((r) => ({
      componentId: r.componentId,
      name: r.componentName,
      consumedBy: r.consumedBy,
      detail:
        r.required != null
          ? t.depShortageDetailReport
              .replace('{required}', r.required.toLocaleString(appLocale()))
              .replace('{available}', r.available.toLocaleString(appLocale()))
              .replace('{shortage}', (r.shortage ?? 0).toLocaleString(appLocale()))
          : t.depShortageSubstitutedWith.replace('{name}', r.substitutedWithName ?? '—'),
      candidates: buildSubstituteCandidates(components, r.componentId),
    }));
    const depChoiceFor = (id: string): DependencyRowChoice => depDraft[id] ?? 'count';
    const regenerateWithDepDecisions = () => {
      const acceptedIds: string[] = [];
      const subs: Record<string, string> = {};
      for (const r of depRefs) {
        const choice = depChoiceFor(r.componentId);
        if (choice === 'accept') acceptedIds.push(r.componentId);
        else if (choice === 'substitute' && depSubDraft[r.componentId]) {
          subs[r.componentId] = depSubDraft[r.componentId];
        }
      }
      // The expired-batch draft rides along so a decision ticked in the panel
      // above isn't lost by regenerating from here.
      const expiredIds = [...expiredDraft];
      setExpiredIncludeIds(expiredIds);
      setAcceptedDepIds(acceptedIds);
      setDepSubstitutions(subs);
      void regenerateFocused(expiredIds, acceptedIds, subs);
    };

    return (
      <div className="main">
        <div className="focus-bar">
          <button className="btn" onClick={handleBack}>
            <IconArrowLeft size={14} /> {t.backToList}
          </button>
          <div className="focus-bar-text">
            {titleDraft !== null ? (
              <input
                autoFocus
                className="focus-bar-title-input"
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={() => void commitTitleRename()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void commitTitleRename();
                  } else if (e.key === 'Escape') {
                    e.preventDefault();
                    setTitleDraft(null);
                  }
                }}
              />
            ) : (
              <h1
                className="focus-bar-title focus-bar-title-editable"
                onClick={() => setTitleDraft(reportName || '')}
              >
                {reportName || t.shortageReport}
                <IconEdit size={13} className="focus-bar-title-pencil" />
              </h1>
            )}
            {focus.planId && livePlanName && (
              <span className="focus-bar-meta">
                <span className="hint">{t.selectedPlan}:</span>{' '}
                <HoverTooltip
                  className="hover-tooltip-compact"
                  trigger={
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => openPlanModal(focus.planId)}
                      disabled={planMissing}
                    >
                      {livePlanName}
                    </button>
                  }
                >
                  {planMissing ? t.linkedPlanDeleted : t.openPlan}
                </HoverTooltip>
                {planMissing && (
                  <span className="tag danger" style={{ marginLeft: 6 }}>
                    {t.linkedPlanDeletedTag}
                  </span>
                )}
              </span>
            )}
            {/* Only when the report is linked to an order — an empty "—" here
                read as missing data. Linking lives in the chain-icon button. */}
            {focus.entryId && focusOrderId && (
              <span className="focus-bar-meta">
                <span className="hint">{t.orders}:</span>{' '}
                {linkedOrder ? (
                  <HoverTooltip
                    className="hover-tooltip-compact"
                    trigger={
                      <button
                        type="button"
                        className="link-button"
                        onClick={() => onNavigateToOrder?.(linkedOrder.id)}
                      >
                        {linkedOrder.name}
                      </button>
                    }
                  >
                    {t.orderDetails}
                  </HoverTooltip>
                ) : orderMissing ? (
                  <HoverTooltip
                    className="hover-tooltip-compact"
                    trigger={<span className="tag danger">{t.orderDeletedTag}</span>}
                  >
                    {t.orderDeleted}
                  </HoverTooltip>
                ) : null}
              </span>
            )}
            {focus.entryId && allLines.length > 0 && (
              <span className="focus-bar-meta">
                <span className="hint">{t.warehouseStatus}:</span>{' '}
                {warehouseNotice ? (
                  <span className="tag success">
                    <IconCheck size={11} />{' '}
                    {t.warehouseSentTag.replace(
                      '{date}',
                      formatPrepareDate(warehouseNotice.prepareFor, lang),
                    )}
                  </span>
                ) : pendingSuppliers.length === 0 ? (
                  <span className="tag success">{t.warehouseComplete}</span>
                ) : (
                  <span className="tag warn">
                    {t.warehouseAwaiting.replace('{n}', String(pendingSuppliers.length))}
                  </span>
                )}
              </span>
            )}
          </div>
          <div className="btn-row">
            {/* Secondary actions are icon-only so the title and meta keep the room. */}
            {focus.entryId && (
              <>
                {focusOrderId ? (
                  <IconButton
                    className="soft-danger"
                    icon={<IconUnlink size={15} />}
                    label={t.unlinkOrder}
                    onClick={() => void setReportOrder(focus.entryId!, null)}
                  />
                ) : (
                  <IconButton
                    className="soft-edit"
                    icon={<IconLink size={15} />}
                    label={t.linkOrder}
                    onClick={() => {
                      if (orderTaskContextOrderId) {
                        void setReportOrder(focus.entryId!, orderTaskContextOrderId);
                      } else {
                        setPickerEntryId(focus.entryId);
                      }
                    }}
                    disabled={orders.length === 0}
                  />
                )}
              </>
            )}
            {mode === 'preview' ? (
              <IconButton
                className="soft-edit"
                icon={<IconEdit size={15} />}
                label={t.editMode}
                onClick={() => setFocusAndCache({ ...focus, mode: 'edit' })}
              />
            ) : (
              <>
                {focus.entryId && focusedEntry && (
                  <IconButton
                    className="soft-neutral"
                    icon={<IconArchive size={15} />}
                    label={focusedEntry.archived ? t.unarchiveReport : t.archiveReport}
                    onClick={() =>
                      void setReportArchived(focus.entryId!, !focusedEntry.archived)
                    }
                    disabled={busy}
                  />
                )}
                <IconButton
                  className="soft-edit"
                  icon={<IconCheck size={15} />}
                  label={t.finishEditing}
                  onClick={() => setFocusAndCache({ ...focus, mode: 'preview' })}
                />
              </>
            )}
            {/* Once marked as sent it turns into a muted "done" state; it still
                opens the mail so it can be re-read or unmarked. */}
            <button
              className={`btn ${warehouseNotice ? 'soft-neutral' : 'primary-filled'}`}
              onClick={() => setWarehouseMailEntryId(focus.entryId)}
              disabled={!focus.entryId || allLines.length === 0}
            >
              {/* Both labels share one cell, the inactive one hidden, so the button
                  keeps the width of the longer label whichever state it's in. */}
              <span className="swap-label">
                <span className={warehouseNotice ? undefined : 'is-hidden'}>
                  <IconCheck size={13} /> {t.warehouseMailSent}
                </span>
                <span className={warehouseNotice ? 'is-hidden' : undefined}>
                  <IconMail size={13} /> {t.warehouseMail}
                </span>
              </span>
            </button>
            <button
              className="btn soft-success"
              onClick={() => focus.entryId && onNavigateToEmails(focus.entryId)}
              disabled={!focus.entryId || focus.report.groups.length === 0}
            >
              <IconMail size={13} /> {t.supplierMail}
            </button>
          </div>
        </div>
        {taskBanner}

        {pickerEntryId && (
          <ReportOrderPicker
            orders={orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled')}
            onCancel={() => setPickerEntryId(null)}
            onPick={(orderId) => void setReportOrder(pickerEntryId, orderId)}
          />
        )}

        {error && <div className="card error-text">{error}</div>}

        {planMissing && (
          <div className="card" style={{ borderColor: 'var(--warning)' }}>
            <strong className="warn-text">{t.linkedPlanDeleted}</strong>
          </div>
        )}

        {report.warnings.length > 0 && (
          <div className="card" style={{ borderColor: 'var(--warning)' }}>
            <strong className="warn-text">{t.warnings}</strong>
            <ul>
              {report.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        {report.expiredBatches && report.expiredBatches.length > 0 && (
          <div className="card expired-report-panel">
            <strong className="warn-text">{t.expiredStockTitle}</strong>
            <div className="hint" style={{ margin: '4px 0 10px' }}>
              {t.expiredReportPanelHint}
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>{t.name}</th>
                    <th className="num">{t.stock}</th>
                    <th>{t.expiry}</th>
                    <th>{t.expiredStockInclude}</th>
                  </tr>
                </thead>
                <tbody>
                  {report.expiredBatches.map((b) => {
                    const on = expiredDraft.has(b.batchId);
                    const retested = !!b.effectiveExpiry && b.effectiveExpiry !== b.originalExpiry;
                    return (
                      <tr key={b.batchId}>
                        <td className="col-wrap">
                          {b.rawMaterialName}
                          {b.note && <div className="hint">{b.note}</div>}
                        </td>
                        <td className="num">
                          {b.qty.toLocaleString(appLocale())} {b.unit}
                        </td>
                        <td>
                          <span className="stock-batch-flag">
                            {b.effectiveExpiry
                              ? new Date(b.effectiveExpiry).toLocaleDateString(appLocale())
                              : '—'}
                          </span>
                          {retested && (
                            <div className="hint">
                              {t.expiryOriginal}:{' '}
                              {b.originalExpiry
                                ? new Date(b.originalExpiry).toLocaleDateString(appLocale())
                                : '—'}
                            </div>
                          )}
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            checked={on}
                            disabled={planMissing}
                            onChange={() =>
                              setExpiredDraft((prev) => {
                                const next = new Set(prev);
                                if (next.has(b.batchId)) next.delete(b.batchId);
                                else next.add(b.batchId);
                                return next;
                              })
                            }
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="row" style={{ marginTop: 10 }}>
              <div className="spacer" />
              <button
                className="btn primary-filled"
                disabled={busy || planMissing}
                onClick={() => {
                  const ids = [...expiredDraft];
                  setExpiredIncludeIds(ids);
                  void regenerateFocused(ids, acceptedDepIds, depSubstitutions);
                }}
              >
                {t.expiredReportRegenerate}
              </button>
            </div>
          </div>
        )}

        {depRows.length > 0 && (
          <div className="card dep-report-panel">
            <strong className="warn-text">{t.depShortageTitle}</strong>
            <div className="hint" style={{ margin: '4px 0 10px' }}>
              {t.depShortagePanelHint}
            </div>
            <DependencyDecisionTable
              rows={depRows}
              choiceFor={depChoiceFor}
              substituteFor={(id) => depSubDraft[id] ?? ''}
              onChoice={(row, choice) => {
                setDepDraft((prev) => ({ ...prev, [row.componentId]: choice }));
                if (choice === 'substitute' && !depSubDraft[row.componentId] && row.candidates[0]) {
                  setDepSubDraft((prev) => ({
                    ...prev,
                    [row.componentId]: row.candidates[0].value,
                  }));
                }
              }}
              onSubstitute={(id, val) => setDepSubDraft((prev) => ({ ...prev, [id]: val }))}
              disabled={planMissing}
            />
            <div className="row" style={{ marginTop: 10 }}>
              <div className="spacer" />
              <button
                className="btn primary-filled"
                disabled={busy || planMissing}
                onClick={regenerateWithDepDecisions}
              >
                {t.expiredReportRegenerate}
              </button>
            </div>
          </div>
        )}

        {report.groups.length === 0 && (
          <div className="card">
            <strong>{t.noShortages}</strong>
          </div>
        )}

        {report.groups.length > 0 && (
          <div className="report-section-header">
            <h2>
              {t.shortagesBySupplierTitle}{' '}
              <span className="hint">({report.groups.length})</span>
            </h2>
          </div>
        )}

        {report.groups.map((g) => {
          const lines = [...g.rawLines, ...g.componentLines];
          if (lines.length === 0) return null;
          const groupKey = supplierReceiptKey(g);
          const emailMatch = findLatestEmailForGroup(g);
          const receipt = getGroupReceipt(g);
          const mailBusy = supplierActionKey === `mail:${groupKey}`;
          const receiptBusy = supplierActionKey === `receipt:${groupKey}`;
          const mailSent = !!emailMatch?.email.sentAt;
          return (
            <div key={groupKey} className="card">
              <div className="card-header">
                <div className="card-title">
                  {g.supplierName}{' '}
                  <span className="hint">({lines.length})</span>
                  {g.supplierEmail && (
                    <span className="hint" style={{ marginLeft: 8 }}>
                      &lt;{g.supplierEmail}&gt;
                    </span>
                  )}
                </div>
                <div className="btn-row">
                  {mode === 'edit' && (
                    <button
                      className="btn btn-sm soft-edit"
                      onClick={() => setGroupPickerTarget(g)}
                      disabled={reassigning}
                    >
                      <IconEdit size={13} />{' '}
                      {g.supplierId ? t.changeSupplier : t.assignSupplier}
                    </button>
                  )}
                  {emailMatch && (
                    <button
                      className={`btn btn-sm ${mailSent ? 'soft-danger' : 'soft-success'}`}
                      onClick={() => void toggleEmailSentForGroup(g)}
                      disabled={mailBusy}
                    >
                      <IconCheck size={13} />{' '}
                      {mailSent ? t.unmarkSent : t.markSent}
                    </button>
                  )}
                  <button
                    className={`btn btn-sm ${receipt ? 'soft-danger' : 'soft-success'}`}
                    onClick={() => void toggleReceiptForGroup(g)}
                    disabled={receiptBusy || !focus.entryId}
                  >
                    <IconCheck size={13} />{' '}
                    {receipt ? t.unmarkReceived : t.markReceived}
                  </button>
                </div>
              </div>
              {(mailSent || receipt) && (
                <div className="supplier-status-row">
                  {mailSent && emailMatch && (
                    <span className="tag success">
                      <IconCheck size={11} /> {t.mailSentBadge}{' '}
                      <span className="hint" style={{ marginLeft: 4 }}>
                        {new Date(emailMatch.email.sentAt!).toLocaleString(appLocale())}
                      </span>
                    </span>
                  )}
                  {receipt && (
                    <span className="tag success">
                      <IconCheck size={11} /> {t.receivedBadge}{' '}
                      <span className="hint" style={{ marginLeft: 4 }}>
                        {new Date(receipt.receivedAt).toLocaleString(appLocale())}
                      </span>
                    </span>
                  )}
                </div>
              )}
              <table className="table shortage-table">
                <colgroup>
                  <col style={{ width: '22%' }} />
                  <col style={{ width: 90 }} />
                  <col style={{ width: 200 }} />
                  <col style={{ width: 100 }} />
                  <col style={{ width: 100 }} />
                  <col style={{ width: 100 }} />
                  <col style={{ width: 120 }} />
                  <col style={{ width: 110 }} />
                  <col style={{ width: 80 }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>{t.name}</th>
                    <th>{t.itemKind}</th>
                    <th>{t.supplier}</th>
                    <th className="num">{t.required}</th>
                    <th className="num">{t.available}</th>
                    <th className="num">{t.shortage}</th>
                    <th className="num">{t.suggestedOrder}</th>
                    <th className="num">{t.moq}</th>
                    <th>{t.unit}</th>
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => {
                    const key = `${line.itemKind}-${line.itemId}`;
                    return (
                      <tr key={key}>
                        <td className="col-wrap">{line.itemName}</td>
                        <td>
                          <span className="tag">
                            {line.itemKind === 'raw' ? t.itemKindRaw : t.itemKindComponent}
                          </span>
                        </td>
                        <td>
                          {mode === 'edit' ? (
                            <SearchableSelect
                              options={suppliers.map((s) => ({ value: s.id, label: s.name }))}
                              value={line.preferredSupplierId ?? ''}
                              onChange={(val) => reassignSupplier(line, val)}
                              placeholder={t.selectSupplier}
                              disabled={reassigning}
                            />
                          ) : (
                            <span>
                              {line.preferredSupplierId
                                ? suppliers.find((s) => s.id === line.preferredSupplierId)
                                    ?.name ?? '—'
                                : '—'}
                            </span>
                          )}
                        </td>
                        <td className="num">{fmt(line.required, line.unit)}</td>
                        <td className="num">{fmt(line.available, line.unit)}</td>
                        <td className="num error-text">{fmt(line.shortage, line.unit)}</td>
                        <td className="num">
                          <strong>{fmt(line.suggestedOrder, line.unit)}</strong>
                        </td>
                        <td className="num">{line.moq ?? ''}</td>
                        <td>{line.unit}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          );
        })}

        {allLines.length > 0 && (
          <>
            <div className="report-section-header is-separated">
              <div>
                <h2>
                  {t.fullRequirementTitle} <span className="hint">({allLines.length})</span>
                </h2>
                <div className="hint">{t.fullRequirementHint}</div>
              </div>
              <SegmentedControl
                size="sm"
                value={requirementFilter}
                onChange={setRequirementFilter}
                ariaLabel={t.fullRequirementTitle}
                options={[
                  {
                    value: 'all',
                    label: `${t.fullRequirementFilterAll} (${allLines.length})`,
                  },
                  {
                    value: 'short',
                    label: `${t.fullRequirementFilterShort} (${shortLines.length})`,
                    tone: 'danger',
                  },
                ]}
              />
            </div>
            <div className="card">
              {visibleRequirementLines.length === 0 ? (
                <div className="hint">{t.fullRequirementNothingShort}</div>
              ) : (
                <table className="table shortage-table">
                  <colgroup>
                    <col style={{ width: '34%' }} />
                    <col style={{ width: 110 }} />
                    <col style={{ width: 120 }} />
                    <col style={{ width: 120 }} />
                    <col style={{ width: 120 }} />
                    <col style={{ width: 80 }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>{t.name}</th>
                      <th>{t.itemKind}</th>
                      <th className="num">{t.available}</th>
                      <th className="num">{t.required}</th>
                      <th className="num">{t.fullRequirementLeftOver}</th>
                      <th>{t.unit}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRequirementLines.map((line) => (
                      <tr key={`${line.itemKind}-${line.itemId}`}>
                        <td className="col-wrap">{line.itemName}</td>
                        <td>
                          <span className="tag">
                            {line.itemKind === 'raw' ? t.itemKindRaw : t.itemKindComponent}
                          </span>
                        </td>
                        <td className="num">{fmt(line.available, line.unit)}</td>
                        <td className="num">{fmt(line.required, line.unit)}</td>
                        <td className={`num${line.shortage > 0 ? ' error-text' : ''}`}>
                          {line.shortage > 0
                            ? `−${fmt(line.shortage, line.unit)}`
                            : fmt(line.available - line.required, line.unit)}
                        </td>
                        <td>{line.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}

        {focus.entryId && focus.report.groups.length > 0 && (
          <button
            className="floating-next"
            onClick={() => onNavigateToEmails(focus.entryId!)}
          >
            <span className="floating-next-step">3</span>
            <span className="floating-next-text">
              <span className="floating-next-hint">{t.nextStep}</span>
              <span>{t.emailGenerator}</span>
            </span>
            <span className="floating-next-arrow">→</span>
          </button>
        )}

        {editingPlan && (
          <PlanEditorModal
            editing={editingPlan}
            products={products}
            setEditing={setEditingPlan}
            onCancel={closePlanModal}
            onSave={savePlan}
            readOnly={planModalReadOnly}
            onEnterEdit={() => setPlanModalReadOnly(false)}
          />
        )}

        {groupPickerTarget && (
          <SupplierPickerModal
            suppliers={suppliers}
            currentSupplierId={groupPickerTarget.supplierId}
            typeFilter={groupTypeFilter(groupPickerTarget)}
            onCancel={() => setGroupPickerTarget(null)}
            onPick={(id) => reassignGroup(groupPickerTarget, id)}
          />
        )}

        {renderWarehouseMail()}
      </div>
    );
  }

  // ----- List view (default) -----
  return (
    <div className="main">
      <div className="page-header">
        <HeaderNav />
        <h1>{t.shortageReport}</h1>
        {history.length > 0 && (
          <span className="page-header-count">{history.length}</span>
        )}
        <span style={{ marginLeft: 'auto' }}>
          <IconButton
            className="btn-sm"
            icon={<IconSettings size={14} />}
            label={t.settings}
            onClick={() => setSettingsOpen(true)}
          />
        </span>
      </div>
      {taskBanner}

      {!hasPlans && !showSkeleton ? (
        <NoPlansEmptyState onAddPlan={() => onNavigate('productionPlan')} />
      ) : (
        <div className="compute-hero">
          <span className="compute-hero-icon" aria-hidden>{VIEW_ICONS.shortageReport}</span>
          <div className="compute-hero-text">
            <span className="compute-hero-title">{t.computeShortages}</span>
            <span className="compute-hero-hint">{t.dashboardMissingItems}</span>
            <div className="compute-hero-controls">
              <SearchableSelect
                options={plans.map((p) => ({ value: p.id, label: p.name }))}
                value={selectedPlanId}
                onChange={onSelectPlan}
                placeholder={t.selectPlanFirst}
                footerAction={{
                  label: t.addPlanCta,
                  icon: <IconPlus size={13} />,
                  onClick: openAddPlan,
                }}
              />
              <button
                className="compute-hero-cta"
                onClick={compute}
                disabled={!selectedPlanId || busy}
              >
                {busy ? t.loading : t.computeShortages} →
              </button>
            </div>
            {error && <div className="compute-hero-error">{error}</div>}
          </div>
        </div>
      )}

      {showSkeleton && (
        <div className="card card-fill">
          <div className="card-header">
            <div>
              <div className="card-title">{t.olderReportsTitle}</div>
              <div className="hint">{t.olderReportsHint}</div>
            </div>
          </div>
          <SkeletonTable
            headers={[t.reportName, t.selectedPlan, t.orders, t.computedAtLabel, t.shortageReport]}
            actionsHeader={t.actionsHeader}
          />
        </div>
      )}

      {!showSkeleton && history.length > 0 && (() => {
        const visibleHistory = history.filter((e) => showArchived || !e.archived);
        return (
        <div className="card card-fill">
          <div className="card-header">
            <div>
              <div className="card-title">{t.olderReportsTitle}</div>
              <div className="hint">{t.olderReportsHint}</div>
            </div>
            <button
              className="btn btn-sm soft-danger"
              onClick={() => setConfirmDeleteAll(visibleHistory.map((e) => e.id))}
              disabled={busy || visibleHistory.length === 0}
            >
              <IconTrash size={13} /> {t.deleteAll}
            </button>
          </div>
          {info && <div className="hint" style={{ marginBottom: 8 }}>{info}</div>}
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t.reportName}</th>
                  <th>{t.selectedPlan}</th>
                  <th>{t.orders}</th>
                  <th>{t.computedAtLabel}</th>
                  <th>{t.shortageReport}</th>
                  <th className="actions actions-sticky">{t.actionsHeader}</th>
                </tr>
              </thead>
              <tbody className="rows-enter">
                {visibleHistory.map((e) => {
                  const linkedPlan = plans.find((p) => p.id === e.planId);
                  const livePlanName = linkedPlan?.name ?? e.planName;
                  const planMissing = dataLoaded && !!e.planId && !linkedPlan;
                  const linkedOrder = e.orderId
                    ? orders.find((o) => o.id === e.orderId)
                    : null;
                  const orderStatusLabel = linkedOrder
                    ? linkedOrder.status === 'draft'
                      ? t.orderStatusDraft
                      : linkedOrder.status === 'in_progress'
                        ? t.orderStatusInProgress
                        : linkedOrder.status === 'completed'
                          ? t.orderStatusCompleted
                          : t.orderStatusCancelled
                    : null;
                  return (
                  <tr
                    key={e.id}
                    className={`row-clickable${e.archived ? ' row-archived' : ''}`}
                    onClick={() => openEntry(e, 'preview')}
                  >
                    <td className="col-name col-wrap">
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className="col-name-text">{e.reportName}</span>
                        {e.archived && (
                          <span className="tag">
                            {t.archivedTag}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="col-wrap">
                      <div className="cell-with-end-tag">
                        {planMissing && (
                          <HoverTooltip
                            className="hover-tooltip-compact"
                            trigger={
                              <span className="tag danger">{t.linkedPlanDeletedTag}</span>
                            }
                          >
                            {t.linkedPlanDeleted}
                          </HoverTooltip>
                        )}
                        <HoverTooltip
                          className="hover-tooltip-compact"
                          trigger={
                            <button
                              type="button"
                              className="link-button"
                              onClick={(ev) => {
                                ev.stopPropagation();
                                openPlanModal(e.planId);
                              }}
                              disabled={planMissing}
                            >
                              {livePlanName}
                            </button>
                          }
                        >
                          {planMissing ? t.linkedPlanDeleted : t.openPlan}
                        </HoverTooltip>
                      </div>
                    </td>
                    <td className="col-wrap" onClick={(ev) => ev.stopPropagation()}>
                      {linkedOrder ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                          <HoverTooltip
                            className="hover-tooltip-compact"
                            trigger={
                              <button
                                type="button"
                                className="link-button"
                                onClick={() => onNavigateToOrder?.(linkedOrder.id)}
                              >
                                {linkedOrder.name}
                              </button>
                            }
                          >
                            {t.orderDetails}
                          </HoverTooltip>
                          <span className={`badge order-status-${linkedOrder.status}`}>
                            {orderStatusLabel}
                          </span>
                        </div>
                      ) : dataLoaded && e.orderId ? (
                        <HoverTooltip
                          className="hover-tooltip-compact"
                          trigger={<span className="tag danger">{t.orderDeletedTag}</span>}
                        >
                          {t.orderDeleted}
                        </HoverTooltip>
                      ) : (
                        <span className="hint">—</span>
                      )}
                    </td>
                    <td className="hint">{new Date(e.computedAt).toLocaleString(appLocale())}</td>
                    <td>
                      <ShortageReportTooltip entry={e} batches={batches} />
                    </td>
                    <td
                      className="actions actions-sticky"
                      onClick={(ev) => ev.stopPropagation()}
                    >
                      <div className="btn-row">
                        <IconButton
                          className="btn-sm soft-danger"
                          icon={<IconTrash size={14} />}
                          label={t.delete}
                          onClick={() => setConfirmDelete(e)}
                        />
                        {e.orderId ? (
                          <IconButton
                            className="btn-sm soft-danger"
                            icon={<IconUnlink size={14} />}
                            label={t.unlinkOrder}
                            onClick={() => void setReportOrder(e.id, null)}
                          />
                        ) : (
                          <IconButton
                            className="btn-sm soft-edit"
                            icon={<IconLink size={14} />}
                            label={t.linkOrder}
                            onClick={() => {
                              if (orderTaskContextOrderId) {
                                void setReportOrder(e.id, orderTaskContextOrderId);
                              } else {
                                setPickerEntryId(e.id);
                              }
                            }}
                            disabled={orders.length === 0}
                          />
                        )}
                        <IconButton
                          className="btn-sm soft-edit"
                          icon={<IconEdit size={14} />}
                          label={t.edit}
                          onClick={() => openEntry(e, 'edit')}
                        />
                        <button
                          className={`btn btn-sm ${e.warehouseNotice ? 'soft-neutral' : 'primary-filled'}`}
                          onClick={() => setWarehouseMailEntryId(e.id)}
                          disabled={
                            (e.report.rawLines ?? []).length +
                              (e.report.componentLines ?? []).length ===
                            0
                          }
                        >
                          {/* Both labels share one cell, the inactive one hidden, so the button
                              keeps the width of the longer label whichever state it's in. */}
                          <span className="swap-label">
                            <span className={e.warehouseNotice ? undefined : 'is-hidden'}>
                              <IconCheck size={13} /> {t.warehouseMailSent}
                            </span>
                            <span className={e.warehouseNotice ? 'is-hidden' : undefined}>
                              <IconMail size={13} /> {t.warehouseMail}
                            </span>
                          </span>
                        </button>
                        <button
                          className="btn btn-sm soft-success"
                          onClick={() => onNavigateToEmails(e.id)}
                          disabled={e.report.groups.length === 0}
                        >
                          <IconMail size={13} /> {t.supplierMail}
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        );
      })()}

      {confirmDelete && (
        <ConfirmDialog
          message={`${t.deleteReportConfirm}: ${confirmDelete.reportName} (${new Date(
            confirmDelete.computedAt,
          ).toLocaleString(appLocale())})?`}
          onConfirm={onConfirmDelete}
          onCancel={() => setConfirmDelete(null)}
          danger
        />
      )}

      {confirmDeleteAll && (
        <ConfirmDialog
          message={t.deleteAllConfirm.replace('{n}', String(confirmDeleteAll.length))}
          onConfirm={onConfirmDeleteAll}
          onCancel={() => setConfirmDeleteAll(null)}
          danger
        />
      )}

      {editingPlan && (
        <PlanEditorModal
          editing={editingPlan}
          products={products}
          setEditing={setEditingPlan}
          onCancel={closePlanModal}
          onSave={savePlan}
          readOnly={planModalReadOnly}
          onEnterEdit={() => setPlanModalReadOnly(false)}
        />
      )}

      {settingsOpen && (
        <div className="modal-overlay" onClick={() => setSettingsOpen(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <ModalHeader
              icon={<IconSettings size={18} />}
              tone="edit"
              title={t.settings}
              onClose={() => setSettingsOpen(false)}
            />
            <div className="modal-body">
              {(() => {
                const archivedCount = history.filter((e) => e.archived).length;
                return (
                  <label className="settings-toggle-row">
                    <span>
                      {t.showArchived}
                      {archivedCount > 0 && (
                        <span className="hint" style={{ marginLeft: 6 }}>
                          ({archivedCount})
                        </span>
                      )}
                    </span>
                    <Toggle
                      checked={showArchived}
                      onChange={setShowArchived}
                      ariaLabel={t.showArchived}
                    />
                  </label>
                );
              })()}
            </div>
            <div className="modal-footer">
              <button
                className="btn primary-filled"
                onClick={() => setSettingsOpen(false)}
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {(() => {
        const nextEntry = history.find((e) => e.report.groups.length > 0);
        if (!nextEntry) return null;
        return (
          <button
            className="floating-next"
            onClick={() => onNavigateToEmails(nextEntry.id)}
          >
            <span className="floating-next-step">3</span>
            <span className="floating-next-text">
              <span className="floating-next-hint">{t.nextStep}</span>
              <span>{t.emailGenerator}</span>
            </span>
            <span className="floating-next-arrow">→</span>
          </button>
        );
      })()}

      {pickerEntryId && (
        <ReportOrderPicker
          orders={orders.filter((o) => o.status !== 'completed' && o.status !== 'cancelled')}
          onCancel={() => setPickerEntryId(null)}
          onPick={(orderId) => void setReportOrder(pickerEntryId, orderId)}
        />
      )}

      {renderWarehouseMail()}

      {pendingExpired && (
        <ExpiredStockModal
          batches={pendingExpired.batches}
          onCancel={() => setPendingExpired(null)}
          onConfirm={(ids) => {
            const planId = pendingExpired.planId;
            setPendingExpired(null);
            setExpiredIncludeIds(ids);
            void gateDependencyShortages(planId, ids);
          }}
        />
      )}

      {pendingDeps && (
        <DependencyShortageModal
          rows={pendingDeps.refs.map((r) => ({
            componentId: r.componentId,
            name: r.componentName,
            consumedBy: r.consumedBy,
            detail: t.depShortageDetailReport
              .replace('{required}', (r.required ?? 0).toLocaleString(appLocale()))
              .replace('{available}', r.available.toLocaleString(appLocale()))
              .replace('{shortage}', (r.shortage ?? 0).toLocaleString(appLocale())),
            candidates: buildSubstituteCandidates(components, r.componentId),
          }))}
          onCancel={() => setPendingDeps(null)}
          onConfirm={({ acceptedIds, substitutions }) => {
            const { planId, expiredIds } = pendingDeps;
            setPendingDeps(null);
            setAcceptedDepIds(acceptedIds);
            setDepSubstitutions(substitutions);
            void runCompute(planId, expiredIds, acceptedIds, substitutions);
          }}
        />
      )}

      {loaderMessage && <LoadingOverlay message={loaderMessage} />}
    </div>
  );
};

// Small modal for picking which order to link the focused report to.
const ReportOrderPicker: React.FC<{
  orders: Order[];
  onCancel: () => void;
  onPick: (orderId: string) => void;
}> = ({ orders, onCancel, onPick }) => {
  const t = useT();
  useEscapeKey(onCancel);
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
        <ModalHeader
          icon={<IconLink size={18} />}
          tone="edit"
          title={t.linkOrder}
          onClose={onCancel}
        />
        <div className="modal-body picker-list">
          {orders.length === 0 ? (
            <p className="empty-hint">{t.ordersEmpty}</p>
          ) : (
            orders.map((o) => (
              <button
                key={o.id}
                type="button"
                className="picker-item"
                onClick={() => onPick(o.id)}
              >
                <span className="picker-item-label">{o.name}</span>
                <span className="picker-item-sub">{o.startDate}</span>
              </button>
            ))
          )}
        </div>
        <div className="picker-footer">
          <button type="button" className="btn" onClick={onCancel}>
            <IconClose size={12} /> {t.cancel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShortageReportView;
