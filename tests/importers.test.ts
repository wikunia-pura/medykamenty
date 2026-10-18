// Importers over the real sample files in test_data/. Every value asserted
// below was read from the file with exceljs. The Supabase-backed Database is
// replaced by an in-memory fake that implements only the methods each importer
// calls; nothing touches the network.
import ExcelJS from 'exceljs';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type Database from '../src/main/database';
import type { PackagingComponent, RawMaterial } from '../src/shared/types';

vi.mock('../src/main/utils/logger', () => ({
  default: { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} },
}));
// recipesXlsxService imports the Database class as a value; never load the real one.
vi.mock('../src/main/database', () => ({ default: class {} }));

import { parseStockXlsx } from '../src/main/services/xlsxStockImporter';
import { analyzeMagazynStock } from '../src/main/services/magazynStockImporter';
import { analyzeRawStock } from '../src/main/services/magazynRawStockImporter';
import { parseRecipesXlsxWithWarnings } from '../src/main/services/recipesXlsxService';
import { importRawMaterialsXlsx } from '../src/main/services/xlsxRawMaterialsImporter';
import { importComponentsXlsx, parseQuantity } from '../src/main/services/xlsxComponentsImporter';

const td = (file: string) => path.join(__dirname, '..', 'test_data', file);
// test_data/ holds real business files and is gitignored, so CI has none:
// tests that read them run locally only; the generated-workbook ones run everywhere.
const fileIt = fs.existsSync(td('Magazyn.xlsx')) ? it : it.skip;

interface Created {
  suppliers: Record<string, unknown>[];
  raw: Record<string, unknown>[];
  components: Record<string, unknown>[];
}

function fakeDb(
  seed: { raw?: Partial<RawMaterial>[]; components?: Partial<PackagingComponent>[] } = {},
) {
  let seq = 0;
  const created: Created = { suppliers: [], raw: [], components: [] };
  const make = (prefix: string, list: Record<string, unknown>[]) => async (payload: object) => {
    const item = { ...payload, id: `${prefix}${++seq}` };
    list.push(item);
    return item;
  };
  const db = {
    listSuppliers: async () => [],
    listRawMaterials: async () => seed.raw ?? [],
    listComponents: async () => seed.components ?? [],
    listRawMaterialAliases: async () => [],
    listComponentAliases: async () => [],
    createSupplier: make('sup', created.suppliers),
    createRawMaterial: make('raw', created.raw),
    createComponent: make('comp', created.components),
  };
  return { db: db as unknown as Database, created };
}

describe('parseStockXlsx (MP Firma stock export)', () => {
  fileIt('parses "Magazyn surowce do produkcji.xlsx"', async () => {
    const snap = await parseStockXlsx(td('Magazyn surowce do produkcji.xlsx'), 'raw');
    expect(snap.rows).toHaveLength(72);
    expect(snap.sourceFile).toBe('Magazyn surowce do produkcji.xlsx');
    expect(snap.rows[0]).toEqual({
      rowKey: '2:Rocamina',
      mpFirmaId: '283',
      name: 'Rocamina',
      qty: 315.3,
      warehouse: 'Surowce produkcja',
      netPrice: 11.5,
      vatPrice: 2.65,
      grossPrice: 14.15,
      currency: 'PLN',
      oNet: 12.6,
      oVat: 2.9,
      oGross: 15.5,
    });
    for (const row of snap.rows) {
      expect(row.name.trim()).not.toBe('');
      expect(Number.isFinite(row.qty)).toBe(true);
    }
  });

  fileIt('parses "Magazyn komponenty do produkcji.xlsx"', async () => {
    const snap = await parseStockXlsx(td('Magazyn komponenty do produkcji.xlsx'), 'component');
    expect(snap.rows).toHaveLength(121);
    const kartonik = snap.rows[1];
    expect(kartonik.name).toBe('Kartonik produktowy Cutis Ł maść nowy');
    expect(kartonik.qty).toBe(12700);
    expect(kartonik.manufacturerSymbol).toBe('MYLAB-K-015-A');
    for (const row of snap.rows) {
      expect(row.name.trim()).not.toBe('');
      expect(Number.isFinite(row.qty)).toBe(true);
    }
  });

  fileIt('rejects the warehouse workbook (no Symbol / Ilość header)', async () => {
    await expect(parseStockXlsx(td('Magazyn.xlsx'), 'raw')).rejects.toThrow(
      /Could not detect header row/,
    );
  });
});

