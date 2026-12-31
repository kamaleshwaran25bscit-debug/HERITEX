import React from 'react';
import { Bookmark, Copy, FilePlus2, NotebookPen, Trash2 } from 'lucide-react';
import { GlossaryTerm } from '../types';

interface SavedViewProps {
  terms: GlossaryTerm[];
  bookmarks: string[];
  notes: Record<string, string>;
  onOpenTerm: (term: GlossaryTerm) => void;
  onToggleBookmark: (id: string) => void;
  onOpenAddModal: () => void;
  onExportSaved: () => void;
  onDeleteCustomTerm: (id: string) => void;
}

export const SavedView: React.FC<SavedViewProps> = ({
  terms,
  bookmarks,
  notes,
  onOpenTerm,
  onToggleBookmark,
  onOpenAddModal,
  onExportSaved,
  onDeleteCustomTerm,
}) => {
  const savedTerms = terms.filter((t) => bookmarks.includes(t.id));
  const customTerms = terms.filter((t) => t.isCustom);

  return (
    <div>
      <div
        className="detail-block burgundy-accent"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div>
          <div className="detail-block-label">Personal Archive</div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-parchment)' }}>
            {savedTerms.length} saved {savedTerms.length === 1 ? 'term' : 'terms'} •{' '}
            {Object.values(notes).filter((n) => n.trim().length > 0).length} field notes
          </div>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={onExportSaved}
          disabled={savedTerms.length === 0}
        >
          <Copy size={14} /> Copy Brief
        </button>
      </div>

      <button
        type="button"
        className="btn-burgundy"
        style={{ marginBottom: 16 }}
        onClick={onOpenAddModal}
      >
        <FilePlus2 size={16} /> Add Custom Heritage Term
      </button>

      <div className="section-row" style={{ marginTop: 6 }}>
        <h3 className="section-title">Bookmarked Entries</h3>
      </div>

      {savedTerms.length === 0 ? (
        <div className="empty-state">
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-parchment)' }}>
            Your personal archive is empty. Bookmark any glossary entry to keep it handy for fieldwork or study.
          </p>
        </div>
      ) : (
        savedTerms.map((term) => {
          const noteText = notes[term.id]?.trim();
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
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    {term.region} • {term.era}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn burgundy"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(term.id);
                  }}
                  aria-label="Remove bookmark"
                >
                  <Bookmark size={15} fill="currentColor" />
                </button>
              </div>
              <p className="term-card-summary">{term.shortSummary}</p>
              {noteText && (
                <div
                  style={{
                    background: 'var(--bg-charcoal)',
                    borderLeft: '2px solid var(--accent-gold)',
                    padding: '8px 10px',
                    borderRadius: 8,
                    fontSize: '0.78rem',
                    color: 'var(--text-parchment)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 6,
                  }}
                >
                  <NotebookPen size={14} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{noteText}</span>
                </div>
              )}
            </div>
          );
        })
      )}

      {customTerms.length > 0 && (
        <>
          <div className="section-row">
            <h3 className="section-title">Custom Contributions</h3>
          </div>
          {customTerms.map((term) => (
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
                  <h4 className="term-card-title">{term.term}</h4>
                  <div className="badge-row" style={{ marginTop: 4 }}>
                    <span className="badge gold">Custom</span>
                    <span className="badge burgundy">{term.domain}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCustomTerm(term.id);
                  }}
                  aria-label="Delete custom term"
                >
                  <Trash2 size={15} color="var(--accent-danger)" />
                </button>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};
