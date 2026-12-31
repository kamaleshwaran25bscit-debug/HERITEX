import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCw,
  XCircle,
} from 'lucide-react';
import { GlossaryTerm, StudyStats } from '../types';
import { buildQuizQuestion } from '../utils/glossaryUtils';

interface StudyViewProps {
  terms: GlossaryTerm[];
  bookmarks: string[];
  studyStats: StudyStats;
  onMarkReviewed: (termId: string) => void;
  onRecordQuizResult: (isCorrect: boolean) => void;
  onOpenTerm: (term: GlossaryTerm) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  terms,
  bookmarks,
  studyStats,
  onMarkReviewed,
  onRecordQuizResult,
  onOpenTerm,
}) => {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [onlySaved, setOnlySaved] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [quizSeed, setQuizSeed] = useState(1);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const deck = useMemo(() => {
    if (onlySaved) {
      const savedList = terms.filter((t) => bookmarks.includes(t.id));
      if (savedList.length > 0) return savedList;
    }
    return terms;
  }, [terms, bookmarks, onlySaved]);

  const activeCard = deck[cardIndex % deck.length];
  const isReviewed = activeCard
    ? studyStats.reviewedIds.includes(activeCard.id)
    : false;

  const quizQuestion = useMemo(() => {
    return buildQuizQuestion(terms, undefined, quizSeed * 137 + 19);
  }, [terms, quizSeed]);

  const handleNextCard = () => {
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  };

  const handleAnswer = (optionId: string) => {
    if (selectedOptionId !== null) return;
    setSelectedOptionId(optionId);
    onRecordQuizResult(optionId === quizQuestion.targetTerm.id);
  };

  const handleNextQuestion = () => {
    setSelectedOptionId(null);
    setQuizSeed((prev) => prev + 1);
  };

  const accuracy =
    studyStats.quizAttempts > 0
      ? Math.round((studyStats.quizCorrect / studyStats.quizAttempts) * 100)
      : 0;

  return (
    <div>
      {/* Study Progress Summary */}
      <div className="stats-strip" style={{ marginTop: 0, marginBottom: 14 }}>
        <div className="stat-tile">
          <div className="stat-value">
            {studyStats.reviewedIds.length}/{terms.length}
          </div>
          <div className="stat-label">Mastered</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{studyStats.quizCorrect}</div>
          <div className="stat-label">Quiz Hits</div>
        </div>
        <div className="stat-tile">
          <div className="stat-value">{accuracy}%</div>
          <div className="stat-label">Accuracy</div>
        </div>
      </div>

      {/* Mode Switch */}
      <div className="segmented-tabs" role="tablist" aria-label="Study mode">
        <button
          type="button"
          className={`segmented-btn ${mode === 'flashcards' ? 'active' : ''}`}
          onClick={() => setMode('flashcards')}
        >
          Flashcards
        </button>
        <button
          type="button"
          className={`segmented-btn ${mode === 'quiz' ? 'active' : ''}`}
          onClick={() => setMode('quiz')}
        >
          Heritage Quiz
        </button>
      </div>

      {mode === 'flashcards' && activeCard && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 10,
            }}
          >
            <span className="result-count">
              Card {(cardIndex % deck.length) + 1} of {deck.length}
            </span>
            <button
              type="button"
              className={`filter-chip ${onlySaved ? 'active' : ''}`}
              onClick={() => {
                setOnlySaved((prev) => !prev);
                setCardIndex(0);
                setIsFlipped(false);
              }}
              disabled={bookmarks.length === 0}
            >
              {onlySaved ? 'Saved Deck Only' : `Use Saved (${bookmarks.length})`}
            </button>
          </div>

          <div
            className="flashcard"
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
          >
            {!isFlipped ? (
              <>
                <div className="badge-row">
                  <span className="badge burgundy">{activeCard.domain}</span>
                  <span className="badge">{activeCard.region}</span>
                </div>
                <div style={{ textAlign: 'center', padding: '18px 0' }}>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.15rem',
                      color: 'var(--text-ivory)',
                    }}
                  >
                    {activeCard.term}
                  </h3>
                  {activeCard.nativeScript && (
                    <div
                      style={{
                        marginTop: 6,
                        color: 'var(--accent-rose)',
                        fontSize: '1.05rem',
                      }}
                    >
                      {activeCard.nativeScript}
                    </div>
                  )}
                  <div
                    style={{
                      marginTop: 8,
                      color: 'var(--text-muted)',
                      fontSize: '0.84rem',
                    }}
                  >
                    /{activeCard.phonetic}/
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    fontSize: '0.76rem',
                    color: 'var(--accent-rose)',
                    fontWeight: 600,
                  }}
                >
                  <RotateCw size={14} /> Tap card to reveal definition
                </div>
              </>
            ) : (
              <>
                <div className="detail-block-label">Definition & Origin</div>
                <p
                  style={{
                    margin: '6px 0 12px',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    color: 'var(--text-ivory)',
                  }}
                >
                  {activeCard.definition}
                </p>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-parchment)',
                    borderTop: '1px solid var(--border-subtle)',
                    paddingTop: 10,
                  }}
                >
                  <strong style={{ color: 'var(--accent-gold)' }}>Etymology:</strong>{' '}
                  {activeCard.etymology}
                </div>
              </>
            )}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginTop: 12,
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onMarkReviewed(activeCard.id)}
            >
              <CheckCircle2
                size={16}
                color={isReviewed ? 'var(--accent-sage)' : 'currentColor'}
              />
              {isReviewed ? 'Reviewed' : 'Mark Mastered'}
            </button>
            <button
              type="button"
              className="btn-burgundy"
              onClick={handleNextCard}
            >
              Next Card <ArrowRight size={15} />
            </button>
          </div>

          <button
            type="button"
            className="btn-secondary"
            style={{ width: '100%', marginTop: 10 }}
            onClick={() => onOpenTerm(activeCard)}
          >
            <BookOpen size={15} /> Open Full Entry
          </button>
        </div>
      )}

      {mode === 'quiz' && (
        <div>
          <div className="detail-block burgundy-accent">
            <div className="detail-block-label">
              Identify the Cultural Heritage Term
            </div>
            <div className="badge-row" style={{ marginBottom: 10 }}>
              <span className="badge burgundy">{quizQuestion.targetTerm.domain}</span>
              <span className="badge">{quizQuestion.targetTerm.region}</span>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-ivory)' }}>
              {quizQuestion.prompt}
            </p>
          </div>

          {quizQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrect = option.id === quizQuestion.targetTerm.id;
            let stateClass = '';
            if (selectedOptionId !== null) {
              if (isCorrect) stateClass = 'correct';
              else if (isSelected) stateClass = 'wrong';
            }

            return (
              <button
                key={option.id}
                type="button"
                className={`quiz-option ${stateClass}`}
                onClick={() => handleAnswer(option.id)}
              >
                <div>
                  <div>{option.term}</div>
                  {option.nativeScript && (
                    <div
                      style={{
                        fontSize: '0.73rem',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      {option.nativeScript}
                    </div>
                  )}
                </div>
                {selectedOptionId !== null && isCorrect && (
                  <CheckCircle2 size={18} color="var(--accent-sage)" />
                )}
                {selectedOptionId !== null && isSelected && !isCorrect && (
                  <XCircle size={18} color="var(--accent-danger)" />
                )}
              </button>
            );
          })}

          {selectedOptionId !== null && (
            <div className="detail-block" style={{ marginTop: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--accent-gold)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                <Award size={15} />
                {selectedOptionId === quizQuestion.targetTerm.id
                  ? 'Correct! Heritage insight:'
                  : `Correct Answer: ${quizQuestion.targetTerm.term}`}
              </div>
              <p style={{ fontSize: '0.82rem', marginBottom: 12 }}>
                {quizQuestion.targetTerm.culturalSignificance}
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ flex: 1 }}
                  onClick={() => onOpenTerm(quizQuestion.targetTerm)}
                >
                  Read Full Entry
                </button>
                <button
                  type="button"
                  className="btn-burgundy"
                  style={{ flex: 1 }}
                  onClick={handleNextQuestion}
                >
                  Next Question <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
