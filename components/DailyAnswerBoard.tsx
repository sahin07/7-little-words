'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Copy, Check, ArrowUpRight } from 'lucide-react';
import type { ClueWithMeta } from '@/lib/types';

export default function DailyAnswerBoard({
  clues,
  isReferenceSet,
}: {
  clues: ClueWithMeta[];
  isReferenceSet: boolean;
}) {
  const [revealedSlugs, setRevealedSlugs] = useState<string[]>([]);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const allRevealed = clues.length > 0 && revealedSlugs.length === clues.length;

  const toggleOne = (slug: string) => {
    setRevealedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleAll = () => {
    setRevealedSlugs(allRevealed ? [] : clues.map((c) => c.slug));
  };

  const handleCopy = async (slug: string, answer: string) => {
    try {
      await navigator.clipboard.writeText(answer);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug((cur) => (cur === slug ? null : cur)), 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
      <div className="px-5 sm:px-6 py-4 bg-[#103F2E] text-white border-b-4 border-[#F4C44E] flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[#D7EAE0]">
          <span className="font-mono font-bold text-[#F4C44E] tabular-nums">
            {clues.length}
          </span>{' '}
          {isReferenceSet ? 'curated reference clues' : 'clues'}
          <span className="mx-2 text-white/40" aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-white font-semibold">
            {revealedSlugs.length}
          </span>
          /{clues.length} revealed
        </p>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl tile-ivory text-[13px] font-semibold cursor-pointer whitespace-nowrap"
        >
          {allRevealed ? (
            <>
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              Hide all answers
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5 text-[#176B4D]" aria-hidden="true" />
              Reveal all answers
            </>
          )}
        </button>
      </div>

      <ol className="divide-y divide-[#EAE7DC]">
        {clues.map((clue, index) => {
          const isOpen = revealedSlugs.includes(clue.slug);
          const isCopied = copiedSlug === clue.slug;
          return (
            <li
              key={clue.slug}
              id={`hub-clue-${index + 1}`}
              className="scroll-mt-24 px-5 sm:px-6 py-5 hover:bg-[#FAF8F2] transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#EDEBE2] font-mono text-[12px] font-bold text-[#103F2E] tabular-nums shrink-0">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-editorial text-[21px] font-bold text-[#14201A] leading-snug">
                        <Link
                          href={`/clues/${clue.slug}`}
                          className="hover:text-[#176B4D] transition-colors"
                        >
                          {clue.clue}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[12px] text-[#515F57]">
                        <span className="font-mono font-semibold text-[#103F2E] tabular-nums">
                          {clue.letterCount} letters
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <Link
                          href={`/categories/${clue.category}`}
                          className="hover:text-[#176B4D] transition-colors"
                        >
                          {clue.categoryLabel}
                        </Link>
                      </p>
                      {isOpen && (
                        <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57] max-w-[65ch]">
                          {clue.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 md:justify-end shrink-0 pl-10 md:pl-0">
                  {isOpen ? (
                    <>
                      <div className="flex items-center gap-1.5">
                        {clue.tileGroups.map((chunk, i) => (
                          <span
                            key={`${chunk}-${i}`}
                            className="px-2.5 py-1.5 rounded-lg tile-chunk font-mono text-[13px] font-bold tracking-[0.1em]"
                          >
                            {chunk}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(clue.slug, clue.answer)}
                        aria-label={`Copy ${clue.answer}`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D7D4C7] bg-white text-[#515F57] hover:text-[#176B4D] hover:border-[#176B4D] transition-colors cursor-pointer"
                      >
                        {isCopied ? (
                          <Check className="w-4 h-4 text-[#176B4D]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleOne(clue.slug)}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg tile-hidden font-mono text-[12px] font-semibold tracking-[0.1em] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      TAP TO REVEAL
                    </button>
                  )}

                  {isOpen && (
                    <button
                      type="button"
                      onClick={() => toggleOne(clue.slug)}
                      className="h-9 px-3.5 rounded-lg border border-[#D7D4C7] bg-white text-[13px] font-medium text-[#14201A] hover:bg-[#F6F5F0] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Hide
                    </button>
                  )}

                  <Link
                    href={`/clues/${clue.slug}`}
                    aria-label={`View full explanation for ${clue.clue}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D7D4C7] bg-white text-[#515F57] hover:text-[#176B4D] hover:border-[#176B4D] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