describe('analyzeMagazynStock (warehouse workbook, component tabs)', () => {
  const catalog: Partial<PackagingComponent>[] = [
    { id: 'atomizer', name: 'Atomizer biały do wcierki Cutis', type: 'pump', stockQty: 1000 },
    { id: 'beczka120', name: 'Beczka 120 l (wys. 85 cm x szer. 50 cm)', type: 'barrel' },
  ];

  fileIt('reads column C of "Stan komponentów" and matches only primary components', async () => {
    const res = await analyzeMagazynStock(td('Magazyn.xlsx'), fakeDb({ components: catalog }).db);
    expect(res.sourceFile).toBe('Magazyn.xlsx – Stan komponentów');
    expect(res.matches).toEqual([
      {
        itemId: 'atomizer',
        name: 'Atomizer biały do wcierki Cutis',
        excelName: 'Atomizer biały do wcierki Cutis',
        currentQty: 1000,
        importedQty: 1049,
        note: undefined,
        differs: true,
      },
    ]);
    // The barrel is a secondary component, so the primary run never links it.
    expect(res.unmatched).toContainEqual({
      name: 'Beczka 120 l (wys. 85 cm x szer. 50 cm)',
      qty: 2,
      note: undefined,
    });
    expect(res.matches.length + res.unmatched.length).toBe(93);
    expect(res.ambiguousNames).toEqual([]);
    for (const u of res.unmatched) {
      expect(u.name).not.toBe('');
      expect(Number.isFinite(u.qty)).toBe(true);
    }
  });

  fileIt('reads the "Opakowania zbiorcze" tab of Magazyn-5.xlsx in the secondary run', async () => {
    const res = await analyzeMagazynStock(
      td('Magazyn-5.xlsx'),
      fakeDb({ components: catalog }).db,
      'secondary',
    );
    expect(res.sourceFile).toBe('Magazyn-5.xlsx – Opakowania zbiorcze');
    expect(res.matches.map((m) => [m.itemId, m.importedQty, m.differs])).toEqual([
      ['beczka120', 2, true],
    ]);
    expect(res.unmatched).toHaveLength(15);
  });

  fileIt('keeps the notes column and skips formula cells in column B', async () => {
    const res = await analyzeMagazynStock(td('Magazyn-5.xlsx'), fakeDb().db, 'primary');
    expect(res.unmatched).toHaveLength(77);
    expect(res.unmatched).toContainEqual({
      name: 'Butelka szklana 10 ml',
      qty: 561,
      note: '15szt wyslane do retter',
    });
    // Column B holds a formula (617+6300); column C (1013) is what is imported.
    expect(res.unmatched).toContainEqual({
      name: 'Ulotka przyproduktowa Cutis T',
      qty: 1013,
      note: undefined,
    });
  });

  fileIt(
    'refuses a secondary run on a workbook without the "Opakowania zbiorcze" tab',
    async () => {
      await expect(
        analyzeMagazynStock(td('Magazyn.xlsx'), fakeDb().db, 'secondary'),
      ).rejects.toThrow(/Opakowania zbiorcze/);
    },
  );
});

