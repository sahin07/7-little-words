import Link from 'next/link';
import type { ClueWithMeta } from '@/lib/types';

/** Site A style: TILE CHUNKS = ANSWER for day / category answer lists. */
export default function DayAnswerOpenList({
  clues,
  title,
  showCategory = true,
  id = 'day-answers',
}: {
  clues: ClueWithMeta[];
  title?: string;
  showCategory?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden"
    >
      <div className="px-5 sm:px-6 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8] flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
          {title ?? `All ${clues.length} answers`}
        </h2>
        <p className="text-[12px] text-[#515F57]">
          Tile groups = full word · open list
        </p>
      </div>

      <ol className="px-5 sm:px-6 py-5 space-y-4">
        {clues.map((clue, index) => (
          <li key={clue.slug} id={`${id}-${index + 1}`} className="scroll-mt-24">
            <p className="text-[16px] sm:text-[17px] leading-snug text-[#3D2A2A]">
              <span className="font-mono text-[14px] font-bold text-[#176B4D] tabular-nums mr-2">
                {index + 1}.
              </span>
              <span className="font-mono font-semibold tracking-[0.08em]">
                {clue.tileGroups.join(' ')}
              </span>
              <span className="mx-2.5 text-[#8A9890]">=</span>
              <Link
                href={`/clues/${clue.slug}`}
                className="font-bold italic underline underline-offset-2 decoration-[#C9C6B8] hover:text-[#176B4D] hover:decoration-[#176B4D] transition-colors"
              >
                {clue.answer}
              </Link>
              <span className="ml-2 font-mono text-[12px] font-semibold text-[#515F57] tabular-nums not-italic no-underline">
                ({clue.letterCount} letters)
              </span>
            </p>
            <p className="mt-1 ml-7 text-[13px] text-[#515F57]">
              <Link
                href={`/clues/${clue.slug}`}
                className="hover:text-[#176B4D] transition-colors"
              >
                Clue: {clue.clue}
              </Link>
              {showCategory && (
                <>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  {clue.categoryLabel}
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
