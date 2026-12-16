import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export default function ArchiveDayTeaser({
  puzzle,
  clues,
}: {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
}) {
  const teasers = clues.slice(0, 3);
  const dateLabel = formatSlashDate(puzzle.date);

  return (
    <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
      <div className="px-5 sm:px-6 py-5">
        <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#176B4D]">
          Edition #{puzzle.puzzleNumber}
          <span className="mx-1.5 text-[#B7C0BA] font-normal normal-case tracking-normal">
            ·
          </span>
          <span className="font-normal normal-case tracking-normal text-[#515F57]">
            {puzzle.clueSlugs.length} clues
          </span>
          {puzzle.isReferenceSet && (
            <>
              <span className="mx-1.5 text-[#B7C0BA] font-normal normal-case tracking-normal">
                ·
              </span>
              <span className="font-normal normal-case tracking-normal text-[#8A5A00]">
                Editorial reference
              </span>
            </>
          )}
        </p>

        <h2 className="mt-1.5 font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
          <Link
            href={`/answers/${puzzle.slug}`}
            className="hover:text-[#176B4D] transition-colors"
          >
            7 Little Words Answers for {dateLabel}
          </Link>
        </h2>

        <p className="mt-1.5 text-[14px] text-[#515F57] max-w-[65ch]">
          {puzzle.displayDate}
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          {puzzle.statusHeadline}
        </p>

        <ol className="mt-4 space-y-2.5">
          {teasers.map((clue, index) => (
            <li
              key={clue.slug}
              className="text-[15px] leading-snug text-[#3D2A2A]"
            >
              <span className="font-mono text-[13px] font-bold text-[#176B4D] tabular-nums mr-2">
                {index + 1}.
              </span>
              <span className="font-mono font-semibold tracking-[0.06em]">
                {clue.tileGroups.join(' ')}
              </span>
              <span className="mx-2 text-[#8A9890]">=</span>
              <Link
                href={`/clues/${clue.slug}`}
                className="font-semibold italic underline underline-offset-2 decoration-[#C9C6B8] hover:text-[#176B4D] hover:decoration-[#176B4D] transition-colors"
              >
                {clue.answer}
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href={`/answers/${puzzle.slug}`}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold"
          >
            Continue reading
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/answers/${puzzle.slug}`}
            className="text-[13px] font-medium text-[#515F57] hover:text-[#176B4D] transition-colors"
          >
            View all {puzzle.clueSlugs.length} answers →
          </Link>
        </div>
      </div>
    </article>
  );
}

function formatSlashDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}
