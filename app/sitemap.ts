import type { MetadataRoute } from 'next';
import {
  getAllDailyPuzzles,
  getAllGuides,
  getArchiveMonths,
  getIndexableClues,
  getPopulatedCategories,
} from '@/lib/data';
import { buildCanonical } from '@/lib/seo';
import { BRAIN_PUZZLE_MODES, brainPuzzlePath } from '@/lib/brain-puzzles';
import { PLAY_MODES } from '@/lib/play-modes';
import {
  EXTRA_GAMES,
  EXTRAS_HUB_PATH,
  extraDatePath,
  getAllExtraPuzzles,
  getLatestExtrasDate,
} from '@/lib/extras';
import {
  BRAIN_HUB_PATH,
  EVERYDAY_MATH_HUB_PATH,
  getAllQuizzes,
  MATH_QUIZ_HUB_PATH,
  QUIZ_HUB_PATH,
  quizPath,
  STEM_HUB_PATH,
} from '@/lib/quizzes';

function parseIsoDate(dateStr?: string | null): Date | undefined {
  if (!dateStr) return undefined;
  const parsed = new Date(`${dateStr}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

function getLatestDate(dates: Array<string | null | undefined>): Date | undefined {
  const valid = dates
    .filter((d): d is string => Boolean(d))
    .sort((a, b) => (a > b ? -1 : 1));
  return parseIsoDate(valid[0]);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const puzzles = getAllDailyPuzzles();
  const months = getArchiveMonths();
  const clues = getIndexableClues();
  const categories = getPopulatedCategories();
  const guides = getAllGuides();

  const latestPuzzleDate = getLatestDate(puzzles.map((p) => p.date));
  const latestClueDate = getLatestDate(clues.map((c) => c.addedDate));
  const extraPuzzles = getAllExtraPuzzles();
  const latestExtraDate = getLatestDate([getLatestExtrasDate()]);
  const siteLastModified = getLatestDate([
    latestPuzzleDate?.toISOString().slice(0, 10),
    latestClueDate?.toISOString().slice(0, 10),
    latestExtraDate?.toISOString().slice(0, 10),
  ]);

  const staticPaths: Array<{
    path: string;
    lastModified?: Date;
    changeFrequency?: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority?: number;
  }> = [
    { path: '/', lastModified: siteLastModified, changeFrequency: 'daily', priority: 1 },
    {
      path: '/7-little-words-answers-today',
      lastModified: latestPuzzleDate,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      path: '/answers',
      lastModified: latestPuzzleDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      path: EXTRAS_HUB_PATH,
      lastModified: latestExtraDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      path: '/clue-finder',
      lastModified: latestClueDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      path: '/play',
      lastModified: latestPuzzleDate,
      changeFrequency: 'daily',
      priority: 0.85,
    },
    {
      path: QUIZ_HUB_PATH,
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      path: MATH_QUIZ_HUB_PATH,
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      path: EVERYDAY_MATH_HUB_PATH,
      changeFrequency: 'weekly',
      priority: 0.84,
    },
    {
      path: BRAIN_HUB_PATH,
      changeFrequency: 'weekly',
      priority: 0.84,
    },
    {
      path: STEM_HUB_PATH,
      changeFrequency: 'weekly',
      priority: 0.84,
    },
    {
      path: '/hunger-games-district-quiz',
      changeFrequency: 'weekly',
      priority: 0.86,
    },
    {
      path: '/categories',
      lastModified: latestClueDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      path: '/blog',
      lastModified: siteLastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      path: '/word-helper',
      lastModified: latestClueDate,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    { path: '/about', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map(
    ({ path, lastModified, changeFrequency, priority }) => ({
      url: buildCanonical(path),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
    })
  );

  for (const month of months) {
    const monthLastMod = getLatestDate(month.puzzles.map((p) => p.date));
    entries.push({
      url: buildCanonical(`/answers/${month.slug}`),
      ...(monthLastMod ? { lastModified: monthLastMod } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const [index, puzzle] of puzzles.entries()) {
    const lastModified =
      parseIsoDate(puzzle.lastVerifiedAt?.slice(0, 10)) ??
      parseIsoDate(puzzle.date);
    entries.push({
      url: buildCanonical(`/answers/${puzzle.slug}`),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: index === 0 ? 'daily' : 'weekly',
      priority: index === 0 ? 0.95 : 0.8,
    });
  }

  for (const cat of categories) {
    const catLastMod = getLatestDate(
      clues.filter((c) => c.category === cat.slug).map((c) => c.addedDate)
    );
    entries.push({
      url: buildCanonical(`/categories/${cat.slug}`),
      ...(catLastMod ? { lastModified: catLastMod } : {}),
      changeFrequency: 'weekly',
      priority: 0.75,
    });
  }

  for (const clue of clues) {
    const lastModified = parseIsoDate(clue.addedDate);
    entries.push({
      url: buildCanonical(`/clues/${clue.slug}`),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const game of EXTRA_GAMES) {
    entries.push({
      url: buildCanonical(game.path),
      ...(latestExtraDate ? { lastModified: latestExtraDate } : {}),
      changeFrequency: 'daily',
      priority: 0.88,
    });
  }

  for (const puzzle of extraPuzzles) {
    const game = EXTRA_GAMES.find((item) => item.id === puzzle.game);
    if (!game) continue;
    const lastModified =
      parseIsoDate(puzzle.lastVerifiedAt?.slice(0, 10)) ??
      parseIsoDate(puzzle.date);
    entries.push({
      url: buildCanonical(extraDatePath(game, puzzle.slug)),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  for (const quiz of getAllQuizzes()) {
    entries.push({
      url: buildCanonical(quizPath(quiz.slug)),
      changeFrequency: 'weekly',
      priority: 0.84,
    });
  }

  for (const mode of PLAY_MODES) {
    entries.push({
      url: buildCanonical(`/play/${mode.slug}`),
      ...(latestPuzzleDate ? { lastModified: latestPuzzleDate } : {}),
      changeFrequency: 'daily',
      priority: 0.85,
    });
  }

  for (const mode of BRAIN_PUZZLE_MODES) {
    entries.push({
      url: buildCanonical(brainPuzzlePath(mode.slug)),
      changeFrequency: 'weekly',
      priority: 0.84,
    });
  }

  for (const guide of guides) {
    const blogLastMod =
      parseIsoDate(guide.updatedAt) ??
      parseIsoDate(guide.publishedAt) ??
      siteLastModified;
    entries.push({
      url: buildCanonical(`/blog/${guide.slug}`),
      ...(blogLastMod ? { lastModified: blogLastMod } : {}),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
