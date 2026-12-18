import Link from 'next/link';
import { Play } from 'lucide-react';
import { BRAIN_PUZZLE_MODES, brainPuzzlePath } from '@/lib/brain-puzzles';
import { PLAY_MODES } from '@/lib/play-modes';

export default function RelatedPuzzleStrip({
  currentSlug,
  heading = 'Related puzzles',
  includeWordPuzzles = false,
}: {
  currentSlug?: string;
  heading?: string;
  includeWordPuzzles?: boolean;
}) {
  const brain = BRAIN_PUZZLE_MODES.filter((mode) => mode.slug !== currentSlug).map(
    (mode) => ({
      href: brainPuzzlePath(mode.slug),
      title: mode.title,
      detail: mode.countLabel,
    })
  );
  const words = includeWordPuzzles
    ? PLAY_MODES.filter((mode) => mode.slug !== currentSlug).map((mode) => ({
        href: `/play/${mode.slug}`,
        title: mode.title,
        detail: mode.clueCountLabel,
      }))
    : [];
  const items = [...brain, ...words];

  return (
    <section className="mt-8" aria-label={heading}>
      <div className="flex items-end justify-between gap-3 mb-4">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          {heading}
        </h2>
        <Link
          href="/play"
          className="text-[13px] font-semibold text-[#176B4D] hover:underline whitespace-nowrap"
        >
          All puzzles
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-4 py-3.5 sheet-shadow hover:border-[#176B4D] transition-colors"
          >
            <span>
              <span className="block text-[15px] font-semibold text-[#14201A]">
                {item.title}
              </span>
              <span className="mt-0.5 block text-[12px] text-[#515F57]">{item.detail}</span>
            </span>
            <span className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#F4C44E] px-3 text-[13px] font-bold text-[#14201A]">
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              Play
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
