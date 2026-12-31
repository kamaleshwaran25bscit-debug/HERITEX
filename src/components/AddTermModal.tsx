import React, { useState } from 'react';
import { X } from 'lucide-react';
import { HERITAGE_DOMAINS, HERITAGE_REGIONS } from '../data/glossary';
import { GlossaryTerm, HeritageDomain, HeritageRegion, HeritageStatus } from '../types';

interface AddTermModalProps {
  onClose: () => void;
  onAddTerm: (term: GlossaryTerm) => void;
}

export const AddTermModal: React.FC<AddTermModalProps> = ({
  onClose,
  onAddTerm,
}) => {
  const [term, setTerm] = useState('');
  const [nativeScript, setNativeScript] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [domain, setDomain] = useState<HeritageDomain>('Architecture');
  const [region, setRegion] = useState<HeritageRegion>('Middle East & North Africa');
  const [era, setEra] = useState('');
  const [status, setStatus] = useState<HeritageStatus>('Living Tradition');
  const [shortSummary, setShortSummary] = useState('');
  const [definition, setDefinition] = useState('');
  const [etymology, setEtymology] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim() || !definition.trim()) {
      setError('Please enter both a term name and definition.');
      return;
    }

    const slug = `${term
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;

    const newTerm: GlossaryTerm = {
      id: slug,
      term: term.trim(),
      nativeScript: nativeScript.trim() || undefined,
      phonetic: phonetic.trim() || term.trim(),
      domain,
      region,
      era: era.trim() || 'Contemporary / Undated',
      eraSortYear: 2000,
      status,
      shortSummary:
        shortSummary.trim() ||
        definition.trim().slice(0, 115) + (definition.trim().length > 115 ? '...' : ''),
      definition: definition.trim(),
      etymology: etymology.trim() || 'Recorded as a community-contributed glossary entry.',
      culturalSignificance:
        'Added to your local Heritex archive for field research and comparative heritage study.',
      craftContext: 'User-curated contextual documentation.',
      relatedIds: [],
      isCustom: true,
    };

    onAddTerm(newTerm);
  };

  return (
    <div
      className="sheet-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Add custom heritage term"
      onClick={onClose}
    >
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-header">
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
            New Heritage Entry
          </strong>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={17} />
          </button>
        </div>

        <form className="sheet-body" onSubmit={handleSubmit}>
          {error && (
            <div
              style={{
                background: 'rgba(226, 109, 120, 0.16)',
                border: '1px solid var(--accent-danger)',
                borderRadius: 10,
                padding: '9px 12px',
                fontSize: '0.82rem',
                marginBottom: 12,
                color: '#fbd9dd',
              }}
            >
              {error}
            </div>
          )}

          <div className="form-field">
            <label className="form-label" htmlFor="term-name">
              Term Name *
            </label>
            <input
              id="term-name"
              className="form-input"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="e.g., Zellige"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-field">
              <label className="form-label" htmlFor="native-script">
                Native Script
              </label>
              <input
                id="native-script"
                className="form-input"
                value={nativeScript}
                onChange={(e) => setNativeScript(e.target.value)}
                placeholder="e.g., الزليج"
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="phonetic">
                Phonetic Guide
              </label>
              <input
                id="phonetic"
                className="form-input"
                value={phonetic}
                onChange={(e) => setPhonetic(e.target.value)}
                placeholder="e.g., zel-LEEJ"
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-field">
              <label className="form-label" htmlFor="domain">
                Domain
              </label>
              <select
                id="domain"
                className="form-input"
                value={domain}
                onChange={(e) => setDomain(e.target.value as HeritageDomain)}
              >
                {HERITAGE_DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="region">
                Region
              </label>
              <select
                id="region"
                className="form-input"
                value={region}
                onChange={(e) => setRegion(e.target.value as HeritageRegion)}
              >
                {HERITAGE_REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-field">
              <label className="form-label" htmlFor="era">
                Historical Era
              </label>
              <input
                id="era"
                className="form-input"
                value={era}
                onChange={(e) => setEra(e.target.value)}
                placeholder="e.g., 14th Century CE"
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="status">
                Classification
              </label>
              <select
                id="status"
                className="form-input"
                value={status}
                onChange={(e) => setStatus(e.target.value as HeritageStatus)}
              >
                <option value="Living Tradition">Living Tradition</option>
                <option value="Intangible Heritage">Intangible Heritage</option>
                <option value="World Heritage">World Heritage</option>
                <option value="Archival & Museum">Archival & Museum</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="summary">
              One-Line Summary
            </label>
            <input
              id="summary"
              className="form-input"
              value={shortSummary}
              onChange={(e) => setShortSummary(e.target.value)}
              placeholder="Concise summary shown on glossary cards"
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="definition">
              Definition *
            </label>
            <textarea
              id="definition"
              className="field-note-area"
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              placeholder="Describe the term, technique, or cultural practice..."
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="etymology">
              Etymology
            </label>
            <input
              id="etymology"
              className="form-input"
              value={etymology}
              onChange={(e) => setEtymology(e.target.value)}
              placeholder="Linguistic roots or origin"
            />
          </div>

          <button type="submit" className="btn-burgundy">
            Save to Heritex Glossary
          </button>
        </form>
      </div>
    </div>
  );
};
