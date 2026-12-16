'use client';

import { useState } from 'react';
import { RotateCcw, Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

interface MiniPuzzle {
  slug: string;
  clue: string;
  category: string;
  answer: string;
  tiles: string[];
  scrambledOrder: number[];
}

const MINI_PUZZLES: MiniPuzzle[] = [
  {
    slug: 'swiss-cheese-plant',
    clue: 'Swiss cheese plant',
    category: 'Plants & Nature',
    answer: 'MONSTERA',
    tiles: ['MON', 'STE', 'RA'],
    scrambledOrder: [1, 2, 0],
  },
  {
    slug: 'turkish-strait',
    clue: 'Turkish strait',
    category: 'Geography & Places',
    answer: 'BOSPORUS',
    tiles: ['BOS', 'PO', 'RUS'],
    scrambledOrder: [2, 0, 1],
  },
  {
    slug: 'helmet-plume',
    clue: 'Helmet plume',
    category: 'Objects & Equipment',
    answer: 'PANACHE',
    tiles: ['PAN', 'AC', 'HE'],
    scrambledOrder: [1, 0, 2],
  },
];

export default function HeroTilePuzzle() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([0]);

  const current = MINI_PUZZLES[puzzleIdx];
  const assembled = selected.map((tileIndex) => current.tiles[tileIndex]).join('');
  const isSolved = assembled === current.answer;
  const isFull = selected.length === current.tiles.length;

  const switchPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setSelected([]);
  };

  const toggleTile = (tileIndex: number) => {
    setSelected((prev) => {
      if (prev.includes(tileIndex)) {
        return prev.filter((i) => i !== tileIndex);
      }
      if (prev.length >= current.tiles.length) return prev;
      return [...prev, tileIndex];
    });
  };

  return (
    <div className="bg-[#FFFDF7] rounded-2xl border-2 border-[#0A2A1E]/15 shadow-[0_6px_0_0_#0A2A1E,0_24px_48px_-16px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col justify-between h-full">
      {/* Mini board header */}
      <div className="px-5 py-3 bg-[#EDEBE2] border-b border-[#D7D4C7] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {MINI_PUZZLES.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => switchPuzzle(idx)}
              className={`px-3 py-1 text-[12px] font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                idx === puzzleIdx
                  ? 'tile-forest'
                  : 'text-[#515F57] hover:bg-white/70 hover:text-[#14201A]'
              }`}
            >
              Clue {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSelected([])}
          aria-label="Clear placed tiles"
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#515F57] hover:text-[#103F2E] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Interactive tray */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[12px] font-medium text-[#515F57]">
            <span>{current.category}</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{current.answer.length} letters</span>
          </p>

          <p className="mt-1.5 font-editorial text-[26px] font-bold tracking-tight text-[#14201A] leading-tight">
            &ldquo;{current.clue}&rdquo;
          </p>

          {/* Answer slot tray */}
          <div
            className="mt-5 p-3.5 rounded-xl bg-[#F2F0E8] border border-dashed border-[#C7C3B3] flex flex-wrap items-center gap-2.5 min-h-[76px]"
            aria-live="polite"
          >
            {current.tiles.map((_, slotIdx) => {
              const tileIdx = selected[slotIdx];
              const text = tileIdx !== undefined ? current.tiles[tileIdx] : null;
              return (
                <motion.button
                  key={slotIdx}
                  layout
                  type="button"
                  disabled={tileIdx === undefined}
                  onClick={() => tileIdx !== undefined && toggleTile(tileIdx)}
                  className={`h-12 min-w-[82px] px-4 rounded-xl font-mono text-[16px] font-bold tracking-[0.14em] transition-all flex items-center justify-center ${
                    text
                      ? isSolved
                        ? 'tile-forest cursor-pointer'
                        : 'tile-amber cursor-pointer'
                      : 'bg-[#FFFDF7]/60 text-[#9A9687] border border-dashed border-[#C7C3B3]'
                  }`}
                  aria-label={text ? `Remove tile ${text}` : `Empty slot ${slotIdx + 1}`}
                >
                  {text ?? '___'}
                </motion.button>
              );
            })}
          </div>

          {/* Available scrambled wooden/ivory letter-group tiles */}
          <div className="mt-5">
            <p className="text-[12px] font-medium text-[#515F57] mb-2.5">
              Tap letter tiles to build the answer:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {current.scrambledOrder.map((tileIdx) => {
                const label = current.tiles[tileIdx];
                const used = selected.includes(tileIdx);
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toggleTile(tileIdx)}
                    className={`h-12 min-w-[78px] px-5 rounded-xl font-mono text-[15px] font-bold tracking-[0.14em] transition-all cursor-pointer ${
                      used
                        ? 'bg-[#EAE7DC] text-[#A29E8F] border border-[#DBD8CB] shadow-none translate-y-[2px]'
                        : 'tile-ivory'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom feedback row */}
        <div className="mt-6 pt-4 border-t border-[#EAE7DC] flex items-center justify-between gap-3 text-[13px]">
          {isSolved ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#176B4D]">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              Solved: {current.answer}
            </span>
          ) : isFull ? (
            <span className="text-[#9A6300] font-semibold">
              Try swapping the tile order
            </span>
          ) : (
            <span className="text-[#515F57]">
              <span className="font-mono font-semibold text-[#14201A] tabular-nums">
                {current.tiles.length - selected.length}
              </span>{' '}
              {current.tiles.length - selected.length === 1 ? 'tile' : 'tiles'} left
            </span>
          )}

          <Link
            href={`/clues/${current.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[#103F2E] hover:text-[#176B4D] hover:underline whitespace-nowrap shrink-0"
          >
            Full note <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
