'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export default function TodayPuzzlePreview({
  puzzle,
  clues,
  previousSlug,
  nextSlug,
}: {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
  previousSlug: string | null;
  nextSlug: string | null;
}) {
  const [revealed, setRevealed] = useState<string[]>([]);
  const allRevealed = clues.length > 0 && revealed.length === clues.length;

  const toggleOne = (slug: string) => {
    setRevealed((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleAll = () => {
    setRevealed(allRevealed ? [] : clues.map((c) => c.slug));
  };

  return (
    <div className="bg-[#FFFDF7] rounded-2xl border border-[#D4D1C4] sheet-shadow overflow-hidden">
      {/* Bold newspaper-puzzle masthead header */}
      <div className="bg-[#103F2E] text-white px-6 sm:px-8 py-6 border-b-4 border-[#F4C44E] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <p className="text-[12px] font-semibold tracking-wide text-[#F4C44E]">
            {puzzle.puzzleLabel}
            <span className="mx-2 text-white/40" aria-hidden="true">·</span>
            <span className="text-[#D7EAE0] font-normal">{puzzle.statusHeadline}</span>
          </p>
          <h3 className="mt-1.5 font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-white leading-tight">
            {puzzle.displayDate}
          </h3>
          <p className="mt-1.5 text-[14px] text-[#D7EAE0] max-w-[60ch]">
            {puzzle.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-xl tile-ivory text-[13px] font-semibold whitespace-nowrap cursor-pointer"
          >
            {allRevealed ? (
              <>
                <EyeOff className="w-4 h-4" aria-hidden="true" />
                Hide all
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                Reveal all {clues.length}
              </>
            )}
          </button>

          <Link
            href="/7-little-words-answers-today"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl tile-amber text-[14px] font-bold whitespace-nowrap"
          >
            Full Daily Sheet
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* 7-clue interactive ledger */}
      <ol className="divide-y divide-[#E7E4D8]">
        {clues.map((clue, idx) => {
          const isOpen = revealed.includes(clue.slug);
          return (
            <li
              key={clue.slug}
              className="px-5 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[#F9F7F1] transition-colors"
            >
              <div className="flex items-baseline gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#EDEBE2] font-mono text-[12px] font-bold text-[#103F2E] tabular-nums shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <Link
                    href={`/clues/${clue.slug}`}
                    className="font-editorial text-[19px] font-semibold text-[#14201A] hover:text-[#176B4D] transition-colors"
                  >
                    {clue.clue}
                  </Link>
                  <p className="text-[12px] text-[#515F57]">
                    <span className="tabular-nums font-mono">{clue.letterCount} letters</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{clue.categoryLabel}</span>
                    {clue.alternateAnswers.length > 0 && (
                      <>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>+{clue.alternateAnswers.length} alt</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pl-10 md:pl-0 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleOne(clue.slug)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 cursor-pointer group"
                >
                  {isOpen ? (
                    <span className="flex flex-wrap items-center gap-1.5">
                      {clue.tileGroups.map((chunk, i) => (
                        <span
                          key={`${chunk}-${i}`}
                          className="px-2.5 py-1.5 rounded-lg tile-chunk font-mono text-[13px] font-bold tracking-[0.1em]"
                        >
                          {chunk}
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 h-9 px-4 rounded-lg tile-hidden font-mono text-[12px] font-semibold tracking-[0.12em] transition-all">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Tap to reveal
                    </span>
                  )}
                </button>

                <Link
                  href={`/clues/${clue.slug}`}
                  aria-label={`Read explanation for ${clue.clue}`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D7D4C7] bg-white text-[#515F57] hover:text-[#103F2E] hover:border-[#176B4D] transition-colors shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Bottom Prev/Next navigation bar */}
      <div className="px-6 sm:px-8 py-4 bg-[#F1EFE7] border-t border-[#DEDCD2] flex flex-wrap items-center justify-between gap-4 text-[14px] font-semibold">
        {previousSlug ? (
          <Link
            href={`/answers/${previousSlug}`}
            className="inline-flex items-center gap-1.5 text-[#14201A] hover:text-[#176B4D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Previous puzzle
          </Link>
        ) : (
          <span className="text-[#8A887C]">Previous puzzle</span>
        )}

        <Link
          href="/answers"
          className="text-[#176B4D] hover:underline"
        >
          Browse archive
        </Link>

        {nextSlug ? (
          <Link
            href={`/answers/${nextSlug}`}
            className="inline-flex items-center gap-1.5 text-[#14201A] hover:text-[#176B4D] transition-colors"
          >
            Next puzzle
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="text-[#8A887C]">Next puzzle &rarr;</span>
        )}
      </div>
    </div>
  );
}
