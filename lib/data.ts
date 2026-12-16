import categoriesData from '@/data/categories.json';
import cluesData from '@/data/clues.json';
import answersData from '@/data/answers.json';
import guidesData from '@/data/guides.json';
import faqsData from '@/data/faqs.json';
import wordTranslationsData from '@/data/word-translations.json';
import { matchesFullClue } from './search';
import type {
  CategoryRecord,
  ClueRecord,
  ClueWithMeta,
  DailyPuzzleRecord,
  FaqItem,
  GuideRecord,
  PuzzleAppearance,
  WordTranslation,
} from './types';

const wordTranslations = wordTranslationsData as Record<
  string,
  WordTranslation[]
>;

function enrichClue(clue: ClueRecord): ClueWithMeta {
  const answer = clue.answer.toUpperCase();
  const alternateAnswers = (clue.alternateAnswers ?? []).map((alt) => ({
    ...alt,
    answer: alt.answer.toUpperCase(),
    letterCount: alt.answer.replace(/\s+/g, '').length,
  }));

  return {
    ...clue,
    answer,
    letterCount: answer.replace(/\s+/g, '').length,
    indexable: clue.indexable !== false,
    ambiguityLevel:
      clue.ambiguityLevel ?? (alternateAnswers.length > 0 ? 'multi' : 'single'),
    alternateAnswers,
  };
}

export function getAllCategories(): CategoryRecord[] {
  return categoriesData as CategoryRecord[];
}

export function getPopulatedCategories(): CategoryRecord[] {
  const counts = new Map<string, number>();
  for (const clue of getAllClues()) {
    counts.set(clue.category, (counts.get(clue.category) ?? 0) + 1);
  }
  return getAllCategories().filter((cat) => (counts.get(cat.slug) ?? 0) > 0);
}

export function getCategoryBySlug(slug: string): CategoryRecord | undefined {
  return getAllCategories().find((cat) => cat.slug === slug);
}

export function getAllClues(): ClueWithMeta[] {
  const seen = new Set<string>();
  const unique: ClueWithMeta[] = [];
  for (const raw of cluesData as ClueRecord[]) {
    const key = raw.slug.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(enrichClue(raw));
  }
  return unique;
}

export function getIndexableClues(): ClueWithMeta[] {
  return getAllClues().filter((c) => c.indexable);
}

export function getFeaturedClues(limit = 8): ClueWithMeta[] {
  const all = getAllClues();
  const featured = all
    .filter((c) => c.featured)
    .sort((a, b) => b.addedDate.localeCompare(a.addedDate));
  if (featured.length >= limit) return featured.slice(0, limit);
  const featuredSlugs = new Set(featured.map((c) => c.slug));
  const filler = all.filter((c) => !featuredSlugs.has(c.slug));
  return [...featured, ...filler].slice(0, limit);
}

export function getRecentClues(limit = 6): ClueWithMeta[] {
  return [...getAllClues()]
    .sort((a, b) => b.addedDate.localeCompare(a.addedDate))
    .slice(0, limit);
}

export function getClueBySlug(slug: string): ClueWithMeta | undefined {
  return getAllClues().find((c) => c.slug === slug);
}

export function getCluesByCategory(categorySlug: string): ClueWithMeta[] {
  return getAllClues().filter((c) => c.category === categorySlug);
}

export function getRelatedClues(clue: ClueWithMeta, limit = 4): ClueWithMeta[] {
  const all = getAllClues();
  const map = new Map(all.map((c) => [c.slug, c]));
  const result: ClueWithMeta[] = [];

  for (const relSlug of clue.relatedClues) {
    const found = map.get(relSlug);
    if (found && found.slug !== clue.slug) {
      result.push(found);
    }
  }

  if (result.length < limit) {
    for (const candidate of all) {
      if (
        candidate.slug !== clue.slug &&
        candidate.category === clue.category &&
        !result.some((r) => r.slug === candidate.slug)
      ) {
        result.push(candidate);
      }
      if (result.length >= limit) break;
    }
  }

  return result.slice(0, limit);
}

export function getDistinctLetterCounts(): number[] {
  const counts = new Set<number>();
  for (const clue of getAllClues()) {
    counts.add(clue.letterCount);
  }
  return Array.from(counts).sort((a, b) => a - b);
}

export function searchClues(options: {
  query?: string;
  category?: string;
  letterCount?: number | null;
}): ClueWithMeta[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const cat = (options.category ?? '').trim().toLowerCase();
  const count = options.letterCount ?? null;

  return getAllClues().filter((item) => {
    if (cat && cat !== 'all' && item.category !== cat) return false;
    if (
      count !== null &&
      item.letterCount !== count &&
      !item.alternateAnswers.some((alt) => alt.letterCount === count)
    ) {
      return false;
    }
    if (!q) return true;
    return matchesFullClue(item, q);
  });
}

export function getAllDailyPuzzles(): DailyPuzzleRecord[] {
  const rows = [...(answersData as DailyPuzzleRecord[])].sort((a, b) =>
    b.date.localeCompare(a.date)
  );
  // Fallback edition #s if a row is missing puzzleNumber (oldest → #1)
  const ascending = [...rows].sort((a, b) => a.date.localeCompare(b.date));
  const numberBySlug = new Map(
    ascending.map((p, i) => [p.slug, p.puzzleNumber ?? i + 1] as const)
  );
  return rows.map((p) => ({
    ...p,
    puzzleNumber: numberBySlug.get(p.slug) ?? p.puzzleNumber ?? 1,
    setIndex: p.setIndex ?? 1,
  }));
}

