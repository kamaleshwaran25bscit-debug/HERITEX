import React from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Link2,
  Volume2,
  X,
} from 'lucide-react';
import { GlossaryTerm } from '../types';
import { formatChicagoCitation } from '../utils/glossaryUtils';

interface TermDetailSheetProps {
  term: GlossaryTerm;
  allTerms: GlossaryTerm[];
  isBookmarked: boolean;
  note: string;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onUpdateNote: (id: string, value: string) => void;
  onSelectRelated: (term: GlossaryTerm) => void;
  onNotify: (message: string) => void;
}

export const TermDetailSheet: React.FC<TermDetailSheetProps> = ({
  term,
  allTerms,
  isBookmarked,
  note,
  onClose,
  onToggleBookmark,
  onUpdateNote,
  onSelectRelated,
  onNotify,
}) => {
  const [copied, setCopied] = React.useState(false);

  const relatedTerms = term.relatedIds
    .map((id) => allTerms.find((t) => t.id === id))
    .filter((t): t is GlossaryTerm => Boolean(t));

  const speakTerm = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onNotify(`Pronunciation: /${term.phonetic}/`);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(term.term);
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  const copyCitation = async () => {
    const citation = formatChicagoCitation(term);
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      onNotify('Citation copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Citation ready in console');
    }
  };

  return (
    <div
      className="sheet-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${term.term} glossary entry`}
      onClick={onClose}
    >
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <span className="badge burgundy">{term.domain}</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={copyCitation}
              aria-label="Copy citation"
            >
              {copied ? <Check size={16} color="var(--accent-sage)" /> : <Copy size={16} />}
            </button>
            <button
              type="button"
              className={`icon-btn ${isBookmarked ? 'burgundy' : ''}`}
              onClick={() => onToggleBookmark(term.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Save entry'}
            >
              <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close detail sheet"
            >
              <X size={17} />
            </button>
          </div>
        </div>

        <div className="sheet-body">
          <h2 className="detail-title">{term.term}</h2>
          {term.nativeScript && (
            <div style={{ fontSize: '1.05rem', color: 'var(--accent-rose)', marginBottom: 10 }}>
              {term.nativeScript}
            </div>
          )}

          <div className="detail-phonetic-row">
            <span className="phonetic-pill">/{term.phonetic}/</span>
            <button type="button" className="audio-btn" onClick={speakTerm}>
              <Volume2 size={14} /> Listen
            </button>
          </div>

          <div className="badge-row" style={{ marginBottom: 16 }}>
            <span className="badge">{term.region}</span>
            <span className="badge">{term.era}</span>
            <span className="badge gold">{term.status}</span>
          </div>

          <div className="detail-block burgundy-accent">
            <div className="detail-block-label">Curatorial Definition</div>
            <p>{term.definition}</p>
          </div>

          <div className="detail-block">
            <div className="detail-block-label">Etymology & Linguistic Root</div>
            <p>{term.etymology}</p>
          </div>

          <div className="detail-block">
            <div className="detail-block-label">Cultural Significance</div>
            <p>{term.culturalSignificance}</p>
          </div>

          <div className="detail-block">
            <div className="detail-block-label">Material & Craft Context</div>
            <p>{term.craftContext}</p>
          </div>

          {relatedTerms.length > 0 && (
            <div className="detail-block">
              <div className="detail-block-label">Cross-Referenced Terms</div>
              <div className="related-chips">
                {relatedTerms.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    className="related-chip"
                    onClick={() => onSelectRelated(rel)}
                  >
                    <Link2 size={13} color="var(--accent-rose)" />
                    {rel.term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="detail-block">
            <div className="detail-block-label">Personal Field Notes</div>
            <textarea
              className="field-note-area"
              placeholder="Add archival observations, museum gallery numbers, or study notes..."
              value={note}
              onChange={(e) => onUpdateNote(term.id, e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