describe('analyzeRawStock (warehouse workbook, "Stan surowców")', () => {
  fileIt(
    'groups batches per material, checks Σ batches against column D, flags manual stock',
    async () => {
      const raw: Partial<RawMaterial>[] = [
        { id: 'apg', name: 'APG 1200LG', unit: 'kg', stockQty: 82.8, stockSource: 'import' },
        { id: 'apiscalp', name: 'Apiscalp', unit: 'kg', stockQty: 10, stockSource: 'manual' },
      ];
      const res = await analyzeRawStock(td('Magazyn.xlsx'), fakeDb({ raw }).db);
      expect(res.sourceFile).toBe('Magazyn.xlsx – Stan surowców');

      const apg = res.matches.find((m) => m.itemId === 'apg')!;
      expect(apg.batches).toEqual([
        { qty: 23.6, expiryDate: '2025-10-08', note: 'niebawem do utylizacji' },
        { qty: 59.2, expiryDate: '2027-09-12' },
      ]);
      expect(apg.batchSum).toBeCloseTo(82.8, 9);
      expect(apg.reportedTotal).toBe(82.7);
      expect(apg.sumMismatch).toBe(true); // |82.8 − 82.7| > 0.05 in the real file
      expect(apg.manualConflict).toBe(false);

      const apiscalp = res.matches.find((m) => m.itemId === 'apiscalp')!;
      expect(apiscalp.batches.map((b) => [b.qty, b.expiryDate])).toEqual([
        [6.5, '2028-03-13'],
        [10, '2029-01-12'],
      ]);
      expect(apiscalp.sumMismatch).toBe(false);
      expect(apiscalp.manualConflict).toBe(true); // manual 10 vs file 16.5

      const names = res.unmatched.map((u) => u.name);
      expect(names).toContain('Alpha Bisabolol');
      expect(names).toContain('Wodorotlenek sodu 50%');
      expect(names).not.toContain('APG 1200LG');
      for (const u of res.unmatched) {
        expect(u.name).not.toBe('');
        expect(u.unit).toBe('kg');
        for (const b of u.batches) expect(Number.isFinite(b.qty)).toBe(true);
      }
    },
  );

  fileIt(
    'reports an impossible DD.MM.YYYY date from the real file instead of dropping it',
    async () => {
      const res = await analyzeRawStock(td('Magazyn-5.xlsx'), fakeDb().db);
      const warnings = res.warnings ?? [];
      expect(warnings).toContainEqual(
        expect.stringContaining(
          'Wiersz 50, kolumna F (data ważności) dla „Solagum AX": „31.02.2028" nie jest datą',
        ),
      );
      expect(warnings).toContainEqual(
        expect.stringContaining('Wiersz 56, kolumna F (data ważności) dla „TegoSolve 61 MB": „?"'),
      );
      const solagum = res.unmatched.find((u) => u.name === 'Solagum AX')!;
      expect(solagum.batches).toEqual([{ qty: 13.2 }]);
    },
  );

  fileIt('refuses a file without a "Stan surowców" sheet', async () => {
    await expect(
      analyzeRawStock(td('Magazyn surowce do produkcji.xlsx'), fakeDb().db),
    ).rejects.toThrow(/Stan surowców/);
  });

  fileIt(
    'stops at the blank row before the "Masy na saszetki" sub-table and reports it',
    async () => {
      const res = await analyzeRawStock(td('Magazyn.xlsx'), fakeDb().db);
      const names = res.unmatched.map((u) => u.name);
      for (const bulk of ['Masy na saszetki', 'SERUM LIPIDOWE R', 'KREM R', 'SZAMPON T']) {
        expect(names).not.toContain(bulk);
      }
      expect(res.warnings ?? []).toContainEqual(
        expect.stringContaining('Wiersze 65–70 (pod pustym wierszem 64, od „Masy na saszetki")'),
      );
      expect(res.warnings ?? []).not.toContainEqual(expect.stringContaining('Wiersz 65,'));
    },
  );

  describe('date cells (generated workbook)', () => {
    let dir: string;
    let file: string;

    beforeAll(async () => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cutis-raw-stock-'));
      file = path.join(dir, 'dates.xlsx');
      const wb = new ExcelJS.Workbook();
      const ws = wb.addWorksheet('Stan surowców');
      ws.addRow([
        'Nazwa',
        'Stan system 10.04.2026',
        'Stan magazyn 06.2026',
        'Stan system 06.2026',
        'Data produkcji',
        'Data ważności',
        'Badania mikrobiologiczne',
        'Data ważności po reteście (fiz.-chem.)',
        'Uwagi',
      ]);
      ws.addRow([
        'Testowy surowiec',
        1,
        2.5,
        4,
        '05.03.2025', // DD.MM.YYYY text — day first, never US order
        new Date(Date.UTC(2027, 0, 31)),
        45000, // date serial without a date format
        '2026-05-31',
        'partia 1',
      ]);
      ws.addRow(['Testowy surowiec', 1, '1,5', 4, null, '31.02.2025', '?', '5.3.25', null]);
      await wb.xlsx.writeFile(file);
    });

    afterAll(() => {
      fs.rmSync(dir, { recursive: true, force: true });
    });

    it('parses Polish text dates, serials and ISO text; reports junk', async () => {
      const res = await analyzeRawStock(file, fakeDb().db);
      expect(res.unmatched).toHaveLength(1);
      const [mat] = res.unmatched;
      expect(mat.batches).toEqual([
        {
          qty: 2.5,
          productionDate: '2025-03-05',
          expiryDate: '2027-01-31',
          microTestDate: '2023-03-15',
          retestExpiryDate: '2026-05-31',
          note: 'partia 1',
        },
        { qty: 1.5, retestExpiryDate: '2025-03-05' },
      ]);
      expect(mat.batchSum).toBe(4);
      expect(mat.reportedTotal).toBe(4);
      expect(res.warnings).toHaveLength(2);
      expect(res.warnings?.[0]).toContain('Wiersz 3, kolumna F');
      expect(res.warnings?.[0]).toContain('„31.02.2025" nie jest datą');
      expect(res.warnings?.[1]).toContain('Wiersz 3, kolumna G');
    });
  });
});