export function getPuzzlesForDate(date: string): DailyPuzzleRecord[] {
  return getAllDailyPuzzles()
    .filter((p) => p.date === date)
    .sort((a, b) => (a.setIndex ?? 1) - (b.setIndex ?? 1));
}

export function getPuzzleAppearancesForClue(clueSlug: string): PuzzleAppearance[] {
  return getAllDailyPuzzles()
    .filter((p) => p.clueSlugs.includes(clueSlug))
    .map((p) => ({
      date: p.date,
      displayDate: p.displayDate,
      puzzleSlug: p.slug,
      puzzleLabel: p.puzzleLabel,
      puzzleNumber: p.puzzleNumber,
      setIndex: p.setIndex,
    }));
}

export function getTodayPuzzle(): DailyPuzzleRecord {
  return getAllDailyPuzzles()[0];
}

export function getPuzzleBySlug(slug: string): DailyPuzzleRecord | undefined {
  return getAllDailyPuzzles().find((p) => p.slug === slug);
}

export function getCluesForPuzzle(puzzle: DailyPuzzleRecord): ClueWithMeta[] {
  const map = new Map(getAllClues().map((c) => [c.slug, c]));
  return puzzle.clueSlugs
    .map((slug) => map.get(slug))
    .filter((c): c is ClueWithMeta => Boolean(c));
}

/** Other clues in the same puzzle sheet (excluding the current clue). */
export function getSiblingCluesInPuzzle(
  clueSlug: string,
  puzzleSlug?: string
): { puzzle: DailyPuzzleRecord; siblings: ClueWithMeta[]; index: number } | null {
  let puzzle: DailyPuzzleRecord | undefined;
  if (puzzleSlug) {
    puzzle = getPuzzleBySlug(puzzleSlug);
  } else {
    puzzle = getAllDailyPuzzles().find((p) => p.clueSlugs.includes(clueSlug));
  }
  if (!puzzle) return null;

  const clues = getCluesForPuzzle(puzzle);
  const index = clues.findIndex((c) => c.slug === clueSlug);
  if (index === -1) return null;

  return {
    puzzle,
    siblings: clues.filter((c) => c.slug !== clueSlug),
    index,
  };
}

export function getAdjacentPuzzles(slug: string): {
  previous: DailyPuzzleRecord | null;
  next: DailyPuzzleRecord | null;
} {
  const sorted = getAllDailyPuzzles(); // newest first
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    next: idx > 0 ? sorted[idx - 1] : null,
    previous: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}

export function getArchiveMonths(): Array<{
  slug: string;
  label: string;
  count: number;
  puzzles: DailyPuzzleRecord[];
}> {
  const grouped = new Map<string, { label: string; puzzles: DailyPuzzleRecord[] }>();
  for (const puzzle of getAllDailyPuzzles()) {
    const existing = grouped.get(puzzle.monthYearSlug);
    if (existing) {
      existing.puzzles.push(puzzle);
    } else {
      grouped.set(puzzle.monthYearSlug, {
        label: puzzle.monthYearLabel,
        puzzles: [puzzle],
      });
    }
  }
  return Array.from(grouped.entries()).map(([slug, data]) => ({
    slug,
    label: data.label,
    count: data.puzzles.length,
    puzzles: data.puzzles,
  }));
}

/**
 * Blog/guides collection — single file `data/guides.json`.
 * Each future post is one object in that array (same GuideRecord shape).
 */
export function getAllGuides(): GuideRecord[] {
  return guidesData as GuideRecord[];
}

export function getGuideBySlug(slug: string): GuideRecord | undefined {
  return getAllGuides().find((g) => g.slug === slug);
}

export function getAllBlogPosts(): GuideRecord[] {
  return getAllGuides();
}

export function getBlogPostBySlug(slug: string): GuideRecord | undefined {
  return getGuideBySlug(slug);
}

export function getBlogCategories(): string[] {
  const seen = new Set<string>();
  for (const post of getAllBlogPosts()) {
    seen.add(post.category);
  }
  return [...seen];
}

/** Related posts for a blog detail sidebar (explicit related + same category fill). */
export function getRelatedBlogPosts(
  post: GuideRecord,
  limit = 4
): GuideRecord[] {
  const all = getAllBlogPosts();
  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const result: GuideRecord[] = [];

  for (const relSlug of post.relatedSlugs) {
    const found = bySlug.get(relSlug);
    if (found && found.slug !== post.slug) {
      result.push(found);
    }
    if (result.length >= limit) return result.slice(0, limit);
  }

  for (const candidate of all) {
    if (
      candidate.slug !== post.slug &&
      candidate.category === post.category &&
      !result.some((r) => r.slug === candidate.slug)
    ) {
      result.push(candidate);
    }
    if (result.length >= limit) break;
  }

  if (result.length < limit) {
    for (const candidate of all) {
      if (
        candidate.slug !== post.slug &&
        !result.some((r) => r.slug === candidate.slug)
      ) {
        result.push(candidate);
      }
      if (result.length >= limit) break;
    }
  }

  return result.slice(0, limit);
}

export function getAllFaqs(): FaqItem[] {
  return faqsData as FaqItem[];
}

/** Multilingual glosses for a puzzle answer (shown on clue word-definition). */
export function getWordTranslations(answer: string): WordTranslation[] {
  const key = answer.toUpperCase().replace(/\s+/g, '');
  return wordTranslations[key] ?? [];
}
