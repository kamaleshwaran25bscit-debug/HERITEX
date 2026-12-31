import React, { useEffect, useMemo, useState } from 'react';
import {
  BookA,
  Bookmark,
  Compass,
  GraduationCap,
  Maximize2,
  Minimize2,
  Plus,
  Search,
} from 'lucide-react';
import { AddTermModal } from './components/AddTermModal';
import { ExploreView } from './components/ExploreView';
import { GlossaryView } from './components/GlossaryView';
import { SavedView } from './components/SavedView';
import { StudyView } from './components/StudyView';
import { TermDetailSheet } from './components/TermDetailSheet';
import { GLOSSARY_TERMS } from './data/glossary';
import {
  AppTab,
  CuratedCollection,
  GlossaryTerm,
  HeritageDomain,
  HeritageRegion,
  SortOption,
  StudyStats,
} from './types';
import { getTermOfTheDay } from './utils/glossaryUtils';
import {
  loadBookmarks,
  loadCustomTerms,
  loadNotes,
  loadRecentIds,
  loadStudyStats,
  saveBookmarks,
  saveCustomTerms,
  saveNotes,
  saveRecentIds,
  saveStudyStats,
} from './utils/storage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [fullView, setFullView] = useState(false);

  const [customTerms, setCustomTerms] = useState<GlossaryTerm[]>(loadCustomTerms);
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks);
  const [notes, setNotes] = useState<Record<string, string>>(loadNotes);
  const [recentIds, setRecentIds] = useState<string[]>(loadRecentIds);
  const [studyStats, setStudyStats] = useState<StudyStats>(loadStudyStats);

  const [query, setQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<HeritageDomain | 'All'>('All');
  const [selectedRegion, setSelectedRegion] = useState<HeritageRegion | 'All'>('All');
  const [sortOption, setSortOption] = useState<SortOption>('alpha');
  const [activeCollection, setActiveCollection] = useState<CuratedCollection | null>(null);

  const [openTerm, setOpenTerm] = useState<GlossaryTerm | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const allTerms = useMemo(
    () => [...GLOSSARY_TERMS, ...customTerms],
    [customTerms],
  );

  const termOfTheDay = useMemo(
    () => getTermOfTheDay(GLOSSARY_TERMS),
    [],
  );

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  useEffect(() => {
    saveRecentIds(recentIds);
  }, [recentIds]);

  useEffect(() => {
    saveCustomTerms(customTerms);
  }, [customTerms]);

  useEffect(() => {
    saveStudyStats(studyStats);
  }, [studyStats]);

  const notify = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleOpenTerm = (term: GlossaryTerm) => {
    setOpenTerm(term);
    setRecentIds((prev) => [term.id, ...prev.filter((id) => id !== term.id)].slice(0, 8));
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      notify(exists ? 'Removed from Saved' : 'Saved to Archive');
      return next;
    });
  };

  const handleUpdateNote = (id: string, value: string) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectDomain = (domain: HeritageDomain) => {
    setActiveCollection(null);
    setSelectedDomain(domain);
    setSelectedRegion('All');
    setActiveTab('glossary');
  };

  const handleSelectCollection = (collection: CuratedCollection) => {
    setActiveCollection(collection);
    setSelectedDomain('All');
    setSelectedRegion('All');
    setQuery('');
    setActiveTab('glossary');
  };

  const handleMarkReviewed = (termId: string) => {
    setStudyStats((prev) => {
      if (prev.reviewedIds.includes(termId)) {
        return prev;
      }
      notify('Marked as mastered');
      return {
        ...prev,
        reviewedIds: [...prev.reviewedIds, termId],
      };
    });
  };

  const handleRecordQuizResult = (isCorrect: boolean) => {
    setStudyStats((prev) => ({
      ...prev,
      quizAttempts: prev.quizAttempts + 1,
      quizCorrect: prev.quizCorrect + (isCorrect ? 1 : 0),
    }));
  };

  const handleAddTerm = (newTerm: GlossaryTerm) => {
    setCustomTerms((prev) => [newTerm, ...prev]);
    setBookmarks((prev) => [newTerm.id, ...prev]);
    setShowAddModal(false);
    setOpenTerm(newTerm);
    notify(`Added "${newTerm.term}" to glossary`);
  };

  const handleDeleteCustomTerm = (id: string) => {
    setCustomTerms((prev) => prev.filter((t) => t.id !== id));
    setBookmarks((prev) => prev.filter((b) => b !== id));
    notify('Custom entry deleted');
  };

  const handleExportSaved = async () => {
    const saved = allTerms.filter((t) => bookmarks.includes(t.id));
    const text = saved
      .map((t) => {
        const note = notes[t.id]?.trim();
        return `${t.term} (${t.region}, ${t.era})\n${t.shortSummary}${
          note ? `\nField Note: ${note}` : ''
        }`;
      })
      .join('\n\n---\n\n');

    try {
      await navigator.clipboard.writeText(text);
      notify('Study brief copied to clipboard');
    } catch {
      notify('Unable to access clipboard');
    }
  };

  return (
    <div className={`studio-backdrop ${fullView ? 'full-view' : ''}`}>
      <div className="device-shell">
        {/* Subtle Mobile Status Bar */}
        <div className="status-bar" aria-hidden="true">
          <span>9:41</span>
          <div className="notch-pill" />
          <span>5G • 100%</span>
        </div>

        {/* Sticky App Top Bar */}
        <header className="app-header">
          <div className="brand-lockup">
            <div className="brand-crest">H</div>
            <div>
              <h1 className="brand-title">HERITEX</h1>
              <p className="brand-subtitle">Cultural Heritage Glossary</p>
            </div>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setActiveTab('glossary')}
              aria-label="Quick search glossary"
              title="Search Glossary"
            >
              <Search size={16} />
            </button>
            <button
              type="button"
              className="icon-btn burgundy"
              onClick={() => setShowAddModal(true)}
              aria-label="Add custom heritage term"
              title="Add Custom Term"
            >
              <Plus size={17} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setFullView((prev) => !prev)}
              aria-label={fullView ? 'Switch to mobile frame' : 'Expand viewport'}
              title={fullView ? 'Mobile Frame' : 'Expand View'}
            >
              {fullView ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </header>

        {/* Scrollable Screen Content */}
        <main className="app-scroll">
          {activeTab === 'explore' && (
            <ExploreView
              terms={allTerms}
              termOfTheDay={termOfTheDay}
              bookmarks={bookmarks}
              recentIds={recentIds}
              studyStats={studyStats}
              onOpenTerm={handleOpenTerm}
              onToggleBookmark={handleToggleBookmark}
              onSelectDomain={handleSelectDomain}
              onSelectCollection={handleSelectCollection}
              onGoToGlossary={() => setActiveTab('glossary')}
            />
          )}

          {activeTab === 'glossary' && (
            <GlossaryView
              terms={allTerms}
              bookmarks={bookmarks}
              query={query}
              selectedDomain={selectedDomain}
              selectedRegion={selectedRegion}
              sortOption={sortOption}
              activeCollection={activeCollection}
              onQueryChange={setQuery}
              onDomainChange={setSelectedDomain}
              onRegionChange={setSelectedRegion}
              onSortChange={setSortOption}
              onClearCollection={() => setActiveCollection(null)}
              onOpenTerm={handleOpenTerm}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activeTab === 'study' && (
            <StudyView
              terms={allTerms}
              bookmarks={bookmarks}
              studyStats={studyStats}
              onMarkReviewed={handleMarkReviewed}
              onRecordQuizResult={handleRecordQuizResult}
              onOpenTerm={handleOpenTerm}
            />
          )}

          {activeTab === 'saved' && (
            <SavedView
              terms={allTerms}
              bookmarks={bookmarks}
              notes={notes}
              onOpenTerm={handleOpenTerm}
              onToggleBookmark={handleToggleBookmark}
              onOpenAddModal={() => setShowAddModal(true)}
              onExportSaved={handleExportSaved}
              onDeleteCustomTerm={handleDeleteCustomTerm}
            />
          )}
        </main>

        {/* Bottom Mobile Navigation */}
        <nav className="bottom-nav" aria-label="Main navigation">
          <button
            type="button"
            className={`nav-item ${activeTab === 'explore' ? 'active' : ''}`}
            onClick={() => setActiveTab('explore')}
          >
            <Compass size={19} />
            <span>Explore</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'glossary' ? 'active' : ''}`}
            onClick={() => setActiveTab('glossary')}
          >
            <BookA size={19} />
            <span>Glossary</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'study' ? 'active' : ''}`}
            onClick={() => setActiveTab('study')}
          >
            <GraduationCap size={19} />
            <span>Study</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Bookmark size={19} />
            <span>Saved ({bookmarks.length})</span>
          </button>
        </nav>

        {/* Term Detail Slide-Over Sheet */}
        {openTerm && (
          <TermDetailSheet
            term={openTerm}
            allTerms={allTerms}
            isBookmarked={bookmarks.includes(openTerm.id)}
            note={notes[openTerm.id] ?? ''}
            onClose={() => setOpenTerm(null)}
            onToggleBookmark={handleToggleBookmark}
            onUpdateNote={handleUpdateNote}
            onSelectRelated={(rel) => handleOpenTerm(rel)}
            onNotify={notify}
          />
        )}

        {/* Add Custom Term Modal */}
        {showAddModal && (
          <AddTermModal
            onClose={() => setShowAddModal(false)}
            onAddTerm={handleAddTerm}
          />
        )}

        {/* Transient Toast Notification */}
        {toast && (
          <div className="toast-banner" role="status" aria-live="polite">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
