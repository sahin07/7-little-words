import {
  getAllCategories,
  getAllClues,
  getAllDailyPuzzles,
  getTodayPuzzle,
} from '@/lib/data';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

/** SEO / H1 title: 7 Little Words Answers for 19 Dec 12/19/2026 */
export function formatAnswersForTitle(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  const monthIndex = Number(month) - 1;
  const dayNumber = Number(day);
  const monthLabel = MONTH_SHORT[monthIndex] ?? month;
  return `7 Little Words Answers for ${dayNumber} ${monthLabel} ${month}/${day}/${year}`;
}

/** Shared props for AnswersStickyRail across answers surfaces. */
export function getAnswersRailData(): {
  today: DailyPuzzleRecord;
  recentPuzzles: DailyPuzzleRecord[];
  latestClues: ClueWithMeta[];
  categories: Array<{ slug: string; name: string }>;
} {
  const today = getTodayPuzzle();
  const recentPuzzles = getAllDailyPuzzles();
  const latestClues = [...getAllClues()]
    .sort((a, b) => b.addedDate.localeCompare(a.addedDate))
    .slice(0, 8);
  const categories = getAllCategories().map((c) => ({
    slug: c.slug,
    name: c.shortName || c.name,
  }));
  return { today, recentPuzzles, latestClues, categories };
}

/** Hub refresh window used when lastVerifiedAt is empty (editorial slot time). */
const DEFAULT_UPDATE_HOUR_UTC = 5;

export function getPuzzleUpdatedAt(puzzle: DailyPuzzleRecord): Date {
  if (puzzle.lastVerifiedAt) {
    return new Date(puzzle.lastVerifiedAt);
  }
  return new Date(
    `${puzzle.date}T${String(DEFAULT_UPDATE_HOUR_UTC).padStart(2, '0')}:00:00.000Z`
  );
}

/** e.g. "Updated Dec 13, 5:00 AM UTC" */
export function formatPuzzleUpdatedLabel(puzzle: DailyPuzzleRecord): string {
  const d = getPuzzleUpdatedAt(puzzle);
  const month = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const day = d.toLocaleString('en-US', { day: 'numeric', timeZone: 'UTC' });
  const time = d.toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
  return `Updated ${month} ${day}, ${time} UTC`;
}

/** Next daily hub refresh at 00:00 UTC. */
export function getNextAnswersHubResetIso(from = new Date()): string {
  const next = new Date(
    Date.UTC(
      from.getUTCFullYear(),
      from.getUTCMonth(),
      from.getUTCDate() + 1,
      0,
      0,
      0,
      0
    )
  );
  return next.toISOString();
}

export const ANSWERS_HUB_FAQS = [
  {
    question: 'Where can I find 7 Little Words answers today?',
    answer:
      'This Answers Today hub lists the latest published edition by date and number (#). Use the date rail or date picker to open a verified sheet, then reveal clues one at a time.',
  },
  {
    question: 'What does the edition number (#) mean?',
    answer:
      'Each published answers sheet gets a stable edition number that increments as new dates are added. “Today #5” means you are looking at edition 5 of the hub archive — not a playable game round.',
  },
  {
    question: 'When are answers updated?',
    answer:
      'Sheets refresh when a verified (or clearly labeled editorial) set is published for a date. The Updated timestamp next to the edition badge shows when that sheet last went live on this hub. A countdown tracks the next daily refresh window (00:00 UTC).',
  },
  {
    question: 'Are these official publisher answers?',
    answer:
      'We only mark answers as live official solutions after manual verification. Editorial reference sets are labeled clearly and are practice sheets — never invented fillers presented as today’s official puzzle.',
  },
  {
    question: 'How do I look up one stubborn clue?',
    answer:
      'Use Search 7 Little Words Clues on this page, or open the full Clue Finder / Word Helper for keyword, length, and known-letter matching.',
  },
  {
    question: 'Can I browse yesterday or older dates?',
    answer:
      'Yes. Use the date rail chips, the date picker, Past 7 Little Words Answers, or the full archive calendar. Each past row links to that date’s edition page.',
  },
  {
    question: 'Is this the same as the playable 7 Little Words game?',
    answer:
      'No. /play/7-little-words is for playing. This /7-little-words-answers-today page is an answers and archive centre for solutions, clue lookup, and previous dates.',
  },
] as const;
