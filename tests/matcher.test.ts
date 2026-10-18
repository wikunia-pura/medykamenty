import { describe, expect, it } from 'vitest';
import { matchOne } from '../src/main/services/matcher';
import {
  bracketlessKey,
  findLikelyDuplicate,
  normalize,
  suggestMatches,
} from '../src/main/services/smartMatcher';
import { sameVariantNames } from '../src/main/services/variantMatch';
import { inferComponentType } from '../src/main/services/xlsxComponentsImporter';

describe('matchOne (stock auto-matcher)', () => {
  it('does NOT fuzzy-match "Metyloparaben" to "Etyloparaben" (different first letter)', () => {
    const res = matchOne({ name: 'Metyloparaben' }, [{ id: 'etyl', name: 'Etyloparaben' }]);
    expect(res.id).toBeUndefined();
    expect(sameVariantNames('Metyloparaben', 'Etyloparaben')).toBe(false);
  });

  it('matches a one-typo spelling of the same material', () => {
    const res = matchOne({ name: 'Alantoina' }, [
      { id: 'allantoina', name: 'Allantoina' },
      { id: 'gliceryna', name: 'Gliceryna' },
    ]);
    expect(res).toEqual({ id: 'allantoina', confidence: 0.9, ambiguous: false });
  });

  it('folds Polish diacritics (incl. ł) in the fuzzy step and keeps other words apart', () => {
    const res = matchOne({ name: 'Dozownik bialy' }, [
      { id: 'bialy', name: 'Dozownik biały' },
      { id: 'brylantowy', name: 'Dozownik brylantowy' },
    ]);
    expect(res).toEqual({ id: 'bialy', confidence: 1, ambiguous: false });
  });

  it('matches exactly through invisible characters, NBSP and case', () => {
    expect(matchOne({ name: 'Gliceryna​' }, [{ id: 'g', name: 'gliceryna' }])).toEqual({
      id: 'g',
      confidence: 1,
      ambiguous: false,
    });
    expect(matchOne({ name: 'Kwas mlekowy' }, [{ id: 'k', name: 'Kwas mlekowy' }]).id).toBe('k');
  });

  it('never links a different number (Butelka 100 ml vs 200 ml)', () => {
    expect(
      matchOne({ name: 'Butelka 100 ml' }, [{ id: '200', name: 'Butelka 200 ml' }]).id,
    ).toBeUndefined();
  });

  it('skips a different-variant candidate and takes the same-variant one', () => {
    const res = matchOne({ name: 'Tuba 50ml' }, [
      { id: '60', name: 'Tuba 60ml' },
      { id: '50', name: 'Tuba 50 ml.' },
    ]);
    expect(res).toEqual({ id: '50', confidence: 1, ambiguous: false });
  });

  it('prefers an MP Firma symbol match and flags duplicate exact names as ambiguous', () => {
    expect(
      matchOne({ name: 'cokolwiek', mpFirmaSymbol: 'S1' }, [
        { id: 'a', name: 'A', mpFirmaSymbol: 'S1' },
        { id: 'b', name: 'cokolwiek' },
      ]).id,
    ).toBe('a');
    const dup = matchOne({ name: 'Gliceryna' }, [
      { id: 'a', name: 'Gliceryna' },
      { id: 'b', name: 'gliceryna ' },
    ]);
    expect(dup.id).toBeUndefined();
    expect(dup.ambiguous).toBe(true);
  });

  it('returns no match for an empty catalog', () => {
    expect(matchOne({ name: 'X' }, [])).toEqual({ confidence: 0, ambiguous: false });
  });
});

describe('suggestMatches / findLikelyDuplicate (smartMatcher)', () => {
  it('caps "Metyloparaben" vs "Etyloparaben" below the suggestion threshold', () => {
    const candidates = [{ id: 'etyl', name: 'Etyloparaben' }];
    expect(suggestMatches({ name: 'Metyloparaben' }, candidates)).toEqual([]);
    expect(
      suggestMatches({ name: 'Metyloparaben' }, candidates, { threshold: 0 })[0].confidence,
    ).toBe(0.4);
  });

  it('caps "CBD 1%" vs "CBD 10%" at 0.4', () => {
    const res = suggestMatches({ name: 'CBD 1%' }, [{ id: '10', name: 'CBD 10%' }], {
      threshold: 0,
    });
    expect(res[0].confidence).toBe(0.4);
  });

  it('suggests clearly-same names: a one-sided bracket note, a truncated name', () => {
    expect(
      suggestMatches({ name: 'Gliceryna' }, [
        { id: 'g', name: 'Gliceryna (99%)' },
        { id: 'e', name: 'Etyloparaben' },
      ]),
    ).toEqual([{ id: 'g', name: 'Gliceryna (99%)', confidence: 1 }]);
    const spirual = suggestMatches({ name: 'Spirual' }, [{ id: 's', name: 'Spirualit' }]);
    expect(spirual.map((s) => s.id)).toEqual(['s']);
    expect(spirual[0].confidence).toBeGreaterThan(0.85);
  });

  it('flags a likely duplicate even when both names carry different bracket notes', () => {
    const dup = findLikelyDuplicate('Bioxan Plus L-70 (daw. Tocobiol)', [
      { id: 'b', name: 'Bioxan Plus L-70 (Tocobiol)' },
    ]);
    expect(dup).toEqual({ id: 'b', name: 'Bioxan Plus L-70 (Tocobiol)', confidence: 1 });
  });
});

describe('normalize (identity key) / bracketlessKey', () => {
  it('drops diacritics, invisible chars, punctuation and splits digit/letter runs', () => {
    expect(normalize('Gęsty​')).toBe('gesty');
    expect(normalize('Butelka 100ml')).toBe('butelka 100 ml');
    expect(normalize('Butelka 100ml')).toBe(normalize('butelka 100 ml.'));
    expect(normalize('')).toBe('');
  });

  it('keeps bracket contents in the identity key, drops them in the bracketless key', () => {
    expect(normalize('Allantoina (BASF)')).toBe('allantoina basf');
    expect(bracketlessKey('Allantoina (BASF)')).toBe('allantoina');
  });

  it.todo(
    'normalize should fold "ł" like variantTokens does — today "Dozownik biały" and "Dozownik bialy" get different keys',
  );
  it('equates names that differ only in brackets and case, not in a space before "%"', () => {
    expect(normalize('Kwas mlekowy 80%')).toBe(normalize('kwas mlekowy (80%)'));
    expect(normalize('Kwas mlekowy 80%')).not.toBe(normalize('kwas mlekowy (80 %)'));
  });
});

describe('inferComponentType', () => {
  it.each([
    ['Karton zbiorczy Cutis 400 ml', 'outer_carton'],
    ['Kartonik produktowy Cutis R', 'box'],
    ['Taśma DP 60 mb', 'tape'],
    ['Zamknięcie nakrętka/kaniula', 'cap'],
    ['Atomizer biały do wcierki Cutis', 'pump'],
    ['Słoik Cutis R 100 ml', 'jar'],
    ['Konfekcja', 'confection'],
    ['Mleczan sodu 60%', 'other'],
  ])('%s → %s', (name, type) => {
    expect(inferComponentType(name)).toBe(type);
  });

  it('falls back to a secondary type in the secondary section', () => {
    expect(inferComponentType('Mleczan sodu 60%', 'secondary')).toBe('confection');
  });
});
