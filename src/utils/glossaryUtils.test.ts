import { describe, expect, it } from 'vitest';
import { GLOSSARY_TERMS } from '../data/glossary';
import {
  buildQuizQuestion,
  filterAndSortTerms,
  formatChicagoCitation,
  getTermOfTheDay,
  groupTermsAlphabetically,
} from './glossaryUtils';

describe('Heritex glossary utilities', () => {
  it('filters terms by search query across term name and definition', () => {
    const results = filterAndSortTerms(GLOSSARY_TERMS, {
      query: 'honeycomb',
      domain: 'All',
      region: 'All',
      sort: 'alpha',
    });
    expect(results.map((r) => r.id)).toContain('muqarnas');
  });

  it('filters by domain and region accurately', () => {
    const results = filterAndSortTerms(GLOSSARY_TERMS, {
      query: '',
      domain: 'Textiles & Craft',
      region: 'East Asia',
      sort: 'alpha',
    });
    expect(results.length).toBeGreaterThanOrEqual(1);
    expect(results.every((r) => r.domain === 'Textiles & Craft' && r.region === 'East Asia')).toBe(
      true,
    );
  });

  it('sorts chronologically when era-asc is selected', () => {
    const results = filterAndSortTerms(GLOSSARY_TERMS, {
      query: '',
      domain: 'All',
      region: 'All',
      sort: 'era-asc',
    });
    expect(results[0].id).toBe('cuneiform');
    for (let i = 1; i < results.length; i += 1) {
      expect(results[i].eraSortYear).toBeGreaterThanOrEqual(results[i - 1].eraSortYear);
    }
  });

  it('groups alphabetically in A-Z order', () => {
    const sorted = filterAndSortTerms(GLOSSARY_TERMS, {
      query: '',
      domain: 'All',
      region: 'All',
      sort: 'alpha',
    });
    const groups = groupTermsAlphabetically(sorted);
    expect(groups[0].letter).toBe('A');
    expect(groups.some((g) => g.letter === 'M')).toBe(true);
  });

  it('returns deterministic term of the day for a given date', () => {
    const d = new Date('2026-12-31T12:00:00Z');
    const first = getTermOfTheDay(GLOSSARY_TERMS, d);
    const second = getTermOfTheDay(GLOSSARY_TERMS, d);
    expect(first.id).toBe(second.id);
  });

  it('builds a 4-option quiz question containing the target term', () => {
    const q = buildQuizQuestion(GLOSSARY_TERMS, 'kintsugi', 42);
    expect(q.options).toHaveLength(4);
    expect(q.options.some((opt) => opt.id === 'kintsugi')).toBe(true);
    const uniqueIds = new Set(q.options.map((opt) => opt.id));
    expect(uniqueIds.size).toBe(4);
  });

  it('formats citation cleanly', () => {
    const term = GLOSSARY_TERMS[0];
    const citation = formatChicagoCitation(term);
    expect(citation).toContain(term.term);
    expect(citation).toContain('Heritex Cultural Heritage Glossary');
  });
});
