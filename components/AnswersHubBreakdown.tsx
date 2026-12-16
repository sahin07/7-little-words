import Link from 'next/link';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export default function AnswersHubBreakdown({
  puzzle,
  clues,
}: {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
}) {
  return (
    <section id="clue-breakdown" className="scroll-mt-24">
      <h2 className="font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
        Every clue in edition #{puzzle.puzzleNumber}
      </h2>
      <p className="mt-1.5 text-[15px] text-[#515F57] mb-4">
        {puzzle.displayDate} · {clues.length} clues with letter counts. Open a
        row for the full explanation page.
      </p>

      <div className="overflow-x-auto rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow">
        <table className="w-full min-w-[520px] text-left text-[13px]">
          <thead className="bg-[#F6F5F0] border-b border-[#E7E4D8] text-[#515F57]">
            <tr>
              <th className="px-4 py-3 font-semibold w-12">#</th>
              <th className="px-4 py-3 font-semibold">Clue</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Letters</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Page</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAE7DC]">
            {clues.map((clue, index) => (
              <tr key={clue.slug} className="hover:bg-[#FAF8F2]">
                <td className="px-4 py-3 font-mono font-bold text-[#176B4D] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </td>
                <td className="px-4 py-3 font-medium text-[#14201A]">
                  <a
                    href={`#hub-clue-${index + 1}`}
                    className="hover:text-[#176B4D] transition-colors"
                  >
                    {clue.clue}
                  </a>
                </td>
                <td className="px-4 py-3 font-mono font-semibold text-[#103F2E] tabular-nums">
                  {clue.letterCount}
                </td>
                <td className="px-4 py-3 text-[#515F57]">{clue.categoryLabel}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/clues/${clue.slug}`}
                    className="font-semibold text-[#176B4D] hover:underline whitespace-nowrap"
                  >
                    Full note →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
