'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const FLOATING_ROWS = [
  [
    { letter: 'W', rotate: -10, offset: 'translate-y-1' },
    { letter: 'O', rotate: 8, offset: '-translate-y-1' },
  ],
  [
    { letter: 'R', rotate: -12, offset: 'translate-y-2' },
    { letter: 'D', rotate: 4, offset: '-translate-y-1' },
    { letter: 'S', rotate: 11, offset: 'translate-y-1' },
  ],
  [
    { letter: 'E', rotate: -6, offset: 'translate-y-0' },
    { letter: 'A', rotate: 9, offset: '-translate-y-1' },
  ],
];

export default function HeroWordTiles() {
  return (
    <div className="relative flex items-center justify-center min-h-[290px] sm:min-h-[340px] select-none">
      {/* Soft sage botanical halo behind tiles */}
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#BFE2CA]/65 blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-2 right-6 sm:right-12 w-24 h-24 rounded-full bg-[#92C9A8]/55"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-4 sm:left-10 w-20 h-20 rounded-full bg-[#F4C44E]/30"
      />
      <div
        aria-hidden="true"
        className="absolute top-10 left-8 w-3.5 h-3.5 rounded-full bg-[#F4C44E]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-8 w-4 h-4 rounded-full bg-[#176B4D]/25"
      />

      {/* Tilted tactile wooden tile cluster */}
      <Link
        href="/play"
        aria-label="Play 7 Little Words interactive puzzle"
        className="group relative z-10 flex flex-col items-center gap-3 sm:gap-3.5 py-4 focus-visible:outline-offset-8 rounded-3xl"
      >
        {FLOATING_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex items-center gap-3 sm:gap-4">
            {row.map((tile, colIdx) => (
              <motion.span
                key={tile.letter}
                initial={{ opacity: 0, scale: 0.9, rotate: tile.rotate }}
                animate={{ opacity: 1, scale: 1, rotate: tile.rotate }}
                whileHover={{ scale: 1.08, rotate: 0 }}
                transition={{
                  duration: 0.35,
                  delay: rowIdx * 0.06 + colIdx * 0.04,
                }}
                className={`tile-wood w-[62px] h-[62px] sm:w-[74px] sm:h-[74px] rounded-2xl flex items-center justify-center font-editorial text-[30px] sm:text-[36px] font-bold leading-none transition-transform ${tile.offset}`}
              >
                {tile.letter}
              </motion.span>
            ))}
          </div>
        ))}

        <span className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#103F2E] text-[#F4C44E] text-[12px] font-bold shadow-md group-hover:bg-[#176B4D] transition-colors">
          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          Try interactive board
        </span>
      </Link>
    </div>
  );
}
