import { describe, expect, it } from 'vitest';
import { asNumber, asString, cleanCell, excelDateIso } from '../src/main/services/xlsxCells';

describe('asNumber', () => {
  it('passes finite numbers through and rejects NaN / Infinity', () => {
    expect(asNumber(42)).toBe(42);
    expect(asNumber(0)).toBe(0);
    expect(asNumber(-3.5)).toBe(-3.5);
    expect(asNumber(NaN)).toBeUndefined();
    expect(asNumber(Infinity)).toBeUndefined();
  });

  it.each([
    ['1 234,56', 1234.56],
    ['1.234,56', 1234.56],
    ['1234,56', 1234.56],
    ['-5,5', -5.5],
    ['1 234', 1234], // NBSP thousands separator
    ['1 234,5', 1234.5], // narrow NBSP thousands separator
    ['1 234', 1234], // figure space
    ['1.234.567', 1234567], // dot-grouped integer, 2+ groups
    ['1,234.56', 1234.56], // English grouping
    ['1.5', 1.5],
    ['.5', 0.5],
    ['1.2.3', 1.2],
    ['100 ml', 100],
    ['1,5 kg', 1.5],
    ['5%', 5],
  ])('parses text %j as %d', (text, expected) => {
    expect(asNumber(text)).toBe(expected);
  });

  it.each([[''], ['  '], ['abc'], ['-'], [null], [undefined], [true], [new Date(0)]])(
    'treats %j as blank / not a number',
    (v) => {
      expect(asNumber(v)).toBeUndefined();
    },
  );

  it('reads formula results (plain and shared) and rejects error cells', () => {
    expect(asNumber({ formula: '(2*10000*(1+10/100))/1000', result: 22 })).toBe(22);
    expect(asNumber({ sharedFormula: 'D6', result: 2.364 })).toBe(2.364);
    expect(asNumber({ formula: 'A1', result: '1,5' })).toBe(1.5);
    expect(asNumber({ formula: 'A1', result: { error: '#N/A' } })).toBeUndefined();
    expect(asNumber({ error: '#DIV/0!' })).toBeUndefined();
  });

  it('parses rich-text cells with Polish separators', () => {
    expect(asNumber({ richText: [{ text: '1 234' }, { text: ',5' }] })).toBe(1234.5);
  });
});

describe('asString', () => {
  it('trims, strips trailing < / > and returns undefined for blank cells', () => {
    expect(asString('  Gliceryna  ')).toBe('Gliceryna');
    expect(asString('Allantoina>>')).toBe('Allantoina');
    expect(asString('   ')).toBeUndefined();
    expect(asString(null)).toBeUndefined();
    expect(asString(undefined)).toBeUndefined();
    expect(asString(true)).toBeUndefined();
  });

  it('stringifies finite numbers only', () => {
    expect(asString(12.5)).toBe('12.5');
    expect(asString(NaN)).toBeUndefined();
  });

  it('formats dates as YYYY-MM-DD from the UTC wall-clock day', () => {
    expect(asString(new Date('2026-09-18T00:00:00.000Z'))).toBe('2026-09-18');
  });

  it('joins rich text, prefers a hyperlink label over its URL and reads formula results', () => {
    expect(asString({ richText: [{ text: 'Tuba ' }, { text: '50 ml' }] })).toBe('Tuba 50 ml');
    expect(asString({ text: 'Sklep', hyperlink: 'https://example.com' })).toBe('Sklep');
    expect(asString({ text: '', hyperlink: 'https://example.com' })).toBe('https://example.com');
    expect(asString({ formula: 'A1', result: 'Woda' })).toBe('Woda');
    expect(asString({ formula: 'A1', result: { error: '#N/A' } })).toBeUndefined();
    expect(asString({ error: '#REF!' })).toBeUndefined();
  });
});

describe('excelDateIso', () => {
  it('returns the UTC calendar day, or undefined for an invalid date', () => {
    expect(excelDateIso(new Date(Date.UTC(2025, 2, 5)))).toBe('2025-03-05');
    expect(excelDateIso(new Date('not a date'))).toBeUndefined();
  });
});

describe('cleanCell', () => {
  it.each([['-'], ['–'], ['—'], ['Nieznany'], ['Nieznane'], [' Brak '], ['b/d'], ['n/d']])(
    'treats placeholder %j as empty',
    (v) => {
      expect(cleanCell(v)).toBeUndefined();
    },
  );

  it('keeps real values', () => {
    expect(cleanCell(' Faktura ')).toBe('Faktura');
    expect(cleanCell(790854454)).toBe('790854454');
  });
});
