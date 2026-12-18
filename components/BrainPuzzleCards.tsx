import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAIN_PUZZLE_MODES, brainPuzzlePath } from '@/lib/brain-puzzles';

export default function BrainPuzzleCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {BRAIN_PUZZLE_MODES.map((mode) => (
        <Link
          key={mode.slug}
          href={brainPuzzlePath(mode.slug)}
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow hover:border-[#176B4D] transition-all flex flex-col justify-between"
        >
          <div>
            <div
              className={`relative h-32 px-5 flex flex-col items-center justify-center gap-3 overflow-hidden border-b border-[#DFDDD2]/60 ${mode.accentBg}`}
            >
              <span
                className={`relative z-10 text-[10px] font-bold tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-black/15 ${mode.accentText}`}
              >
                {mode.badgeText}
              </span>
              <div className="relative z-10 flex items-center gap-2">
                {mode.previewTiles.map((tile, index) => (
                  <span
                    key={`${tile}-${index}`}
                    className={`tile-wood min-w-[44px] px-2 h-11 rounded-xl flex items-center justify-center font-editorial text-[18px] font-bold ${
                      index === 0 ? '-rotate-6' : index === 1 ? 'rotate-3' : '-rotate-2'
                    }`}
                  >
                    {tile}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5">
              <p className="font-mono text-[11px] font-bold text-[#176B4D] uppercase tracking-wider">
                {mode.countLabel}
              </p>
              <h3 className="mt-1 font-editorial text-[23px] font-bold text-[#14201A] group-hover:text-[#176B4D] transition-colors leading-snug">
                {mode.title}
              </h3>
              <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
                {mode.description}
              </p>
            </div>
          </div>
          <div className="px-5 pb-5">
            <span className="w-full h-11 rounded-xl border-2 border-[#103F2E] text-[#103F2E] group-hover:bg-[#103F2E] group-hover:text-[#F4C44E] text-[14px] font-bold transition-colors inline-flex items-center justify-center gap-1.5">
              Play
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
