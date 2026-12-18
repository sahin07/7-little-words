'use client';

import { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import type { SudokuPuzzle } from '@/lib/brain-puzzles';

function cloneGrid(grid: number[][]): number[][] {
  return grid.map((row) => [...row]);
}

export default function SudokuBoard({ puzzles }: { puzzles: SudokuPuzzle[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const puzzle = puzzles[activeIdx] ?? puzzles[0];
  const [grid, setGrid] = useState<number[][]>(() => cloneGrid(puzzle.puzzle));
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const given = useMemo(
    () => puzzle.puzzle.map((row) => row.map((value) => value !== 0)),
    [puzzle]
  );

  function loadPuzzle(index: number) {
    const next = puzzles[index] ?? puzzles[0];
    setActiveIdx(index);
    setGrid(cloneGrid(next.puzzle));
    setSelected(null);
    setMessage(null);
    setShowErrors(false);
  }

  function place(value: number) {
    if (!selected) return;
    const { r, c } = selected;
    if (given[r][c]) return;
    setGrid((current) => {
      const next = cloneGrid(current);
      next[r][c] = value;
      return next;
    });
    setMessage(null);
    setShowErrors(false);
  }

  function check() {
    const wrong = grid.some((row, r) =>
      row.some((value, c) => value !== 0 && value !== puzzle.solution[r][c])
    );
    const complete = grid.every((row, r) =>
      row.every((value, c) => value === puzzle.solution[r][c])
    );
    setShowErrors(true);
    if (complete) setMessage('Solved. Every row, column, and box is correct.');
    else if (wrong) setMessage('Some filled cells do not match the solution.');
    else setMessage('Filled cells are correct so far. Keep going.');
  }

  function hint() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (!given[r][c] && grid[r][c] !== puzzle.solution[r][c]) {
          setGrid((current) => {
            const next = cloneGrid(current);
            next[r][c] = puzzle.solution[r][c];
            return next;
          });
          setSelected({ r, c });
          setMessage(`Hint: row ${r + 1}, column ${c + 1} is ${puzzle.solution[r][c]}.`);
          return;
        }
      }
    }
    setMessage('The grid is already complete.');
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-bold text-[#14201A] mr-1">Select a grid</span>
          {puzzles.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => loadPuzzle(index)}
              className={`h-10 min-w-[44px] px-3 rounded-xl font-mono text-[14px] font-bold cursor-pointer ${
                index === activeIdx
                  ? 'bg-[#103F2E] text-white border border-[#0B2E21]'
                  : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0] hover:bg-white'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <p className="text-[13px] font-medium text-[#515F57]">{puzzle.subtitle}</p>
      </div>

      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-4 sm:p-7 sheet-shadow">
        <div className="mx-auto w-full max-w-[396px] bg-[#14201A] p-1.5 rounded-2xl">
          <div className="grid grid-cols-9 gap-px bg-[#14201A]">
            {grid.map((row, r) =>
              row.map((value, c) => {
                const locked = given[r][c];
                const active = selected?.r === r && selected?.c === c;
                const wrong =
                  showErrors && value !== 0 && value !== puzzle.solution[r][c];
                const thickRight = c === 2 || c === 5;
                const thickBottom = r === 2 || r === 5;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => setSelected({ r, c })}
                    className={`aspect-square text-[16px] sm:text-[20px] font-bold font-mono cursor-pointer ${
                      thickRight ? 'mr-[2px]' : ''
                    } ${thickBottom ? 'mb-[2px]' : ''} ${
                      active
                        ? 'bg-[#F4C44E] text-[#14201A]'
                        : wrong
                          ? 'bg-[#FBEDEA] text-[#7A2E1F]'
                          : locked
                            ? 'bg-[#E6F4EC] text-[#103F2E]'
                            : 'bg-[#FFFDF7] text-[#14201A]'
                    }`}
                    aria-label={`Row ${r + 1} column ${c + 1}`}
                  >
                    {value || ''}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="mt-4 mx-auto grid max-w-[396px] grid-cols-9 gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => place(value)}
              className="h-10 rounded-lg tile-ivory font-mono text-[15px] font-bold cursor-pointer"
            >
              {value}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={check}
            className="h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold cursor-pointer"
          >
            Check
          </button>
          <button
            type="button"
            onClick={hint}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            Hint
          </button>
          <button
            type="button"
            onClick={() => place(0)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold cursor-pointer"
          >
            Clear cell
          </button>
          <button
            type="button"
            onClick={() => loadPuzzle(activeIdx)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset
          </button>
        </div>
        {message && (
          <p className="mt-3 text-center text-[14px] text-[#324039]">{message}</p>
        )}
      </div>
    </div>
  );
}
