import React from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { HERITAGE_DOMAINS, HERITAGE_REGIONS } from '../data/glossary';
import {
  CuratedCollection,
  GlossaryTerm,
  HeritageDomain,
  HeritageRegion,
  SortOption,
} from '../types';
import { filterAndSortTerms, groupTermsAlphabetically } from '../utils/glossaryUtils';

interface GlossaryViewProps {
  terms: GlossaryTerm[];
  bookmarks: string[];
  query: string;
  selectedDomain: HeritageDomain | 'All';
  selectedRegion: HeritageRegion | 'All';
  sortOption: SortOption;
  activeCollection: CuratedCollection | null;
  onQueryChange: (value: string) => void;
  onDomainChange: (domain: HeritageDomain | 'All') => void;
  onRegionChange: (region: HeritageRegion | 'All') => void;
  onSortChange: (sort: SortOption) => void;
  onClearCollection: () => void;
  onOpenTerm: (term: GlossaryTerm) => void;
  onToggleBookmark: (id: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  terms,
  bookmarks,
  query,
  selectedDomain,
  selectedRegion,
  sortOption,
  activeCollection,
  onQueryChange,
  onDomainChange,
  onRegionChange,
  onSortChange,
  onClearCollection,
  onOpenTerm,
  onToggleBookmark,
}) => {
  const baseTerms = activeCollection
    ? terms.filter((t) => activeCollection.termIds.includes(t.id))
    : terms;

  const filteredTerms = filterAndSortTerms(baseTerms, {
    query,
    domain: selectedDomain,
    region: selectedRegion,
    sort: sortOption,
  });

  const hasFilters =
    query.trim().length > 0 ||
    selectedDomain !== 'All' ||
    selectedRegion !== 'All' ||
    activeCollection !== null;

  const resetAll = () => {
    onQueryChange('');
    onDomainChange('All');
    onRegionChange('All');
    onClearCollection();
  };

  const grouped =
    sortOption === 'alpha' ? groupTermsAlphabetically(filteredTerms) : null;

  const renderCard = (term: GlossaryTerm) => {
    const saved = bookmarks.includes(term.id);
    return (
      <div
        key={term.id}
        className="term-card"
        role="button"
        tabIndex={0}
        onClick={() => onOpenTerm(term)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenTerm(term);
          }
        }}
      >
        <div className="term-card-top">
          <div>
            <h4 className="term-card-title">
              {term.term}
              {term.nativeScript && (
                <span className="term-card-native">{term.nativeScript}</span>
              )}
            </h4>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 2 }}>
              /{term.phonetic}/ • {term.era}
            </div>
          </div>
          <button
            type="button"
            className={`icon-btn ${saved ? 'burgundy' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(term.id);
            }}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark term'}
          >
            <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <p className="term-card-summary">{term.shortSummary}</p>
        <div className="badge-row">
          <span className="badge burgundy">{term.domain}</span>
          <span className="badge">{term.region}</span>
          {term.isCustom && <span className="badge gold">Custom Entry</span>}
        </div>
      </div>
    );
  };

  return (
    <div>
      {activeCollection && (
        <div
          className="detail-block burgundy-accent"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            marginBottom: 12,
          }}
        >
          <div>
            <div className="detail-block-label">Active Folio</div>
            <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {activeCollection.title}
            </div>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={onClearCollection}
          >
            <X size={14} /> Exit Folio
          </button>
        </div>
      )}

      {/* Search Bar */}
      <div className="search-box">
        <Search size={17} color="var(--accent-rose)" />
        <input
          type="search"
          className="search-input"
          placeholder="Search terms, scripts, origins, eras..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="Search glossary terms"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            style={{ color: 'var(--text-muted)', display: 'grid', placeItems: 'center' }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Domain Filter Chips */}
      <div className="chip-rail" role="tablist" aria-label="Filter by domain">
        <button
          type="button"
          className={`filter-chip ${selectedDomain === 'All' ? 'active' : ''}`}
          onClick={() => onDomainChange('All')}
        >
          All Domains
        </button>
        {HERITAGE_DOMAINS.map((domain) => (
          <button
            key={domain}
            type="button"
            className={`filter-chip ${selectedDomain === domain ? 'active' : ''}`}
            onClick={() => onDomainChange(domain)}
          >
            {domain}
          </button>
        ))}
      </div>

      {/* Region & Sort Toolbar */}
      <div className="toolbar-row">
        <span className="result-count">
          {filteredTerms.length} {filteredTerms.length === 1 ? 'entry' : 'entries'}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <select
            className="select-pill"
            value={selectedRegion}
            onChange={(e) =>
              onRegionChange(e.target.value as HeritageRegion | 'All')
            }
            aria-label="Filter by region"
          >
            <option value="All">All Regions</option>
            {HERITAGE_REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>

          <select
            className="select-pill"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort glossary terms"
          >
            <option value="alpha">A – Z</option>
            <option value="era-asc">Earliest Era</option>
            <option value="region">By Region</option>
          </select>
        </div>
      </div>

      {/* Glossary List */}
      {filteredTerms.length === 0 ? (
        <div className="empty-state">
          <p style={{ margin: '0 0 12px', color: 'var(--text-parchment)', fontSize: '0.9rem' }}>
            No heritage entries match your current filters.
          </p>
          {hasFilters && (
            <button type="button" className="btn-secondary" onClick={resetAll}>
              Reset Filters
            </button>
          )}
        </div>
      ) : grouped ? (
        grouped.map((group) => (
          <div key={group.letter}>
            <div className="letter-heading">{group.letter}</div>
            {group.items.map(renderCard)}
          </div>
        ))
      ) : (
        filteredTerms.map(renderCard)
      )}
    </div>
  );
};
