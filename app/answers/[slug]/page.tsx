import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import ArchiveDateGroup from '@/components/ArchiveDateGroup';
import Breadcrumbs from '@/components/Breadcrumbs';
import DailyAnswerBoard from '@/components/DailyAnswerBoard';
import DayAnswerOpenList from '@/components/DayAnswerOpenList';
import DayFeaturedWord from '@/components/DayFeaturedWord';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getArchiveDateGroupsForMonth } from '@/lib/archive-list';
import {
  getAdjacentPuzzles,
  getAllDailyPuzzles,
  getArchiveMonths,
  getCluesForPuzzle,
  getPuzzleBySlug,
} from '@/lib/data';
import {
  formatPuzzleUpdatedLabel,
  getAnswersRailData,
} from '@/lib/answers-hub';
import {
  articleJsonLd,
  buildPageMetadata,
  clueItemListJsonLd,
  webPageJsonLd,
} from '@/lib/seo';

export function generateStaticParams() {
  const puzzles = getAllDailyPuzzles().map((p) => ({ slug: p.slug }));
  const months = getArchiveMonths().map((m) => ({ slug: m.slug }));
  return [...puzzles, ...months];
}

function slashDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const puzzle = getPuzzleBySlug(slug);
  if (puzzle) {
    return buildPageMetadata({
      title: `7 Little Words Answers for ${slashDate(puzzle.date)}`,
      description: `All 7 Little Words answers for ${puzzle.displayDate} (edition #${puzzle.puzzleNumber}). Tile groups, full solutions, and clue pages.`,
      pathname: `/answers/${puzzle.slug}`,
      absoluteTitle: true,
    });
  }

  const month = getArchiveMonths().find((m) => m.slug === slug);
  if (month) {
    return buildPageMetadata({
      title: `${month.label} — 7 Little Words Answers Archive`,
      description: `Browse ${month.count} published edition slots and reference sets from ${month.label} with full clue explanations.`,
      pathname: `/answers/${month.slug}`,
    });
  }

  return buildPageMetadata({
    title: 'Archive Entry Not Found',
    description: 'Browse available puzzle dates in the 7LittleWord archive.',
    pathname: `/answers/${slug}`,
    noIndex: true,
  });
}

