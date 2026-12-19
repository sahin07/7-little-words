import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnswersHubBreakdown from '@/components/AnswersHubBreakdown';
import AnswersHubCountdown from '@/components/AnswersHubCountdown';
import AnswersHubInteractive from '@/components/AnswersHubInteractive';
import ArchiveDateGroup from '@/components/ArchiveDateGroup';
import ExtrasGameCards from '@/components/ExtrasGameCards';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClueFinderWidget from '@/components/ClueFinderWidget';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import {
  ANSWERS_HUB_FAQS,
  formatAnswersForTitle,
  formatPuzzleUpdatedLabel,
  getAnswersRailData,
  getNextAnswersHubResetIso,
} from '@/lib/answers-hub';
import {
  getAdjacentPuzzles,
  getAllCategories,
  getAllClues,
  getAllDailyPuzzles,
  getCluesForPuzzle,
  getDistinctLetterCounts,
  getTodayPuzzle,
} from '@/lib/data';
import { getArchiveDateGroups } from '@/lib/archive-list';
import { EXTRAS_HUB_PATH, getLatestExtrasByGame } from '@/lib/extras';
import {
  articleJsonLd,
  buildPageMetadata,
  faqJsonLd,
  webPageJsonLd,
} from '@/lib/seo';

const PAGE_PATH = '/7-little-words-answers-today';

const POPULAR_SEARCHES = [
  { label: '7 Little Words answers today', href: '/7-little-words-answers-today' },
  { label: 'Bonus game answers', href: '/7-little-words-bonus-answers' },
  { label: '7 Little Words answers yesterday', href: '/answers' },
  { label: 'Individual clue answers', href: '/clue-finder' },
  { label: 'Difficult 7 Little Words clues', href: '/clue-finder' },
  { label: 'Browse by date', href: '/answers' },
];

const RELATED_LINKS = [
  {
    label: 'How to Play 7 Little Words',
    href: '/blog/how-to-play-7-little-words',
  },
  {
    label: '7 Little Words Puzzle Solving Tips',
    href: '/blog/how-to-solve-7-little-words',
  },
  { label: '7 Little Words Clue Finder', href: '/clue-finder' },
  { label: 'Play 7 Little Words Online', href: '/play/7-little-words' },
];

export function generateMetadata() {
  const today = getTodayPuzzle();
  const title = formatAnswersForTitle(today.date);
  return buildPageMetadata({
    title,
    description: `Find today's 7 Little Words answers for ${today.displayDate} by date and edition number, search individual clues, and browse previous verified puzzle solutions.`,
    pathname: PAGE_PATH,
    absoluteTitle: true,
  });
}

