import { getAllDailyPuzzles } from '@/lib/data';
import {
  EXTRA_GAMES,
  extraDatePath,
  getAllExtraPuzzles,
} from '@/lib/extras';

export interface ArchiveAnswerLink {
  href: string;
  label: string;
}

export interface ArchiveDateGroup {
  date: string;
  slug: string;
  heading: string;
  monthShort: string;
  day: string;
  links: ArchiveAnswerLink[];
}

function utcDate(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}

export function archiveHeadingDate(iso: string): string {
  return utcDate(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function archiveLinkDate(iso: string): string {
  return archiveHeadingDate(iso).replace(',', '');
}

export function archiveMonthShort(iso: string): string {
  return utcDate(iso).toLocaleDateString('en-US', {
    month: 'short',
    timeZone: 'UTC',
  });
}

export function getArchiveDateGroups(): ArchiveDateGroup[] {
  const extrasByDate = new Map<string, ReturnType<typeof getAllExtraPuzzles>>();
  for (const extra of getAllExtraPuzzles()) {
    const list = extrasByDate.get(extra.date) ?? [];
    list.push(extra);
    extrasByDate.set(extra.date, list);
  }

  return getAllDailyPuzzles().map((puzzle) => {
    const linkDate = archiveLinkDate(puzzle.date);
    const extras = extrasByDate.get(puzzle.date) ?? [];
    const extraLinks = EXTRA_GAMES.flatMap((game) => {
      const extra = extras.find((row) => row.game === game.id);
      if (!extra) return [];
      return [
        {
          href: extraDatePath(game, extra.slug),
          label: `7 Little Words ${game.name} ${linkDate} Answers`,
        },
      ];
    });

    return {
      date: puzzle.date,
      slug: puzzle.slug,
      heading: `${archiveHeadingDate(puzzle.date)} Answers:`,
      monthShort: archiveMonthShort(puzzle.date),
      day: String(Number(puzzle.date.slice(8, 10))),
      links: [
        {
          href: `/answers/${puzzle.slug}`,
          label: `7 Little Words ${linkDate} Answers`,
        },
        ...extraLinks,
      ],
    };
  });
}

export function getArchiveDateGroupsForMonth(
  monthSlug: string
): ArchiveDateGroup[] {
  const slugs = new Set(
    getAllDailyPuzzles()
      .filter((puzzle) => puzzle.monthYearSlug === monthSlug)
      .map((puzzle) => puzzle.slug)
  );
  return getArchiveDateGroups().filter((group) => slugs.has(group.slug));
}
