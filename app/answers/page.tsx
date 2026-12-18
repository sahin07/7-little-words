import Link from 'next/link';
import ArchiveDateGroup from '@/components/ArchiveDateGroup';
import ArchiveDateLookup from '@/components/ArchiveDateLookup';
import ArchiveDayTeaser from '@/components/ArchiveDayTeaser';
import ArchiveMiniCalendar from '@/components/ArchiveMiniCalendar';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import { getArchiveDateGroups } from '@/lib/archive-list';
import {
  getAllDailyPuzzles,
  getArchiveMonths,
  getCluesForPuzzle,
  getTodayPuzzle,
} from '@/lib/data';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '7 Little Words Answers Archive by Date',
  description:
    'Browse previous 7 Little Words answers by date and edition number. Open any day for tile groups, full solutions, and clue pages.',
  pathname: '/answers',
  absoluteTitle: true,
});

export default function AnswersArchivePage() {
  const puzzles = getAllDailyPuzzles();
  const dateGroups = getArchiveDateGroups();
  const months = getArchiveMonths();
  const today = getTodayPuzzle();
  const rail = getAnswersRailData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Little Words Answers Archive by Date',
          description:
            'Browse previous 7 Little Words answers by date and edition number.',
          pathname: '/answers',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Archive', path: '/answers' },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold tabular-nums">
            {puzzles.length} archived sheets · {months.length} months · latest #
            {today.puzzleNumber}
          </span>
        }
        title="7 Little Words Answers Archive"
        description="Browse published answer days in reverse order — the same date-first archive pattern as classic answers blogs, with edition numbers, calendars, and links into every clue."
        className="mb-8"
        action={
          <Link
            href="/7-little-words-answers-today"
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            Answers today
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main feed — site A style reverse-chronological day teasers */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
                Answers by date
              </h2>
              <p className="mt-1 text-[14px] text-[#515F57]">
                Newest published sheets first. Open a day for the full tile =
                answer list.
              </p>
            </div>
            <Link
              href="/7-little-words-answers-today"
              className="text-[13px] font-semibold text-[#176B4D] hover:underline"
            >
              Jump to today hub →
            </Link>
          </div>

          {dateGroups.map((group) => (
            <ArchiveDateGroup key={group.slug} group={group} />
          ))}

          {puzzles.map((puzzle) => (
            <ArchiveDayTeaser
              key={puzzle.slug}
              puzzle={puzzle}
              clues={getCluesForPuzzle(puzzle)}
            />
          ))}

          <section className="pt-2">
            <h2 className="font-editorial text-[22px] font-bold text-[#14201A] mb-3">
              Browse by month
            </h2>
            <ul className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow divide-y divide-[#EAE7DC] overflow-hidden">
              {months.map((month) => (
                <li key={month.slug}>
                  <Link
                    href={`/answers/${month.slug}`}
                    className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-[#FAF8F2] transition-colors"
                  >
                    <span className="font-editorial text-[18px] font-bold text-[#14201A]">
                      {month.label}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#515F57] tabular-nums">
                      {month.count} {month.count === 1 ? 'entry' : 'entries'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <AnswersInterlinkStrip currentPath="/answers" />
        </div>

        {/* Sticky / keep-browsing column — site B idea */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <ArchiveMiniCalendar puzzles={puzzles} activeDate={today.date} />
          <ArchiveDateLookup puzzles={puzzles} />
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