describe('parseRecipesXlsxWithWarnings ("Plik z recepturami.xlsx")', () => {
  fileIt('splits the sheet into 18 product blocks with no warnings', async () => {
    const parsed = await parseRecipesXlsxWithWarnings(td('Plik z recepturami.xlsx'));
    expect(parsed.blocks).toHaveLength(18);
    expect(parsed.warnings).toEqual([]);
    for (const block of parsed.blocks) {
      expect(block.name).not.toBe('');
      expect(block.warnings).toEqual([]);
      expect(block.ingredients.length).toBeGreaterThan(0);
      expect(Number.isFinite(block.capacityMl)).toBe(true);
      for (const ing of block.ingredients) {
        expect(ing.name).not.toBe('');
        expect(ing.name.toLowerCase().startsWith('woda')).toBe(false);
        expect(Number.isFinite(ing.percentage)).toBe(true);
        expect(ing.percentage).toBeGreaterThan(0);
      }
      for (const pkg of block.packaging) expect(pkg.name).not.toBe('');
    }
  });

  fileIt('reads the first block field by field', async () => {
    const [first] = (await parseRecipesXlsxWithWarnings(td('Plik z recepturami.xlsx'))).blocks;
    expect(first.name).toBe(
      'CUTIS R–REGENERACJA krem kojący do skóry nadwrażliwej – twarz i powieki 75 ml',
    );
    expect(first.capacityMl).toBe(75);
    expect(first.moqUnits).toBe(2000);
    expect(first.sachetMassKg).toBe(22); // formula result
    expect(first.przelicznikG).toBe(78.8);
    expect(first.conversionLaborCost).toBeUndefined(); // "Konfekcja" row has no value
    expect(first.ingredients).toHaveLength(17);
    expect(first.ingredients[0]).toEqual({
      name: 'Allantoina',
      percentage: 0.2,
      pricePerKg: 25,
      channel: 'RETTER',
    });
    // "Kwas Mlekowy " in the file — trailing space trimmed.
    expect(first.ingredients[16]).toEqual({
      name: 'Kwas Mlekowy',
      percentage: 0.016,
      pricePerKg: 11,
      channel: 'RETTER',
    });
    expect(first.packaging.map((p) => `${p.section}:${p.name}`)).toEqual([
      'primary:Tuba Cutis R krem',
      'primary:Kartonik produktowy Cutis R krem',
      'primary:Ulotka przyproduktowa Cutis R',
      'secondary:Karton zbiorczy Cutis R 50/75 ml 185x140x150',
      'secondary:Taśma DP 60 mb',
      'secondary:Beczka 30 l (wys. 50 cm x szer. 34 cm)',
      'secondary:Worek do beczki 30 l (360x620x0,15mm)',
    ]);
  });

  fileIt('finds no product in a non-recipe file and reports the skipped rows', async () => {
    const parsed = await parseRecipesXlsxWithWarnings(td('Plik z surowcami.xlsx'));
    expect(parsed.blocks).toEqual([]);
    expect(parsed.warnings).toEqual([
      'Pominięto 48 wiersz(y) poza blokiem produktu (wiersze 1–48) — brak wiersza z nazwą produktu przed nimi.',
    ]);
  });
});

