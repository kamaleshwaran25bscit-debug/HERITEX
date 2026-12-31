import React from 'react';
import {
  BookOpen,
  Bookmark,
  ChevronRight,
  Compass,
  Feather,
  Landmark,
  Layers,
  Music,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { CURATED_COLLECTIONS, HERITAGE_DOMAINS } from '../data/glossary';
import { CuratedCollection, GlossaryTerm, HeritageDomain, StudyStats } from '../types';

interface ExploreViewProps {
  terms: GlossaryTerm[];
  termOfTheDay: GlossaryTerm;
  bookmarks: string[];
  recentIds: string[];
  studyStats: StudyStats;
  onOpenTerm: (term: GlossaryTerm) => void;
  onToggleBookmark: (id: string) => void;
  onSelectDomain: (domain: HeritageDomain) => void;
  onSelectCollection: (collection: CuratedCollection) => void;
  onGoToGlossary: () => void;
}

const DOMAIN_ICONS: Record<HeritageDomain, React.ReactNode> = {
  Architecture: <Landmark size={17} />,
  'Textiles & Craft': <Layers size={17} />,
  'Performing Arts': <Music size={17} />,
  'Scripts & Epigraphy': <Feather size={17} />,
  'Rituals & Gastronomy': <Utensils size={17} />,
  Conservation: <ShieldCheck size={17} />,
};

export const ExploreView: React.FC<ExploreViewProps> = ({
  terms,
  termOfTheDay,
  bookmarks,
  recentIds,
  studyStats,
  onOpenTerm,
  onToggleBookmark,
  onSelectDomain,
  onSelectCollection,
  onGoToGlossary,
}) => {
  const isTodBookmarked = bookmarks.includes(termOfTheDay.id);
  const recentTerms = recentIds
    .map((id) => terms.find((t) => t.id === id))
    .filter((t): t is GlossaryTerm => Boolean(t))
    .slice(0, 4);

  return (
    <div>
      {/* Term of the Day Hero */}
      <section className="hero-card" aria-label="Term of the Day">
        <span className="hero-eyebrow">
          <Sparkles size={12} /> Term of the Day
        </span>

        <div className="hero-term-row">
          <div>
            <h2 className="hero-term">{termOfTheDay.term}</h2>
            {termOfTheDay.nativeScript && (
              <div className="hero-script">{termOfTheDay.nativeScript}</div>
            )}
          </div>
          <button
            type="button"
            className="icon-btn burgundy"
            onClick={() => onToggleBookmark(termOfTheDay.id)}
            aria-label={isTodBookmarked ? 'Remove bookmark' : 'Save term'}
          >
            <Bookmark size={17} fill={isTodBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="hero-meta">
          <span>/{termOfTheDay.phonetic}/</span>
          <span>•</span>
          <span>{termOfTheDay.region}</span>
          <span>•</span>
          <span>{termOfTheDay.era}</span>
        </div>

        <p className="hero-summary">{termOfTheDay.shortSummary}</p>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-ivory"
            onClick={() => onOpenTerm(termOfTheDay)}
          >
            <BookOpen size={15} />
            Read Entry
          </button>
          <button
            type="button"
            className="btn-glass"
            onClick={onGoToGlossary}
          >
            <Compass size={15} />
            Browse All
          </button>
        </div>
      </section>

      {/* Quick Archive Metrics */}
      <div className="stats-strip">
        <div className="stat-tile">
          <div className="stat-value">{terms.length}</div>
          <div className="stat-label">Entries</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{bookmarks.length}</div>
          <div className="stat-label">Saved</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{studyStats.reviewedIds.length}</div>
          <div className="stat-label">Reviewed</div>
        </div>
      </div>

      {/* Heritage Domains */}
      <div className="section-row">
        <h3 className="section-title">Heritage Domains</h3>
        <button type="button" className="section-link" onClick={onGoToGlossary}>
          All terms <ChevronRight size={14} />
        </button>
      </div>

      <div className="domain-grid">
        {HERITAGE_DOMAINS.map((domain) => {
          const count = terms.filter((t) => t.domain === domain).length;
          return (
            <button
              key={domain}
              type="button"
              className="domain-tile"
              onClick={() => onSelectDomain(domain)}
            >
              <div className="domain-icon-wrap">{DOMAIN_ICONS[domain]}</div>
              <div>
                <div className="domain-name">{domain}</div>
                <div className="domain-count">{count} entries</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Curated Collections */}
      <div className="section-row">
        <h3 className="section-title">Curated Folios</h3>
      </div>

      <div className="collection-rail">
        {CURATED_COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            className="collection-card"
            onClick={() => onSelectCollection(col)}
          >
            <div>
              <span className="collection-tag">{col.tag}</span>
              <h4 className="collection-title" style={{ marginTop: 10 }}>
                {col.title}
              </h4>
              <p className="collection-sub">{col.subtitle}</p>
            </div>
            <span className="section-link">
              Open folio <ChevronRight size={14} />
            </span>
          </button>
        ))}
      </div>

      {/* Recently Explored */}
      {recentTerms.length > 0 && (
        <>
          <div className="section-row">
            <h3 className="section-title">Recently Viewed</h3>
          </div>
          {recentTerms.map((term) => {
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
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};
