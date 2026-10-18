// Carton / tape maths. The audit case: a carton holds 24 products, 10 are in
// stock, overage 5% → max 228 products (the overage is applied to the
// fractional carton count, exactly as in the shortage report), and tape is
// counted from the cartons actually used, before their overage.
import { describe, expect, it } from 'vitest';
import type Database from '../src/main/database';
import type { PackagingComponent, Product } from '../src/shared/types';
import { ceilPieces, schemeDemand } from '../src/main/services/packingConsumption';
import { maxProducible } from '../src/main/services/reverseCalculator';

const TS = '2026-01-01T00:00:00.000Z';

function component(p: Partial<PackagingComponent> & { id: string }): PackagingComponent {
  return { name: p.id, type: 'outer_carton', supplierIds: [], createdAt: TS, updatedAt: TS, ...p };
}

function product(p: Partial<Product> & { id: string }): Product {
  return {
    name: p.id,
    capacityMl: 75,
    densityGPerMl: 1,
    ingredients: [],
    packaging: [],
    archived: false,
    createdAt: TS,
    updatedAt: TS,
    ...p,
  };
}

// Carton: 24 products, consumes 10 m of tape. Tape roll: 10 m.
const carton = component({
  id: 'carton',
  type: 'outer_carton',
  capacity: 24,
  capacityUnit: 'units',
  packagingKind: 'product',
  stockQty: 10,
  dependencies: [{ componentId: 'tape', consumption: 10 }],
});
const tape = component({
  id: 'tape',
  type: 'tape',
  capacity: 10,
  capacityUnit: 'm',
  packagingKind: 'product',
  stockQty: 100,
});
const components = new Map([carton, tape].map((c) => [c.id, c]));
const krem = product({
  id: 'krem',
  packingScheme: { tiers: [{ componentId: 'carton', consumption: 1 }] },
});
const overage5 = () => 1.05;
const demand = (units: number, runs = [{ product: krem, units, bulkKg: 0 }]) =>
  schemeDemand(runs, components, overage5);

describe('ceilPieces', () => {
  it('does not round float noise up to a phantom piece', () => {
    let sum = 0;
    for (let i = 0; i < 24; i++) sum += 1 / 24;
    expect(ceilPieces(sum)).toBe(1);
    expect(ceilPieces(1.000001)).toBe(2);
  });
});

describe('schemeDemand', () => {
  it('applies the overage to the fractional carton count before rounding', () => {
    // 228 / 24 = 9.5 cartons × 1.05 = 9.975 → 10; 229 / 24 × 1.05 = 10.02 → 11.
    expect(demand(228).needs.get('carton')!.pieces).toBe(10);
    expect(demand(229).needs.get('carton')!.pieces).toBe(11);
  });

  it('counts tape from the cartons actually used, before their overage', () => {
    // 24 products = 1 carton bare, ceil(1 × 1.05) = 2 cartons with overage.
    // Tape: 1 carton × 10 m = 10 m → ceil(10 / 10 × 1.05) = 2 rolls
    // (from 2 cartons it would be ceil(2.1) = 3).
    const { needs, warnings } = demand(24);
    expect(needs.get('carton')).toEqual({ pieces: 2, direct: true, cascade: false });
    expect(needs.get('tape')).toEqual({ pieces: 2, direct: false, cascade: true });
    expect(warnings).toEqual([]);
  });

  it('never shares a carton between products but pools tape plan-wide', () => {
    const other = product({ id: 'balsam', packingScheme: krem.packingScheme });
    const { needs } = demand(0, [
      { product: krem, units: 12, bulkKg: 0 },
      { product: other, units: 12, bulkKg: 0 },
    ]);
    // Each product: ceil(0.5 × 1.05) = 1 carton → 2 cartons.
    expect(needs.get('carton')!.pieces).toBe(2);
    // Tape: 2 bare cartons × 10 m = 20 m → ceil(2 × 1.05) = 3 rolls.
    expect(needs.get('tape')!.pieces).toBe(3);
  });

  it('skips a carton with no capacity and says so', () => {
    const noCap = new Map([
      ['carton', { ...carton, capacity: undefined }],
      ['tape', tape],
    ]);
    const { needs, warnings } = schemeDemand(
      [{ product: krem, units: 100, bulkKg: 0 }],
      noCap,
      overage5,
    );
    expect(needs.size).toBe(0);
    expect(warnings).toHaveLength(1);
    expect(warnings[0]).toContain('nie ma ustawionej pojemności');
    expect(warnings[0]).toContain('„tape"');
  });
});

describe('maxProducible (scheme bottlenecks)', () => {
  function fakeDb(): Database {
    const db = {
      getProduct: async (id: string) => (id === krem.id ? krem : undefined),
      listRawMaterials: async () => [],
      listComponents: async () => [carton, tape],
      getSettings: () => ({ defaultOveragePctRaw: 5, defaultOveragePctComponent: 5 }),
    };
    return db as unknown as Database;
  }

  it('carton capacity 24, stock 10, overage 5% → 228 products', async () => {
    const res = await maxProducible('krem', fakeDb());
    expect(res.units).toBe(228);
    expect(res.warnings).toEqual([]);
    const cartonLimit = res.bottlenecks.find((b) => b.itemId === 'carton')!;
    expect(cartonLimit.maxUnits).toBe(228);
    expect(cartonLimit.needPerUnit).toBeCloseTo((1 / 24) * 1.05, 12);
  });

  it('limits tape by the bare carton count', async () => {
    // 100 rolls: ceil(C × 1.05) ≤ 100 → C ≤ 95 bare cartons → 95 × 24 = 2280.
    const res = await maxProducible('krem', fakeDb());
    const tapeLimit = res.bottlenecks.find((b) => b.itemId === 'tape')!;
    expect(tapeLimit.maxUnits).toBe(2280);
    expect(tapeLimit.viaDependency).toBe(true);
    expect(demand(2280).needs.get('tape')!.pieces).toBe(100);
    expect(demand(2281).needs.get('tape')!.pieces).toBe(101);
  });
});
