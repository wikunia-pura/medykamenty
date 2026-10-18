// Helpers shared by the raw-material and component catalog imports
// (xlsxRawMaterialsImporter, xlsxComponentsImporter). Each importer used to
// carry its own identical copy of every one of these.

import type ExcelJS from 'exceljs';

/** Case- and whitespace-insensitive key for matching names within one import. */
export function normalizeKey(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** First row among the top 20 whose headers `detect` recognises. */
export function findHeaderRow<C>(
  ws: ExcelJS.Worksheet,
  detect: (row: ExcelJS.Row) => C | null,
): { row: ExcelJS.Row; columns: C } | null {
  const limit = Math.min(20, ws.rowCount);
  for (let i = 1; i <= limit; i++) {
    const row = ws.getRow(i);
    const cols = detect(row);
    if (cols) return { row, columns: cols };
  }
  return null;
}

/** Append incoming notes to existing ones unless they already say it. */
export function mergeNotes(
  existing: string | undefined,
  incoming: string | undefined,
): string | undefined {
  const a = existing?.trim();
  const b = incoming?.trim();
  if (!a) return b || undefined;
  if (!b) return a;
  if (a.toLowerCase() === b.toLowerCase()) return a;
  if (a.toLowerCase().includes(b.toLowerCase())) return a;
  return `${a}\n${b}`;
}

/** The existing value unless it is empty, then the incoming one. */
export function fillIfEmpty<T>(existing: T | undefined, incoming: T | undefined): T | undefined {
  if (existing === undefined || existing === null) return incoming;
  if (typeof existing === 'string' && existing.trim() === '') return incoming ?? existing;
  return existing;
}

/**
 * Whether applying `patch` would change `existing`, ignoring the order of
 * supplierIds (re-imports reshuffle it). Suppresses no-op updates so the
 * summary doesn't claim "X zaktualizowanych" when nothing changed.
 */
export function patchHasChanges<T extends { supplierIds?: string[] }>(
  existing: T,
  patch: Partial<T>,
): boolean {
  for (const [key, value] of Object.entries(patch) as [keyof T, unknown][]) {
    if (key === 'supplierIds') {
      const a = (existing.supplierIds ?? []).slice().sort();
      const b = ((value as string[] | undefined) ?? []).slice().sort();
      if (a.length !== b.length) return true;
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return true;
      continue;
    }
    if (existing[key] !== value) return true;
  }
  return false;
}
