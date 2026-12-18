import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Lightbulb, Star } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BrainPuzzleCards from '@/components/BrainPuzzleCards';
import PuzzleModeCards from '@/components/PuzzleModeCards';
import { getTodayPuzzle } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: "Today's Word Puzzles Hub — 7, 5 & 4 Little Words + Mini Crosswords",
  description:
    'Play 7 Little Words, 5 Little Words, 4 Little Words, Mini Crosswords, Vocabulary Builder, Classroom Word Puzzles, and District Quiz right in your browser.',
  pathname: '/play',
});

export default function PlayHubPage() {
  const todayPuzzle = getTodayPuzzle();
  const cleanDate = todayPuzzle.displayDate.replace(/^[A-Za-z]+,\s*/, '');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ name: 'Word Puzzles Hub', path: '/play' }]} />

      {/* Deep Forest Section Banner matching screenshot rhythm */}
      <header className="puzzle-grid-forest rounded-2xl border border-[#0B2E21] border-b-4 border-b-[#F4C44E] px-6 sm:px-10 py-8 sm:py-10 mb-8 sheet-shadow text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4C44E] text-[#14201A] font-sans text-[11px] font-bold tracking-[0.08em] uppercase">
              Daily Game Hub &middot; {cleanDate}
            </span>
            <h1 className="mt-3 font-editorial text-[32px] sm:text-[44px] font-bold tracking-tight text-white leading-[1.08]">
              Today&apos;s Word Puzzles
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#D7EAE0] leading-relaxed">
              Choose your puzzle format below—from classic 7-clue tile rounds to quick
              5- and 4-word sprints, Mini Crosswords, classroom packs, District Quiz,
              and brain puzzles such as Sudoku and matchstick equations.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0" aria-hidden="true">
            {['7', '5', '4'].map((num, idx) => (
              <span
                key={num}
                className={`tile-wood w-14 h-14 rounded-2xl flex items-center justify-center font-editorial text-[28px] font-bold ${
                  idx === 0 ? '-rotate-6' : idx === 1 ? 'rotate-3 -translate-y-1' : 'rotate-6'
                }`}
              >
                {num}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Main Puzzle Categories Hub Grid */}
      <PuzzleModeCards />

      <section className="mt-12">
        <div className="mb-5">
          <h2 className="font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
            Brain Puzzles
          </h2>
          <p className="mt-1 text-[15px] text-[#515F57] max-w-[62ch]">
            Math riddles, number puzzles, Sudoku, matchstick puzzles, and logic challenges.
          </p>
        </div>
        <BrainPuzzleCards />
      </section>

      {/* Daily Reference Strip */}
      <section className="mt-10 bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-3.5 max-w-2xl">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E6F4EC] text-[#103F2E] shrink-0 mt-0.5">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-editorial text-[22px] sm:text-[24px] font-bold text-[#14201A]">
              Stuck on a clue from another puzzle?
            </h2>
            <p className="mt-1 text-[14px] sm:text-[15px] text-[#515F57] leading-relaxed">
              Search our curated reference database by clue phrasing, answer length, or
              known letter positions—progress across every game saves right in your browser.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/7-little-words-answers-today"
            className="inline-flex items-center gap-1.5 h-11 px-5 rounded-xl tile-forest text-[14px] font-semibold"
          >
            Today&apos;s Answers
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/clue-finder"
            className="inline-flex items-center h-11 px-5 rounded-xl tile-ivory text-[14px] font-semibold"
          >
            Clue Finder
          </Link>
        </div>
      </section>

      {/* Utility row */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/blog/how-to-solve-7-little-words"
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FCF3D4] text-[#9A6300] mb-3">
            <Lightbulb className="w-5 h-5" aria-hidden="true" />
          </span>
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Solving Tips
          </h3>
          <p className="mt-1 text-[14px] text-[#515F57]">
            Prefix, suffix, and tile-matching habits for faster rounds.
          </p>
        </Link>

        <Link
          href="/answers"
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E6F4EC] text-[#103F2E] mb-3">
            <Calendar className="w-5 h-5" aria-hidden="true" />
          </span>
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Puzzle Archives
          </h3>
          <p className="mt-1 text-[14px] text-[#515F57]">
            Browse past dates, monthly sheets, and clue notes.
          </p>
        </Link>

        <Link
          href="/word-helper"
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FCF3D4] text-[#9A6300] mb-3">
            <Star className="w-5 h-5" aria-hidden="true" />
          </span>
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Word Helper
          </h3>
          <p className="mt-1 text-[14px] text-[#515F57]">
            Filter clues by known letters, length, or synonym.
          </p>
        </Link>
      </section>
    </div>
  );
}
