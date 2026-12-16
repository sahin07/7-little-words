'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, ArrowUpRight } from 'lucide-react';
import type { ClueWithMeta } from '@/lib/types';

export default function PopularClueCard({
  clue,
  defaultRevealed = false,
}: {
  clue: ClueWithMeta;
  defaultRevealed?: boolean;
}) {
  const [revealed, setRevealed] = useState(defaultRevealed);

  return (
    <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-5 flex flex-col justify-between shadow-[0_3px_0_0_#DDDACF] hover:border-[#176B4D] hover:-translate-y-0.5 transition-all">
      <div>
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#515F57]">
          <span className="truncate">{clue.categoryLabel}</span>
          <span className="font-mono font-semibold text-[#103F2E] tabular-nums shrink-0">
            {clue.letterCount}L
          </span>
        </div>

        <h3 className="mt-2.5 font-editorial text-[20px] font-bold text-[#14201A] leading-snug">
          <Link
            href={`/clues/${clue.slug}`}
            className="hover:text-[#176B4D] transition-colors"
          >
            {clue.clue}
          </Link>
        </h3>

        {clue.alternateAnswers.length > 0 && (
          <p className="mt-1 text-[12px] text-[#515F57]">
            Includes {clue.alternateAnswers.length}{' '}
            {clue.alternateAnswers.length === 1 ? 'alternate answer' : 'alternate answers'}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3">
        {/* Clickable physical tile strip */}
        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          aria-expanded={revealed}
          className="w-full text-left cursor-pointer"
        >
          {revealed ? (
            <div className="flex flex-wrap items-center gap-1.5 min-h-[42px]">
              {clue.tileGroups.map((chunk, i) => (
                <span
                  key={`${chunk}-${i}`}
                  className="px-2.5 py-1.5 rounded-lg tile-chunk font-mono text-[13px] font-bold tracking-[0.1em]"
                >
                  {chunk}
                </span>
              ))}
            </div>
          ) : (
            <div className="h-[42px] px-3.5 rounded-xl tile-hidden flex items-center justify-between gap-2 font-mono text-[12px] font-semibold tracking-[0.1em] transition-all">
              <span>TAP TO REVEAL</span>
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>
          )}
        </button>

        <div className="pt-2.5 border-t border-[#EAE7DC] flex items-center justify-between text-[13px]">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="text-[#515F57] hover:text-[#14201A] font-medium cursor-pointer"
          >
            {revealed ? 'Hide answer' : 'Show tiles'}
          </button>
          <Link
            href={`/clues/${clue.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[#103F2E] hover:text-[#176B4D] hover:underline"
          >
            Full note
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
