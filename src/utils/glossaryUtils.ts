import { GlossaryTerm, HeritageDomain, HeritageRegion, SortOption } from '../types';

export interface FilterCriteria {
  query: string;
  domain: HeritageDomain | 'All';
  region: HeritageRegion | 'All';
  sort: SortOption;
}

export function filterAndSortTerms(
  terms: GlossaryTerm[],
  criteria: FilterCriteria,
): GlossaryTerm[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = terms.filter((item) => {
    if (criteria.domain !== 'All' && item.domain !== criteria.domain) {
      return false;
    }
    if (criteria.region !== 'All' && item.region !== criteria.region) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.term,
      item.nativeScript ?? '',
      item.phonetic,
      item.domain,
      item.region,
      item.era,
      item.shortSummary,
      item.definition,
      item.etymology,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (criteria.sort === 'era-asc') {
      if (a.eraSortYear !== b.eraSortYear) {
        return a.eraSortYear - b.eraSortYear;
      }
      return a.term.localeCompare(b.term);
    }
    if (criteria.sort === 'region') {
      const regionCompare = a.region.localeCompare(b.region);
      if (regionCompare !== 0) {
        return regionCompare;
      }
      return a.term.localeCompare(b.term);
    }
    return a.term.localeCompare(b.term);
  });

  return sorted;
}

export function getTermOfTheDay(terms: GlossaryTerm[], date = new Date()): GlossaryTerm {
  if (terms.length === 0) {
    throw new Error('Glossary terms list cannot be empty');
  }
  const daySeed =
    date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return terms[daySeed % terms.length];
}

export function groupTermsAlphabetically(
  terms: GlossaryTerm[],
): Array<{ letter: string; items: GlossaryTerm[] }> {
  const groups = new Map<string, GlossaryTerm[]>();
  for (const term of terms) {
    const first = term.term.trim().charAt(0).toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : '#';
    const existing = groups.get(letter);
    if (existing) {
      existing.push(term);
    } else {
      groups.set(letter, [term]);
    }
  }
  return Array.from(groups.entries()).map(([letter, items]) => ({ letter, items }));
}

export interface QuizQuestion {
  targetTerm: GlossaryTerm;
  prompt: string;
  options: GlossaryTerm[];
}

export function buildQuizQuestion(
  allTerms: GlossaryTerm[],
  preferredTermId?: string,
  seed = Date.now(),
): QuizQuestion {
  if (allTerms.length < 4) {
    throw new Error('At least 4 glossary terms are required to build a quiz question');
  }

  const targetIndex = preferredTermId
    ? Math.max(0, allTerms.findIndex((t) => t.id === preferredTermId))
    : Math.abs(seed) % allTerms.length;
  const targetTerm = allTerms[targetIndex];

  const distractors = allTerms
    .filter((t) => t.id !== targetTerm.id)
    .sort((a, b) => {
      const sameDomainA = a.domain === targetTerm.domain ? 0 : 1;
      const sameDomainB = b.domain === targetTerm.domain ? 0 : 1;
      if (sameDomainA !== sameDomainB) {
        return sameDomainA - sameDomainB;
      }
      return ((a.term.charCodeAt(0) + seed) % 17) - ((b.term.charCodeAt(0) + seed) % 17);
    })
    .slice(0, 3);

  const options = [targetTerm, ...distractors].sort((a, b) => {
    const hashA = (a.id.charCodeAt(0) * 31 + seed) % 97;
    const hashB = (b.id.charCodeAt(0) * 31 + seed) % 97;
    return hashA - hashB;
  });

  return {
    targetTerm,
    prompt: targetTerm.shortSummary,
    options,
  };
}

export function formatChicagoCitation(term: GlossaryTerm): string {
  return `"${term.term}" (${term.region}, ${term.era}). Heritex Cultural Heritage Glossary. Domain: ${term.domain}.`;
}
