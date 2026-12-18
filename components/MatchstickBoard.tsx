'use client';

import { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import {
  MATCH_SEGMENT_IDS,
  MATCH_SEGMENTS,
  digitFromSegments,
  equationIsTrue,
  type MatchstickPuzzle,
} from '@/lib/brain-puzzles';

type Glyph = { kind: 'digit'; segs: string[] } | { kind: 'op'; ch: string };

function boardFromStart(start: string): Glyph[] {
  return start.split('').map((ch) =>
    ch in MATCH_SEGMENTS
      ? { kind: 'digit', segs: [...MATCH_SEGMENTS[ch]] }
      : { kind: 'op', ch }
  );
}

function boardText(board: Glyph[]): string | null {
  const chars = board.map((glyph) =>
    glyph.kind === 'digit' ? digitFromSegments(glyph.segs) : glyph.ch
  );
  if (chars.some((ch) => ch == null)) return null;
  return chars.join('');
}

function stickCount(board: Glyph[]): number {
  return board.reduce(
    (sum, glyph) => sum + (glyph.kind === 'digit' ? glyph.segs.length : 0),
    0
  );
}

const SEG_BOX: Record<string, { x: number; y: number; w: number; h: number }> = {
  a: { x: 10, y: 4, w: 28, h: 6 },
  b: { x: 38, y: 10, w: 6, h: 26 },
  c: { x: 38, y: 42, w: 6, h: 26 },
  d: { x: 10, y: 68, w: 28, h: 6 },
  e: { x: 4, y: 42, w: 6, h: 26 },
  f: { x: 4, y: 10, w: 6, h: 26 },
  g: { x: 10, y: 36, w: 28, h: 6 },
};

export default function MatchstickBoard({
  puzzles,
}: {
  puzzles: MatchstickPuzzle[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const puzzle = puzzles[activeIdx] ?? puzzles[0];
  const startBoard = useMemo(() => boardFromStart(puzzle.start), [puzzle.start]);
  const [board, setBoard] = useState<Glyph[]>(() => boardFromStart(puzzle.start));
  const [picked, setPicked] = useState<{ glyph: number; seg: string } | null>(null);
  const [moves, setMoves] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  function load(index: number) {
    const next = puzzles[index] ?? puzzles[0];
    setActiveIdx(index);
    setBoard(boardFromStart(next.start));
    setPicked(null);
    setMoves(0);
    setMessage(null);
    setShowHint(false);
  }

  function clickSeg(glyphIndex: number, seg: string) {
    const glyph = board[glyphIndex];
    if (!glyph || glyph.kind !== 'digit') return;
    const lit = glyph.segs.includes(seg);

    if (!picked) {
      if (!lit) return;
      setPicked({ glyph: glyphIndex, seg });
      setMessage('Matchstick picked up. Tap an empty slot to place it.');
      return;
    }

    if (picked.glyph === glyphIndex && picked.seg === seg) {
      setPicked(null);
      setMessage(null);
      return;
    }

    if (lit) {
      setPicked({ glyph: glyphIndex, seg });
      return;
    }

    const next = board.map((item) =>
      item.kind === 'digit' ? { ...item, segs: [...item.segs] } : item
    );
    const from = next[picked.glyph];
    const to = next[glyphIndex];
    if (from.kind !== 'digit' || to.kind !== 'digit') return;
    from.segs = from.segs.filter((item) => item !== picked.seg);
    to.segs.push(seg);
    const nextMoves = moves + 1;
    setBoard(next);
    setPicked(null);
    setMoves(nextMoves);

    const text = boardText(next);
    if (nextMoves === 1 && text && equationIsTrue(text) && stickCount(next) === stickCount(startBoard)) {
      setMessage(`Solved. ${text.replace('x', '×')} is true.`);
    } else if (!text) {
      setMessage('That shape is not a digit. Reset or move the stick again.');
    } else if (nextMoves > 1) {
      setMessage('This puzzle uses one move. Reset to try a different stick.');
    } else {
      setMessage(`${text.replace('x', '×')} is not true yet.`);
    }
  }

  const current = boardText(board);

  return (
    <div className="space-y-5">
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center gap-2">
        <span className="text-[14px] font-bold text-[#14201A] mr-1">Select an equation</span>
        {puzzles.map((item, index) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => load(index)}
            className={`h-10 min-w-[44px] px-3 rounded-xl font-mono text-[14px] font-bold cursor-pointer ${
              index === activeIdx
                ? 'bg-[#103F2E] text-white border border-[#0B2E21]'
                : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0]'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-7 sheet-shadow">
        <p className="text-[15px] text-[#324039] leading-relaxed">
          Move exactly one matchstick so the equation is true. Tap a lit stick, then tap an empty slot.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {board.map((glyph, glyphIndex) =>
            glyph.kind === 'op' ? (
              <span
                key={`${glyph.ch}-${glyphIndex}`}
                className="font-editorial text-[32px] font-bold text-[#103F2E] px-1"
              >
                {glyph.ch === 'x' ? '×' : glyph.ch}
              </span>
            ) : (
              <svg
                key={`digit-${glyphIndex}`}
                viewBox="0 0 48 78"
                className="w-12 h-[78px] sm:w-14 sm:h-[90px]"
                role="img"
                aria-label={`Digit ${glyphIndex + 1}`}
              >
                {MATCH_SEGMENT_IDS.map((seg) => {
                  const box = SEG_BOX[seg];
                  const lit = glyph.segs.includes(seg);
                  const selected = picked?.glyph === glyphIndex && picked.seg === seg;
                  return (
                    <rect
                      key={seg}
                      x={box.x}
                      y={box.y}
                      width={box.w}
                      height={box.h}
                      rx={3}
                      fill={selected ? '#C2410C' : lit ? '#C9852A' : '#E7E1D2'}
                      stroke={lit || selected ? '#8A5A12' : '#D4D1C4'}
                      className="cursor-pointer"
                      onClick={() => clickSeg(glyphIndex, seg)}
                    />
                  );
                })}
              </svg>
            )
          )}
        </div>
        <p className="mt-4 text-center font-mono text-[14px] text-[#515F57]">
          {current ? current.replace('x', '×') : 'Incomplete digits'} · moves {moves}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            Hint
          </button>
          <button
            type="button"
            onClick={() => load(activeIdx)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset
          </button>
        </div>
        {showHint && (
          <p className="mt-3 text-center text-[14px] text-[#324039]">{puzzle.hint}</p>
        )}
        {message && (
          <p className="mt-2 text-center text-[14px] font-medium text-[#103F2E]">{message}</p>
        )}
      </div>
    </div>
  );
}
