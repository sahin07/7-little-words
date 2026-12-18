import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ExtraGameMeta, ExtraPuzzleRecord } from '@/lib/extras';
import { extraDatePath } from '@/lib/extras';

export default function ExtrasGameCards({
  rows,
  dated = false,
}: {
  rows: Array<{ game: ExtraGameMeta; puzzle: ExtraPuzzleRecord }>;
  dated?: boolean;
}) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {rows.map(({ game, puzzle }) => {
        const href = dated ? extraDatePath(game, puzzle.slug) : game.path;
        const preview =
          puzzle.answer ??
          puzzle.words?.slice(0, 3).join(' · ') ??
          puzzle.groups?.[0]?.answers.slice(0, 3).join(' · ') ??
          puzzle.displayDate;
        return (
          <li key={game.id}>
            <Link
              href={href}
              className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-5 sheet-shadow hover:border-[#176B4D] transition-colors"
            >
              <div>
                <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                  {game.tagline}
                </p>
                <h3 className="mt-1 font-editorial text-[22px] font-bold text-[#14201A]">
                  {game.name}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                  {game.description}
                </p>
                <p className="mt-3 font-mono text-[13px] font-semibold tracking-[0.04em] text-[#103F2E]">
                  {preview}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#176B4D]">
                View {puzzle.displayDate.replace(/^[^,]+,\s*/, '')} answers
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
