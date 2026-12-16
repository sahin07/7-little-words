import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Grid3X3,
  Layers,
  LayoutGrid,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PLAY_MODES, type PlayModeMeta } from '@/lib/play-modes';

const MODE_ICONS: Record<PlayModeMeta['iconKey'], typeof LayoutGrid> = {
  grid7: LayoutGrid,
  grid5: Layers,
  grid4: Sparkles,
  crossword: Grid3X3,
  vocab: BookOpen,
  classroom: GraduationCap,
  district: MapPin,
};

function ModeCard({ mode }: { mode: PlayModeMeta }) {
  const Icon = MODE_ICONS[mode.iconKey];
  return (
    <Link
      href={`/play/${mode.slug}`}
      className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow hover:border-[#176B4D] transition-all flex flex-col justify-between"
    >
      <div>
        <div
          className={`relative h-36 px-5 flex flex-col items-center justify-center gap-3 overflow-hidden border-b border-[#DFDDD2]/60 ${mode.accentBg}`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <span
            className={`relative z-10 text-[10px] font-bold tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-black/15 ${mode.accentText}`}
          >
            {mode.badgeText}
          </span>
          <div className="relative z-10 flex items-center gap-2">
            <span className="tile-wood min-w-[44px] px-2 h-11 rounded-xl -rotate-6 flex items-center justify-center font-editorial text-[18px] font-bold transition-transform group-hover:rotate-0">
              {mode.previewTiles[0]}
            </span>
            <span className="tile-ivory w-12 h-11 rounded-xl rotate-3 flex items-center justify-center font-mono text-[14px] font-bold transition-transform group-hover:scale-105">
              <Icon className="w-5 h-5 text-[#103F2E]" aria-hidden="true" />
            </span>
            <span className="tile-ivory min-w-[44px] px-2 h-11 rounded-xl -rotate-3 flex items-center justify-center font-mono text-[13px] font-bold text-[#14201A] transition-transform group-hover:rotate-0">
              {mode.previewTiles[2]}
            </span>
          </div>
        </div>

        <div className="p-5">
          <p className="font-mono text-[11px] font-bold text-[#176B4D] uppercase tracking-wider">
            {mode.clueCountLabel}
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
          {mode.ctaLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function PuzzleModeCards({ limit }: { limit?: number }) {
  const modes = limit ? PLAY_MODES.slice(0, limit) : PLAY_MODES;

  // Render a balanced 2x2 flagship grid + 3-column specialty row when showing all 7 modes
  if (modes.length === 7) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {modes.slice(0, 4).map((mode) => (
            <ModeCard key={mode.slug} mode={mode} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modes.slice(4).map((mode) => (
            <ModeCard key={mode.slug} mode={mode} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {modes.map((mode) => (
        <ModeCard key={mode.slug} mode={mode} />
      ))}
    </div>
  );
}