describe('importRawMaterialsXlsx ("Plik z surowcami.xlsx", empty catalog)', () => {
  fileIt(
    'creates every material and supplier, with Polish-format package sizes handled',
    async () => {
      const { db, created } = fakeDb();
      const summary = await importRawMaterialsXlsx(td('Plik z surowcami.xlsx'), 'merge', db);
      expect(summary).toMatchObject({
        rawCreated: 47,
        rawUpdated: 0,
        rawSkipped: 0,
        rawDeleted: 0,
        suppliersCreated: 28,
        suppliersUpdated: 0,
      });
      expect(summary.warnings).toEqual([
        'Wiersz 38 ("Sól spożywcza"): dostawca nieznany ("Nieznany") — surowiec zaimportowano bez dostawcy.',
      ]);

      const byName = new Map(created.raw.map((r) => [r.name, r]));
      expect(byName.get('Alpha Bisabolol')).toMatchObject({
        unit: 'kg',
        moq: 5,
        lastPurchasePriceNet: 655.54,
        currency: 'PLN',
        factorySupplied: false,
      });
      // "0,5-25" is a range: no MOQ, kept as a note instead.
      const benzoesan = byName.get('Benzoesan Sodu')!;
      expect(benzoesan.moq).toBeUndefined();
      expect(benzoesan.notes).toBe('Wielkość opakowania: 0,5-25 kg');
      expect(byName.get('Sól spożywcza')!.supplierIds).toEqual([]);

      const suppliers = new Map(created.suppliers.map((s) => [s.name, s]));
      expect(suppliers.get('Impag')).toMatchObject({ type: 'raw', phone: '729122822' }); // "Impag " trimmed
      expect(suppliers.get('Biomus')!.contactPerson).toBeUndefined(); // "Brak" is a placeholder

      for (const r of created.raw) {
        expect(String(r.name).trim()).not.toBe('');
        for (const key of ['moq', 'lastPurchasePriceNet'] as const) {
          if (r[key] !== undefined) expect(Number.isFinite(r[key])).toBe(true);
        }
      }
    },
  );

  fileIt('rejects a file without "Nazwa surowca" + "Dostawca" headers', async () => {
    await expect(
      importRawMaterialsXlsx(td('Plik z komponentami[2].xlsx'), 'merge', fakeDb().db),
    ).rejects.toThrow(/Nie rozpoznano nagłówków/);
  });
});

describe('importComponentsXlsx ("Plik z komponentami[2].xlsx", empty catalog)', () => {
  fileIt('creates every component with type, MOQ and lead time parsed from free text', async () => {
    const { db, created } = fakeDb();
    const summary = await importComponentsXlsx(td('Plik z komponentami[2].xlsx'), 'merge', db);
    expect(summary).toMatchObject({
      componentsCreated: 67,
      componentsUpdated: 0,
      componentsDeleted: 0,
      suppliersCreated: 11,
      warnings: [],
    });

    const byName = new Map(created.components.map((c) => [c.name, c]));
    // "6-8 tygodni" → upper bound × 7 days.
    expect(byName.get('Atomizer biały do wcierki Cutis')).toMatchObject({
      type: 'pump',
      moq: 5000,
      leadTimeDays: 56,
    });
    // Supplier "Nieznany" and "-" everywhere: imported without supplier or numbers.
    expect(byName.get('Beczka 30 l (wys. 50 cm x szer. 34 cm)')).toEqual({
      id: expect.any(String),
      name: 'Beczka 30 l (wys. 50 cm x szer. 34 cm)',
      type: 'barrel',
      supplierIds: [],
      preferredSupplierId: undefined,
      moq: undefined,
      leadTimeDays: undefined,
      notes: undefined,
    });
    // Unparseable lead time ("kika dni" — typo in the file) goes to the notes.
    expect(byName.get('Butelka szklana 10 ml')).toMatchObject({
      moq: 5184,
      leadTimeDays: undefined,
      notes: 'Czas oczekiwania: kika dni',
    });

    const masterchem = created.suppliers.find((s) => String(s.name).startsWith('Masterchem'));
    expect(masterchem).toMatchObject({ type: 'component', paymentTerms: 'Faktura, 7 dni' });

    for (const c of created.components) {
      expect(String(c.name).trim()).not.toBe('');
      expect(c.type).not.toBe('other');
      if (c.moq !== undefined) expect(Number.isFinite(c.moq)).toBe(true);
    }
  });

  fileIt('refuses stock files that only share the name column with a catalog', async () => {
    for (const file of ['Magazyn.xlsx', 'Magazyn komponenty do produkcji.xlsx']) {
      const { db, created } = fakeDb();
      await expect(importComponentsXlsx(td(file), 'overwrite', db)).rejects.toThrow(/Dostawca/);
      expect(created.components).toHaveLength(0);
    }
  });

  it('reads MOQ cells in Polish number formats', () => {
    expect(parseQuantity('1.000,00')).toBe(1000);
    expect(parseQuantity('1 000')).toBe(1000);
    expect(parseQuantity('od 5000 szt.')).toBe(5000);
    expect(parseQuantity('1000-2000')).toBeUndefined();
    expect(parseQuantity('-')).toBeUndefined();
  });
});
