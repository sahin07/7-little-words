'use client';

import { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  Check,
  Grid3X3,
  Lightbulb,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import type { MiniCrosswordPuzzle, CrosswordWord } from '@/lib/play-modes';

type CellMap = Record<string, string>;
type StoredCrosswords = Record<string, CellMap>;

const STORAGE_KEY = '7lw_mini_crosswords_v1';
const STORAGE_EVENT = '7lw-crossword-change';

function subscribe(cb: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', cb);
  window.addEventListener(STORAGE_EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(STORAGE_EVENT, cb);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '{}';
  } catch {
    return '{}';
  }
}

function getServerSnapshot(): string {
  return '{}';
}

function saveStore(next: StoredCrosswords) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function parseStore(raw: string): StoredCrosswords {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as StoredCrosswords;
  } catch {
    return {};
  }
}

function cellKey(r: number, c: number) {
  return `${r},${c}`;
}

function getWordCells(word: CrosswordWord): Array<{ r: number; c: number; ch: string }> {
  return word.answer.split('').map((ch, i) => ({
    r: word.direction === 'across' ? word.row : word.row + i,
    c: word.direction === 'across' ? word.col + i : word.col,
    ch,
  }));
}

export default function MiniCrosswordBoard({
  puzzles,
}: {
  puzzles: MiniCrosswordPuzzle[];
}) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const store = useMemo(() => parseStore(raw), [raw]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedWordId, setSelectedWordId] = useState<string>('1a');
  const [focusedCell, setFocusedCell] = useState<string>('0,0');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const puzzle = puzzles[activeIdx] ?? puzzles[0];
  const entries = useMemo(() => store[puzzle.slug] ?? {}, [store, puzzle.slug]);

  const { solutionMap, numberMap } = useMemo(() => {
    const sol = new Map<string, string>();
    const nums = new Map<string, number>();
    for (const w of puzzle.words) {
      const startKey = cellKey(w.row, w.col);
      if (!nums.has(startKey)) nums.set(startKey, w.number);
      for (const cell of getWordCells(w)) {
        sol.set(cellKey(cell.r, cell.c), cell.ch);
      }
    }
    return { solutionMap: sol, numberMap: nums };
  }, [puzzle]);

  const activeWord =
    puzzle.words.find((w) => w.id === selectedWordId) ?? puzzle.words[0];

  const activeWordCells = useMemo(
    () => new Set(getWordCells(activeWord).map((c) => cellKey(c.r, c.c))),
    [activeWord]
  );

  const solvedWordIds = useMemo(() => {
    const set = new Set<string>();
    for (const w of puzzle.words) {
      const ok = getWordCells(w).every(
        (c) => (entries[cellKey(c.r, c.c)] ?? '').toUpperCase() === c.ch
      );
      if (ok) set.add(w.id);
    }
    return set;
  }, [puzzle.words, entries]);

  const allSolved = solvedWordIds.size === puzzle.words.length;
  const pct = Math.round((solvedWordIds.size / puzzle.words.length) * 100);

  const updateCell = (key: string, value: string) => {
    const nextEntries: CellMap = { ...entries, [key]: value };
    saveStore({ ...store, [puzzle.slug]: nextEntries });
  };

  const focusKey = (key: string) => {
    setFocusedCell(key);
    inputRefs.current[key]?.focus();
  };

  const handleCellClick = (r: number, c: number) => {
    const key = cellKey(r, c);
    setFocusedCell(key);
    const matches = puzzle.words.filter((w) =>
      getWordCells(w).some((cell) => cell.r === r && cell.c === c)
    );
    if (matches.length === 0) return;
    if (matches.length === 1) {
      setSelectedWordId(matches[0].id);
      return;
    }
    // Toggle between across and down when tapping an intersection
    const currentInMatches = matches.find((m) => m.id === selectedWordId);
    if (currentInMatches) {
      const other = matches.find((m) => m.id !== selectedWordId);
      if (other) setSelectedWordId(other.id);
    } else {
      setSelectedWordId(matches[0].id);
    }
  };

  const moveWithinWord = (r: number, c: number, step: 1 | -1) => {
    const cells = getWordCells(activeWord);
    const idx = cells.findIndex((cell) => cell.r === r && cell.c === c);
    if (idx === -1) return;
    const next = cells[idx + step];
    if (next) focusKey(cellKey(next.r, next.c));
  };

  const handleKeyChange = (r: number, c: number, rawVal: string) => {
    const key = cellKey(r, c);
    const letter = rawVal.toUpperCase().replace(/[^A-Z]/g, '').slice(-1);
    setShowErrors(false);
    setFeedback(null);
    updateCell(key, letter);
    if (letter) {
      moveWithinWord(r, c, 1);
    }
  };

  const handleKeyDown = (
    r: number,
    c: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    const key = cellKey(r, c);
    if (e.key === 'Backspace' && !entries[key]) {
      e.preventDefault();
      moveWithinWord(r, c, -1);
    } else if (e.key === 'ArrowRight') {
      const next = cellKey(r, c + 1);
      if (solutionMap.has(next)) {
        e.preventDefault();
        focusKey(next);
      }
    } else if (e.key === 'ArrowLeft') {
      const next = cellKey(r, c - 1);
      if (solutionMap.has(next)) {
        e.preventDefault();
        focusKey(next);
      }
    } else if (e.key === 'ArrowDown') {
      const next = cellKey(r + 1, c);
      if (solutionMap.has(next)) {
        e.preventDefault();
        focusKey(next);
      }
    } else if (e.key === 'ArrowUp') {
      const next = cellKey(r - 1, c);
      if (solutionMap.has(next)) {
        e.preventDefault();
        focusKey(next);
      }
    }
  };

  const handleHint = () => {
    const cells = getWordCells(activeWord);
    const target =
      cells.find((cell) => (entries[cellKey(cell.r, cell.c)] ?? '') !== cell.ch) ??
      cells[0];
    if (!target) return;
    const key = cellKey(target.r, target.c);
    updateCell(key, target.ch);
    focusKey(key);
    setFeedback(`Revealed letter "${target.ch}" for ${activeWord.number} ${activeWord.direction}.`);
  };

  const handleCheck = () => {
    setShowErrors(true);
    if (allSolved) {
      setFeedback('Every word is right — crossword complete!');
      return;
    }
    const wrongCount = Array.from(solutionMap.entries()).filter(
      ([k, ch]) => entries[k] && entries[k] !== ch
    ).length;
    setFeedback(
      wrongCount > 0
        ? `${wrongCount} letter(s) highlighted in terracotta need another look.`
        : 'All filled letters so far are correct! Keep going.'
    );
  };

  const handleReset = () => {
    saveStore({ ...store, [puzzle.slug]: {} });
    setShowErrors(false);
    setFeedback('Grid cleared.');
    focusKey('0,0');
  };

  const acrossWords = puzzle.words.filter((w) => w.direction === 'across');
  const downWords = puzzle.words.filter((w) => w.direction === 'down');

  return (
    <div className="space-y-5">
      {/* Puzzle selector bar */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#14201A]">
            <Grid3X3 className="w-4.5 h-4.5 text-[#176B4D]" aria-hidden="true" />
            Select a Grid:
          </span>
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Choose a crossword grid">
            {puzzles.map((p, idx) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={`Grid ${idx + 1}`}
                onClick={() => {
                  setActiveIdx(idx);
                  setSelectedWordId('1a');
                  setFocusedCell('0,0');
                  setFeedback(null);
                  setShowErrors(false);
                }}
                className={`h-10 min-w-[44px] px-3 rounded-xl font-mono text-[14px] font-bold transition-all cursor-pointer ${
                  idx === activeIdx
                    ? 'bg-[#103F2E] text-white border border-[#0B2E21] shadow-[0_3px_0_0_#0A2A1E]'
                    : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0] hover:bg-white'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[13px] font-medium text-[#515F57]">{puzzle.subtitle}</p>
      </div>

      {/* Main 2-column grid + clues */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-7 sheet-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Crossword grid */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[340px] bg-[#14201A] p-2.5 rounded-2xl shadow-[0_6px_0_0_#0A2A1E]">
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: puzzle.rows * puzzle.cols }).map((_, flatIdx) => {
                  const r = Math.floor(flatIdx / puzzle.cols);
                  const c = flatIdx % puzzle.cols;
                  const key = cellKey(r, c);
                  const expected = solutionMap.get(key);
                  if (!expected) {
                    return (
                      <div
                        key={key}
                        className="aspect-square rounded-lg bg-[#0D3326]"
                        aria-hidden="true"
                      />
                    );
                  }
                  const val = entries[key] ?? '';
                  const isFocused = focusedCell === key;
                  const isInWord = activeWordCells.has(key);
                  const isWrong = showErrors && val !== '' && val !== expected;

                  return (
                    <div
                      key={key}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                        isFocused
                          ? 'bg-[#F4C44E] border-[#103F2E]'
                          : isWrong
                          ? 'bg-[#FEF3E8] border-[#C2410C]'
                          : isInWord
                          ? 'bg-[#E6F4EC] border-[#176B4D]'
                          : 'bg-[#FFFDF7] border-[#D4D1C4]'
                      }`}
                    >
                      {numberMap.has(key) && (
                        <span className="absolute top-0.5 left-1 font-mono text-[10px] font-bold text-[#515F57] leading-none pointer-events-none">
                          {numberMap.get(key)}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        maxLength={1}
                        aria-label={`Row ${r + 1} Column ${c + 1}`}
                        value={val}
                        onClick={() => handleCellClick(r, c)}
                        onChange={(e) => handleKeyChange(r, c, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(r, c, e)}
                        className="w-full h-full bg-transparent text-center font-mono text-[22px] sm:text-[24px] font-bold text-[#14201A] uppercase outline-none cursor-pointer pt-1"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 w-full max-w-[340px] grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCheck}
                className="h-10 rounded-xl tile-forest text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                Check
              </button>
              <button
                type="button"
                onClick={handleHint}
                className="h-10 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#14201A] hover:border-[#103F2E] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-[#C48B14]" aria-hidden="true" />
                Hint
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="h-10 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#14201A] hover:border-[#103F2E] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset
              </button>
            </div>

            {feedback && (
              <p
                aria-live="polite"
                className="mt-3 text-[13px] font-semibold text-[#103F2E] text-center"
              >
                {feedback}
              </p>
            )}
          </div>

          {/* Across & Down clue panels */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { title: 'Across', words: acrossWords },
              { title: 'Down', words: downWords },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#D7D9CF] bg-white overflow-hidden"
              >
                <div className="px-4 py-2.5 bg-[#103F2E] text-[#F4C44E] font-editorial text-[17px] font-bold">
                  {group.title}
                </div>
                <ul className="divide-y divide-[#EAE7DC]">
                  {group.words.map((w) => {
                    const isActive = activeWord.id === w.id;
                    const isSolved = solvedWordIds.has(w.id);
                    return (
                      <li key={w.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedWordId(w.id);
                            focusKey(cellKey(w.row, w.col));
                          }}
                          className={`w-full text-left px-4 py-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#FCF3D4]/70 border-l-4 border-l-[#F4C44E]'
                              : isSolved
                              ? 'bg-[#E9F5EE]/70'
                              : 'hover:bg-[#F6F5F0]'
                          }`}
                        >
                          <span className="font-mono text-[12px] font-bold text-[#103F2E] mt-0.5 shrink-0">
                            {w.number}.
                          </span>
                          <span
                            className={`text-[14px] leading-snug ${
                              isSolved ? 'line-through text-[#516359]' : 'text-[#14201A]'
                            }`}
                          >
                            {w.clue}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Trophy Progress Strip */}
        <div className="mt-6 px-5 py-3.5 rounded-2xl bg-[#E6F4EC] border border-[#C6E1D2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[14px] font-semibold text-[#103F2E]">
            <Trophy className="w-5 h-5 text-[#D9A426] shrink-0" aria-hidden="true" />
            <span>
              {allSolved
                ? 'Mini crossword complete! Try the next grid.'
                : 'Solve all 6 intersecting clues to complete the grid.'}
            </span>
          </div>
          <div className="flex items-center gap-3 sm:w-56">
            <div className="flex-1 h-2.5 rounded-full bg-white/80 overflow-hidden border border-[#C6E1D2]">
              <div
                className="h-full rounded-full bg-[#176B4D] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-mono text-[13px] font-bold text-[#103F2E] tabular-nums shrink-0">
              {solvedWordIds.size} / {puzzle.words.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
