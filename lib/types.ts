export type VerificationStatus = 'verified' | 'pending' | 'editorial-reference';

export type AmbiguityLevel = 'single' | 'multi';

export interface AlternateAnswer {
  answer: string;
  letterCount: number;
  note: string;
}

/** Gloss of an answer meaning in another language (word-definition table). */
export interface WordTranslation {
  code: string;
  language: string;
  nativeName: string;
  meaning: string;
}

export interface PuzzleAppearance {
  date: string;
  displayDate: string;
  puzzleSlug: string;
  puzzleLabel: string;
  puzzleNumber?: number;
  setIndex?: number;
}

export interface CategoryRecord {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  image?: string;
  accentTone: 'forest' | 'sage' | 'ochre' | 'slate';
}

export interface ClueRecord {
  id: string;
  slug: string;
  clue: string;
  answer: string;
  category: string; // canonical category slug
  categoryLabel: string;
  explanation: string;
  tileGroups: string[];
  synonyms: string[];
  wordOriginNote: string;
  verificationStatus: VerificationStatus;
  sourcePuzzleDate: string | null;
  relatedClues: string[]; // clue slugs
  featured?: boolean;
  addedDate: string; // ISO YYYY-MM-DD
  indexable?: boolean;
  ambiguityLevel?: AmbiguityLevel;
  alternateAnswers?: AlternateAnswer[];
}

export interface ClueWithMeta extends ClueRecord {
  letterCount: number;
  indexable: boolean;
  ambiguityLevel: AmbiguityLevel;
  alternateAnswers: AlternateAnswer[];
}

export interface DailyPuzzleRecord {
  slug: string; // e.g. december-13-2026
  date: string; // ISO YYYY-MM-DD
  displayDate: string; // e.g. Sunday, December 13, 2026
  monthYearSlug: string; // e.g. december-2026
  monthYearLabel: string; // e.g. December 2026
  /** Stable daily edition number (#1, #2…) — bumps as new dates are published */
  puzzleNumber?: number;
  /** When multiple verified sets share a date: 1, 2, 3… */
  setIndex?: number;
  puzzleLabel: string;
  verificationStatus: VerificationStatus;
  statusHeadline: string;
  summary: string;
  clueSlugs: string[];
  lastVerifiedAt: string | null;
  isReferenceSet: boolean;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

/**
 * One blog post object in `data/guides.json` (array collection).
 * Add future posts as additional objects with this same shape — do not split files.
 */
export interface GuideRecord {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  readTime: string;
  category: string;
  image?: string;
  sections: GuideSection[];
  relatedSlugs: string[];
  updatedLabel: string;
  /** ISO date YYYY-MM-DD — first published */
  publishedAt?: string;
  /** ISO date YYYY-MM-DD — last substantive update */
  updatedAt?: string;
  keyTakeaways?: string[];
  faqs?: GuideFaq[];
}

export type BlogPostRecord = GuideRecord;
export type BlogSection = GuideSection;

export interface FaqItem {
  question: string;
  answer: string;
}
