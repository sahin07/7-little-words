import Link from 'next/link';
import type { ClueWithMeta } from '@/lib/types';

/** Optional featured-word note under the open answer list (site A pattern). */
export default function DayFeaturedWord({ clue }: { clue: ClueWithMeta }) {
  return (
    <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
      <div className="px-5 sm:px-6 py-3.5 bg-[#103F2E] text-white border-b-2 border-[#F4C44E]">
        <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#CFE6DA]">
          Featured word
        </p>
        <h2 className="mt-1 font-editorial text-[24px] font-bold tracking-tight">
          {clue.answer}
        </h2>
        <p className="mt-1 text-[13px] text-[#D8EAE0]">
          From clue “{clue.clue}” · {clue.letterCount} letters · {clue.categoryLabel}
        </p>
      </div>
      <div className="px-5 sm:px-6 py-5 space-y-3">
        <p className="font-mono text-[14px] font-semibold tracking-[0.1em] text-[#103F2E]">
          {clue.tileGroups.join('  ·  ')}
        </p>
        <p className="text-[15px] leading-relaxed text-[#14201A] max-w-[65ch]">
          {clue.explanation}
        </p>
        {clue.wordOriginNote && (
          <p className="text-[14px] leading-relaxed text-[#515F57] max-w-[65ch]">
            {clue.wordOriginNote}
          </p>
        )}
        <Link
          href={`/clues/${clue.slug}`}
          className="inline-flex text-[13px] font-semibold text-[#176B4D] hover:underline"
        >
          Open full clue page →
        </Link>
      </div>
    </section>
  );
}
