export type HeritageDomain =
  | 'Architecture'
  | 'Textiles & Craft'
  | 'Performing Arts'
  | 'Scripts & Epigraphy'
  | 'Rituals & Gastronomy'
  | 'Conservation';

export type HeritageRegion =
  | 'Middle East & North Africa'
  | 'East Asia'
  | 'South & Southeast Asia'
  | 'Europe & Mediterranean'
  | 'Sub-Saharan Africa'
  | 'Americas';

export type HeritageStatus =
  | 'Intangible Heritage'
  | 'World Heritage'
  | 'Living Tradition'
  | 'Archival & Museum';

export interface GlossaryTerm {
  id: string;
  term: string;
  nativeScript?: string;
  phonetic: string;
  domain: HeritageDomain;
  region: HeritageRegion;
  era: string;
  eraSortYear: number;
  status: HeritageStatus;
  shortSummary: string;
  definition: string;
  etymology: string;
  culturalSignificance: string;
  craftContext: string;
  relatedIds: string[];
  isCustom?: boolean;
}

export interface CuratedCollection {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  termIds: string[];
}

export type SortOption = 'alpha' | 'era-asc' | 'region';

export type AppTab = 'explore' | 'glossary' | 'study' | 'saved';

export interface StudyStats {
  reviewedIds: string[];
  quizCorrect: number;
  quizAttempts: number;
  streakDays: number;
}