export default async function ArchiveSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const month = getArchiveMonths().find((m) => m.slug === slug);
  if (month) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { name: 'Answers Today', path: '/7-little-words-answers-today' },
            { name: 'Archive', path: '/answers' },
            { name: month.label, path: `/answers/${month.slug}` },
          ]}
        />

        <PageMasthead
          kicker={
            <span className="text-[#F4C44E] font-semibold tabular-nums">
              Monthly Archive · {month.count}{' '}
              {month.count === 1 ? 'entry' : 'entries'}
            </span>
          }
          title={`7 Little Words — ${month.label}`}
          description="Select any date below for the full tile = answer list and clue pages."
        />

        <div className="space-y-6 mb-8">
          {getArchiveDateGroupsForMonth(month.slug).map((group) => (
            <ArchiveDateGroup key={group.slug} group={group} />
          ))}
        </div>

        <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow divide-y divide-[#EAE7DC]">
          {month.puzzles.map((puzzle) => (
            <Link
              key={puzzle.slug}
              href={`/answers/${puzzle.slug}`}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-[#FAF8F2] transition-colors"
            >
              <div>
                <p className="text-[12px] text-[#515F57]">
                  <span className="font-mono font-semibold text-[#176B4D] tabular-nums">
                    #{puzzle.puzzleNumber}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {puzzle.clueSlugs.length} clues
                  </span>
                </p>
                <h2 className="mt-1 font-editorial text-[21px] font-semibold text-[#14201A]">
                  7 Little Words Answers for {slashDate(puzzle.date)}
                </h2>
                <p className="mt-1 text-[14px] text-[#515F57] max-w-[62ch]">
                  {puzzle.displayDate} · {puzzle.statusHeadline}
                </p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-[#176B4D] shrink-0"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const puzzle = getPuzzleBySlug(slug);
  if (!puzzle) notFound();

  const clues = getCluesForPuzzle(puzzle);
  const { previous, next } = getAdjacentPuzzles(puzzle.slug);
  const rail = getAnswersRailData();
  const featured = clues[clues.length - 1] ?? null;
  const updatedLabel = formatPuzzleUpdatedLabel(puzzle);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          title: `7 Little Words Answers for ${slashDate(puzzle.date)}`,
          description: puzzle.summary,
          pathname: `/answers/${puzzle.slug}`,
        })}
      />
      <JsonLd
        data={webPageJsonLd({
          name: `7 Little Words Answers for ${slashDate(puzzle.date)}`,
          description: puzzle.summary,
          pathname: `/answers/${puzzle.slug}`,
        })}
      />
      <JsonLd
        data={clueItemListJsonLd({
          name: `Clues for ${slashDate(puzzle.date)}`,
          pathname: `/answers/${puzzle.slug}`,
          clues: clues.map((c) => ({ clue: c.clue, slug: c.slug })),
        })}
      />

      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Archive', path: '/answers' },
          {
            name: puzzle.monthYearLabel,
            path: `/answers/${puzzle.monthYearSlug}`,
          },
          {
            name: `Answers for ${slashDate(puzzle.date)}`,
            path: `/answers/${puzzle.slug}`,
          },
        ]}
      />

      <PageMasthead
        kicker={
          <>
            <span className="font-mono font-bold text-[#F4C44E] tabular-nums">
              #{puzzle.puzzleNumber}
            </span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span>{puzzle.puzzleLabel}</span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="text-[#F4C44E] font-semibold">
              {puzzle.statusHeadline}
            </span>
          </>
        }
        title={`7 Little Words Answers for ${slashDate(puzzle.date)}`}
        description={`${puzzle.displayDate}. ${updatedLabel}. ${puzzle.summary}`}
        className="mb-6"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {puzzle.isReferenceSet && (
            <div className="bg-[#E9F5EF] border border-[#CFE4D8] rounded-2xl px-5 py-4 text-[14px] leading-relaxed text-[#17231D]">
              <strong className="font-semibold text-[#176B4D]">
                Archive note:
              </strong>{' '}
              This date uses curated reference clues for study and puzzle
              practice—not fabricated official game answers. Edition{' '}
              <span className="font-mono font-semibold tabular-nums">
                #{puzzle.puzzleNumber}
              </span>
              .
            </div>
          )}

          <DayAnswerOpenList clues={clues} />

          {featured && <DayFeaturedWord clue={featured} />}

          <section className="space-y-3">
            <div>
              <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">
                Spoiler-safe reveal board
              </h2>
              <p className="mt-1 text-[14px] text-[#515F57]">
                Prefer to hide answers until you tap? Use the reveal board below.
              </p>
            </div>
            <DailyAnswerBoard
              clues={clues}
              isReferenceSet={puzzle.isReferenceSet}
            />
          </section>

          <AnswersInterlinkStrip currentPath={`/answers/${puzzle.slug}`} />

          <nav
            aria-label="Adjacent archive dates"
            className="pt-2 flex flex-wrap items-center justify-between gap-4 text-[14px] font-medium"
          >
            {previous ? (
              <Link
                href={`/answers/${previous.slug}`}
                className="inline-flex items-center gap-1.5 text-[#17231D] hover:text-[#176B4D] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Previous: {slashDate(previous.date)} #{previous.puzzleNumber}
              </Link>
            ) : (
              <span className="text-[#8A9890]">Start of archive</span>
            )}

            <Link href="/answers" className="text-[#176B4D] hover:underline">
              All dates
            </Link>

            {next ? (
              <Link
                href={`/answers/${next.slug}`}
                className="inline-flex items-center gap-1.5 text-[#17231D] hover:text-[#176B4D] transition-colors"
              >
                Next: {slashDate(next.date)} #{next.puzzleNumber}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/7-little-words-answers-today"
                className="text-[#176B4D] hover:underline"
              >
                Today&apos;s edition
              </Link>
            )}
          </nav>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