export default function SevenLittleWordsAnswersTodayPage() {
  const puzzles = getAllDailyPuzzles();
  const today = getTodayPuzzle();
  const { previous, next } = getAdjacentPuzzles(today.slug);
  const puzzleSets = puzzles.map((puzzle) => ({
    puzzle,
    clues: getCluesForPuzzle(puzzle),
  }));
  const pastPuzzles = puzzles.filter((p) => p.slug !== today.slug).slice(0, 8);
  const clues = getAllClues();
  const categories = getAllCategories();
  const letterCounts = getDistinctLetterCounts();
  const todayClues = getCluesForPuzzle(today);
  const extraRows = getLatestExtrasByGame();
  const latestDayList = getArchiveDateGroups()[0];
  const nextResetIso = getNextAnswersHubResetIso();
  const updatedLabel = formatPuzzleUpdatedLabel(today);
  const hubFaqs = ANSWERS_HUB_FAQS.map((item) => ({ ...item }));
  const rail = getAnswersRailData();
  const pageTitle = formatAnswersForTitle(today.date);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          title: pageTitle,
          description: today.summary,
          pathname: PAGE_PATH,
        })}
      />
      <JsonLd data={faqJsonLd(hubFaqs)} />
      <JsonLd
        data={webPageJsonLd({
          name: pageTitle,
          description: `Find today's 7 Little Words solutions for ${today.displayDate} (edition #${today.puzzleNumber}).`,
          pathname: PAGE_PATH,
        })}
      />

      <Breadcrumbs
        items={[{ name: 'Answers Today', path: PAGE_PATH }]}
      />

      {/* Existing hero / masthead — style unchanged */}
      <PageMasthead
        kicker={
          <>
            <span>{today.puzzleLabel}</span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="font-mono font-bold text-[#F4C44E] tabular-nums">
              #{today.puzzleNumber}
            </span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="text-[#F4C44E] font-semibold">
              {today.statusHeadline}
            </span>
          </>
        }
        title={pageTitle}
        description={`Find today's 7 Little Words solutions, explore individual clues, and browse previous puzzle answers. Latest sheet: ${today.displayDate} · #${today.puzzleNumber} · ${updatedLabel}.`}
      />

      {today.isReferenceSet && (
        <div className="mb-6 bg-[#E9F5EF] border border-[#CFE4D8] rounded-2xl px-5 py-4 text-[14px] leading-relaxed text-[#17231D]">
          <strong className="font-semibold text-[#176B4D]">
            Editorial transparency:
          </strong>{' '}
          This sheet is labeled as an editorial reference set rather than an
          unverified guess for today&apos;s official publisher puzzle. Live
          puzzle answers are posted only after manual verification. Each day
          carries a stable edition{' '}
          <span className="font-mono font-semibold tabular-nums">
            #{today.puzzleNumber}
          </span>
          .
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-12">
      <AnswersHubInteractive puzzleSets={puzzleSets} todayDate={today.date} />

      {latestDayList && (
        <section id="latest-day-list" className="scroll-mt-24">
          <ArchiveDateGroup group={latestDayList} />
          <p className="mt-3">
            <Link
              href="/answers"
              className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#176B4D] hover:underline"
            >
              More
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </p>
        </section>
      )}

      <section id="bonus-answers" className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
              Today&apos;s bonus game answers
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Monkey Wrench, Hootle, Red Herring, and Tiny Little Crosswords for
              the same date as this hub.
            </p>
          </div>
          <Link
            href={EXTRAS_HUB_PATH}
            className="text-[14px] font-semibold text-[#176B4D] hover:underline"
          >
            Bonus hub →
          </Link>
        </div>
        <ExtrasGameCards rows={extraRows} />
      </section>

      {/* Section 3 · Clue lookup */}
      <section id="clue-lookup" className="scroll-mt-24">
        <div className="mb-4">
          <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
            Search 7 Little Words Clues
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Find a solution using a clue, partial answer, or known letter count.
          </p>
        </div>
        <ClueFinderWidget
          clues={clues}
          categories={categories}
          letterCounts={letterCounts}
          compactLimit={8}
        />
        <p className="mt-3 text-[13px] text-[#515F57]">
          Need pattern matching with known letters?{' '}
          <Link
            href="/word-helper"
            className="font-semibold text-[#176B4D] hover:underline"
          >
            Open Word Helper
          </Link>
          .
        </p>
      </section>

      {/* Section 4 · Previous answers */}
      <section id="past-answers" className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
              Past 7 Little Words Answers
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Browse previous solutions by date and edition number.
            </p>
          </div>
          <Link
            href="/answers"
            className="text-[14px] font-semibold text-[#176B4D] hover:underline"
          >
            Full archive & months →
          </Link>
        </div>
        <ul className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow divide-y divide-[#EAE7DC] overflow-hidden">
          {pastPuzzles.map((puzzle) => (
            <li key={puzzle.slug}>
              <Link
                href={`/answers/${puzzle.slug}`}
                className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 hover:bg-[#FAF8F2] transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-editorial text-[18px] font-bold text-[#14201A]">
                    {puzzle.displayDate}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#515F57]">
                    Edition{' '}
                    <span className="font-mono font-semibold text-[#103F2E] tabular-nums">
                      #{puzzle.puzzleNumber}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {puzzle.clueSlugs.length} clues
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#176B4D]">
                  View answers
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 5 · Popular searches */}
      <section id="popular-searches" className="scroll-mt-24">
        <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
          Popular 7 Little Words Clues
        </h2>
        <p className="mt-1.5 text-[15px] text-[#515F57] mb-4">
          Common ways visitors look up today&apos;s sheet and individual answers.
        </p>
        <ul className="flex flex-wrap gap-2">
          {POPULAR_SEARCHES.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="inline-flex h-9 items-center px-3.5 rounded-full bg-white border border-[#D4D1C4] text-[13px] font-medium text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={`/answers/${today.slug}`}
              className="inline-flex h-9 items-center px-3.5 rounded-full bg-white border border-[#D4D1C4] text-[13px] font-medium text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors"
            >
              7 Little Words answers {today.displayDate.replace(/^[^,]+,\s*/, '')}
            </Link>
          </li>
        </ul>
      </section>

      {/* Section 6 · Related content */}
      <section id="related-help" className="scroll-mt-24">
        <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
          More Word Puzzle Help
        </h2>
        <p className="mt-1.5 text-[15px] text-[#515F57] mb-4">
          Blog posts and the playable board — separate from this answers hub.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {RELATED_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-4 hover:border-[#176B4D] transition-colors"
              >
                <span className="font-editorial text-[17px] font-bold text-[#14201A]">
                  {item.label}
                </span>
                <ArrowRight
                  className="w-4 h-4 text-[#176B4D] shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Clue breakdown table */}
      <AnswersHubBreakdown puzzle={today} clues={todayClues} />

      {/* Next update countdown */}
      <AnswersHubCountdown
        targetIso={nextResetIso}
        editionLabel={`#${today.puzzleNumber}`}
      />

      {/* FAQ */}
      <section id="answers-faq" className="scroll-mt-24">
        <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
          7 Little Words answers FAQ
        </h2>
        <p className="mt-1.5 text-[15px] text-[#515F57] mb-4">
          How this hub uses dates, edition numbers, update times, and verified
          sheets — including {today.displayDate} (#{today.puzzleNumber}).
        </p>
        <ExpandableFaqAccordion items={hubFaqs} initialVisible={5} />
      </section>

      <AnswersInterlinkStrip currentPath={PAGE_PATH} />

      {/* Existing day navigation — kept */}
      <nav
        aria-label="Puzzle day navigation"
        className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DCE5DF]"
      >
        {previous ? (
          <Link
            href={`/answers/${previous.slug}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#17231D] hover:text-[#176B4D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Previous: {previous.displayDate} #{previous.puzzleNumber}
          </Link>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-5">
          <Link
            href="/answers"
            className="text-[14px] font-medium text-[#176B4D] hover:underline"
          >
            Browse archive
          </Link>
          <Link
            href="/clue-finder"
            className="inline-flex items-center gap-1 text-[14px] font-medium text-[#17231D] hover:text-[#176B4D] transition-colors"
          >
            Clue Finder
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {next && (
          <Link
            href={`/answers/${next.slug}`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#17231D] hover:text-[#176B4D] transition-colors"
          >
            Next: {next.displayDate} #{next.puzzleNumber}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
