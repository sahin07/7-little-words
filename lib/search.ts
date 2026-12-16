import type { ClueWithMeta } from './types';

/**
 * Normalize text for forgiving clue/answer search:
 * strips diacritics (Blasé -> blase, Carré -> carre), apostrophes,
 * hyphens, and collapses extra whitespace.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[-_.,!?:/()"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesQuickClue(
  item: {
    clue: string;
    answer: string;
    categoryLabel: string;
    explanation?: string;
    synonyms?: string[];
    alternateAnswers?: Array<{ answer: string }>;
  },
  rawQuery: string
): boolean {
  const q = normalizeSearchText(rawQuery);
  if (!q) return true;

  if (normalizeSearchText(item.clue).includes(q)) return true;
  if (normalizeSearchText(item.answer).includes(q)) return true;
  if (normalizeSearchText(item.categoryLabel).includes(q)) return true;
  if (item.explanation && normalizeSearchText(item.explanation).includes(q)) {
    return true;
  }
  if (item.synonyms?.some((syn) => normalizeSearchText(syn).includes(q))) {
    return true;
  }
  if (
    item.alternateAnswers?.some((alt) =>
      normalizeSearchText(alt.answer).includes(q)
    )
  ) {
    return true;
  }
  return false;
}

export function matchesFullClue(item: ClueWithMeta, rawQuery: string): boolean {
  return matchesQuickClue(item, rawQuery);
}
