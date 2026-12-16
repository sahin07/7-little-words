'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Delete,
  Lightbulb,
  ListChecks,
  Puzzle,
  RotateCcw,
  Shuffle,
  Trophy,
  X,
  ArrowRight,
} from 'lucide-react';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export interface PlayablePuzzle {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
}

interface BankTile {
  id: string;
  text: string;
  clueSlug: string;
  orderIndex: number;
}

type StoredProgress = Record<string, string[]>;

const STORAGE_KEY = '7lw_play_progress_v1';
const STORAGE_EVENT = '7lw-play-progress-change';

function subscribeProgress(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function getProgressSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '{}';
  } catch {
    return '{}';
  }
}

function getServerProgressSnapshot(): string {
  return '{}';
}

function writeStoredProgress(next: StoredProgress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

function parseProgress(raw: string): StoredProgress {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const result: StoredProgress = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (Array.isArray(val)) {
        result[key] = val.filter((item): item is string => typeof item === 'string');
      }
    }
    return result;
  } catch {
    return {};
  }
}

// Deterministic seeded shuffle so SSR and initial client render always match
function seededShuffle<T>(items: T[], seedStr: string): T[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function buildTilesForPuzzle(puzzleSlug: string, clues: ClueWithMeta[]): BankTile[] {
  const raw: BankTile[] = [];
  clues.forEach((clue) => {
    clue.tileGroups.forEach((group, idx) => {
      raw.push({
        id: `${clue.slug}__${idx}`,
        text: group,
        clueSlug: clue.slug,
        orderIndex: idx,
      });
    });
  });
  return seededShuffle(raw, puzzleSlug);
}

export default function PlayGameBoard({
  puzzles,
  selectorStyle = 'numbered',
}: {
  puzzles: PlayablePuzzle[];
  /** Use subject/pack labels instead of 1–N numbers (classroom packs). */
  selectorStyle?: 'numbered' | 'labeled';
}) {
  const isLabeled = selectorStyle === 'labeled';
  const rawProgress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot
  );
  const progressMap = useMemo(() => parseProgress(rawProgress), [rawProgress]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedTileIds, setSelectedTileIds] = useState<string[]>([]);
  const [focusedClueSlug, setFocusedClueSlug] = useState<string | null>(null);
  const [hintTileId, setHintTileId] = useState<string | null>(null);
  const [shuffleOrders, setShuffleOrders] = useState<Record<string, string[]>>({});
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error' | 'hint' | 'info';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const current = puzzles[activeIndex] ?? puzzles[0];
  const puzzleSlug = current.puzzle.slug;
  const activePackTitle =
    current.puzzle.displayDate ||
    current.puzzle.puzzleLabel ||
    `Puzzle ${activeIndex + 1}`;
  const nextPackLabel = (idx: number) =>
    puzzles[idx]?.puzzle.puzzleLabel || `Puzzle ${idx + 1}`;
  const solvedSlugs = useMemo(
    () => new Set(progressMap[puzzleSlug] ?? []),
    [progressMap, puzzleSlug]
  );

  const baseTiles = useMemo(
    () => buildTilesForPuzzle(puzzleSlug, current.clues),
    [puzzleSlug, current.clues]
  );

  const orderedTiles = useMemo(() => {
    const customOrder = shuffleOrders[puzzleSlug];
    if (!customOrder) return baseTiles;
    const tileById = new Map(baseTiles.map((t) => [t.id, t]));
    const mapped = customOrder
      .map((id) => tileById.get(id))
      .filter((t): t is BankTile => Boolean(t));
    return mapped.length === baseTiles.length ? mapped : baseTiles;
  }, [baseTiles, puzzleSlug, shuffleOrders]);

  const tileMap = useMemo(
    () => new Map(baseTiles.map((t) => [t.id, t])),
    [baseTiles]
  );

  // Determine which tile ids belong to already solved clues
  const lockedTileIds = useMemo(() => {
    const locked = new Set<string>();
    for (const tile of baseTiles) {
      if (solvedSlugs.has(tile.clueSlug)) {
        locked.add(tile.id);
      }
    }
    return locked;
  }, [baseTiles, solvedSlugs]);

  const assembledWord = selectedTileIds
    .map((id) => tileMap.get(id)?.text ?? '')
    .join('');

  const solvedCount = solvedSlugs.size;
  const totalClues = current.clues.length;
  const isAllSolved = totalClues > 0 && solvedCount === totalClues;
  const progressPct = totalClues > 0 ? Math.round((solvedCount / totalClues) * 100) : 0;

  const activeClue =
    current.clues.find((c) => c.slug === focusedClueSlug && !solvedSlugs.has(c.slug)) ??
    current.clues.find((c) => !solvedSlugs.has(c.slug)) ??
    null;

  const switchPuzzle = (idx: number) => {
    setActiveIndex(idx);
    setSelectedTileIds([]);
    setFocusedClueSlug(null);
    setHintTileId(null);
    setFeedback(null);
    setConfirmReset(false);
  };

  const commitSolved = (clue: ClueWithMeta) => {
    const nextSolved = new Set(solvedSlugs);
    nextSolved.add(clue.slug);
    const updated: StoredProgress = {
      ...progressMap,
      [puzzleSlug]: Array.from(nextSolved),
    };
    writeStoredProgress(updated);
    setSelectedTileIds([]);
    setHintTileId(null);
    setFocusedClueSlug(null);
    setConfirmReset(false);
    setFeedback({
      kind: 'success',
      text:
        nextSolved.size === totalClues
          ? `Solved "${clue.answer}" — puzzle complete!`
          : `Solved: ${clue.answer} (${nextSolved.size}/${totalClues})`,
    });
  };

  const handleTileTap = (tile: BankTile) => {
    if (lockedTileIds.has(tile.id)) return;
    setConfirmReset(false);
    if (selectedTileIds.includes(tile.id)) {
      setSelectedTileIds((prev) => prev.filter((id) => id !== tile.id));
      return;
    }

    const nextIds = [...selectedTileIds, tile.id];
    const nextWord = nextIds.map((id) => tileMap.get(id)?.text ?? '').join('');
    setSelectedTileIds(nextIds);
    if (hintTileId === tile.id) setHintTileId(null);

    // Auto-check for an exact match against any remaining unsolved clue
    const match = current.clues.find(
      (c) => !solvedSlugs.has(c.slug) && c.answer === nextWord
    );
    if (match) {
      commitSolved(match);
    } else {
      setFeedback(null);
    }
  };

  const handleRemoveLast = () => {
    setSelectedTileIds((prev) => prev.slice(0, -1));
    setFeedback(null);
  };

  const handleClearTray = () => {
    setSelectedTileIds([]);
    setFeedback(null);
  };

  const handleCheckWord = () => {
    if (!assembledWord) {
      setFeedback({
        kind: 'info',
        text: 'Tap letter tiles to build a word first.',
      });
      return;
    }
    const match = current.clues.find(
      (c) => !solvedSlugs.has(c.slug) && c.answer === assembledWord
    );
    if (match) {
      commitSolved(match);
    } else {
      setFeedback({
        kind: 'error',
        text: `"${assembledWord}" does not match any remaining clue. Try rearranging tiles.`,
      });
    }
  };

  const handleShuffle = () => {
    const ids = orderedTiles.map((t) => t.id);
    const nextOrder = [...ids];
    for (let i = nextOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = nextOrder[i];
      nextOrder[i] = nextOrder[j];
      nextOrder[j] = tmp;
    }
    setShuffleOrders((prev) => ({
      ...prev,
      [puzzleSlug]: nextOrder,
    }));
    setFeedback({ kind: 'info', text: 'Shuffled the letter tiles.' });
  };

  const handleHint = () => {
    if (!activeClue) return;
    setFocusedClueSlug(activeClue.slug);
    const targetTiles = baseTiles
      .filter((t) => t.clueSlug === activeClue.slug)
      .sort((a, b) => a.orderIndex - b.orderIndex);
    const nextNeeded = targetTiles.find((t) => !selectedTileIds.includes(t.id));
    if (!nextNeeded) return;
    setHintTileId(nextNeeded.id);
    setFeedback({
      kind: 'hint',
      text: `Hint for "${activeClue.clue}": look for the glowing "${nextNeeded.text}" tile.`,
    });
  };

  const handleResetClick = () => {
    if (solvedCount === 0) {
      setSelectedTileIds([]);
      setHintTileId(null);
      setFeedback({ kind: 'info', text: 'Cleared your selected tiles.' });
      return;
    }
    if (!confirmReset) {
      setConfirmReset(true);
      setFeedback({
        kind: 'info',
        text: 'Click Reset again to clear solved clues for this puzzle.',
      });
      return;
    }
    const updated: StoredProgress = {
      ...progressMap,
      [puzzleSlug]: [],
    };
    writeStoredProgress(updated);
    setSelectedTileIds([]);
    setHintTileId(null);
    setFocusedClueSlug(null);
    setConfirmReset(false);
    setFeedback({ kind: 'info', text: `Puzzle reset to 0 / ${totalClues}.` });
  };

  const nextUnsolvedIdx = puzzles.findIndex(
    (p, idx) =>
      idx !== activeIndex &&
      (progressMap[p.puzzle.slug]?.length ?? 0) < p.clues.length
  );

  return (
    <div className="space-y-5">
      {/* Select a Puzzle / Subject Pack Switcher Strip */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#14201A]">
            <Puzzle className="w-4.5 h-4.5 text-[#176B4D]" aria-hidden="true" />
            {isLabeled ? 'Select a Pack:' : 'Select a Puzzle:'}
          </span>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={isLabeled ? 'Choose a practice pack' : 'Choose a puzzle sheet'}
          >
            {puzzles.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const itemSolved = progressMap[item.puzzle.slug]?.length ?? 0;
              const isDone = item.clues.length > 0 && itemSolved >= item.clues.length;
              const tabLabel = isLabeled
                ? item.puzzle.puzzleLabel || `Pack ${idx + 1}`
                : String(idx + 1);
              return (
                <button
                  key={item.puzzle.slug}
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${isLabeled ? tabLabel : `Puzzle ${idx + 1}`}${
                    isDone ? ' (completed)' : ''
                  }`}
                  title={isLabeled ? item.puzzle.displayDate || tabLabel : undefined}
                  type="button"
                  onClick={() => switchPuzzle(idx)}
                  className={`relative h-10 min-w-[44px] px-3 rounded-xl text-[13px] sm:text-[14px] font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1 ${
                    isLabeled ? 'font-sans' : 'font-mono'
                  } ${
                    isSelected
                      ? 'bg-[#103F2E] text-white border border-[#0B2E21] shadow-[0_3px_0_0_#0A2A1E]'
                      : isDone
                      ? 'bg-[#E6F4EC] text-[#103F2E] border border-[#BBDAC8] hover:border-[#176B4D]'
                      : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0] hover:bg-white hover:text-[#14201A]'
                  }`}
                >
                  <span>{tabLabel}</span>
                  {isDone && (
                    <Check
                      className={`w-3.5 h-3.5 ${
                        isSelected ? 'text-[#F4C44E]' : 'text-[#176B4D]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[12px] text-[#515F57] font-medium max-w-md sm:text-right">
          {isLabeled ? (
            <>
              <span className="text-[#103F2E] font-semibold">{activePackTitle}</span>
              {' · '}
              Seven-clue practice pack
            </>
          ) : (
            <>
              {current.puzzle.displayDate} ·{' '}
              <span className="text-[#103F2E] font-semibold">
                {current.puzzle.isReferenceSet
                  ? 'Practice set'
                  : current.puzzle.puzzleLabel}
              </span>
            </>
          )}
        </p>
      </div>

      {/* Main 2-column Board */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-4 sm:p-6 sheet-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: 7 Clues Ledger */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#D7D9CF] bg-white">
            <div className="px-5 py-3.5 bg-[#103F2E] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ListChecks className="w-4.5 h-4.5 text-[#F4C44E]" aria-hidden="true" />
                <h2 className="font-editorial text-[18px] sm:text-[20px] font-bold tracking-tight text-white">
                  {isLabeled ? activePackTitle : `Puzzle ${activeIndex + 1}`}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[12px] font-bold tabular-nums">
                {totalClues} Clues
              </span>
            </div>

            <ol className="divide-y divide-[#EAE7DC]">
              {current.clues.map((clue, idx) => {
                const isSolved = solvedSlugs.has(clue.slug);
                const isFocused = activeClue?.slug === clue.slug && !isSolved;

                return (
                  <li key={clue.slug}>
                    <button
                      type="button"
                      disabled={isSolved}
                      onClick={() => {
                        setFocusedClueSlug(clue.slug);
                        setHintTileId(null);
                      }}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                        isSolved
                          ? 'bg-[#E9F5EE]/75 cursor-default'
                          : isFocused
                          ? 'bg-[#FCF3D4]/55 border-l-4 border-l-[#F4C44E] cursor-pointer'
                          : idx % 2 === 1
                          ? 'bg-[#F8FAF8] hover:bg-[#F1F6F3] cursor-pointer'
                          : 'bg-white hover:bg-[#F1F6F3] cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-mono text-[12px] font-bold shrink-0 mt-0.5 ${
                            isSolved
                              ? 'bg-[#176B4D] text-white'
                              : isFocused
                              ? 'bg-[#F4C44E] text-[#14201A]'
                              : 'bg-[#E6F4EC] text-[#103F2E]'
                          }`}
                        >
                          {isSolved ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            idx + 1
                          )}
                        </span>

                        <div className="min-w-0">
                          <p
                            className={`text-[15px] font-medium leading-snug ${
                              isSolved
                                ? 'line-through text-[#516359]'
                                : 'text-[#14201A]'
                            }`}
                          >
                            {clue.clue}
                          </p>
                          {isSolved && (
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px]">
                              <span className="font-mono font-bold tracking-[0.1em] text-[#103F2E]">
                                {clue.answer}
                              </span>
                              <Link
                                href={`/clues/${clue.slug}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-[#176B4D] font-semibold hover:underline"
                              >
                                Note &rarr;
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>

                      <span className="font-mono text-[12px] font-semibold text-[#176B4D] tabular-nums whitespace-nowrap shrink-0">
                        {clue.letterCount} letters
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Panel: Live Word Tray + 4-Col Tile Bank + Controls */}
          <div className="lg:col-span-6 space-y-4">
            {/* Live Word-Building Input Tray */}
            <div className="rounded-2xl bg-[#F4F2EA] border border-[#DDDAD0] p-3.5">
              <div className="flex items-center justify-between text-[12px] text-[#515F57] mb-2">
                <span className="truncate pr-2">
                  {activeClue ? (
                    <>
                      Target:{' '}
                      <strong className="text-[#14201A]">
                        {activeClue.clue}
                      </strong>
                    </>
                  ) : (
                    <strong className="text-[#103F2E]">All {totalClues} clues solved!</strong>
                  )}
                </span>
                <span className="font-mono font-bold tabular-nums text-[#103F2E] shrink-0">
                  {assembledWord.length}
                  {activeClue ? ` / ${activeClue.letterCount}` : ''} letters
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 min-h-[52px] px-3 py-2 rounded-xl bg-white border border-[#D4D1C4] flex flex-wrap items-center gap-1.5">
                  {selectedTileIds.length === 0 ? (
                    <span className="text-[14px] text-[#838C86]">
                      Tap tiles below to build an answer...
                    </span>
                  ) : (
                    selectedTileIds.map((id) => {
                      const tile = tileMap.get(id);
                      if (!tile) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleTileTap(tile)}
                          className="px-2.5 py-1 rounded-lg tile-amber font-mono text-[14px] font-bold tracking-[0.08em] cursor-pointer"
                          aria-label={`Remove tile ${tile.text}`}
                        >
                          {tile.text}
                        </button>
                      );
                    })
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleRemoveLast}
                  disabled={selectedTileIds.length === 0}
                  aria-label="Remove last tile"
                  className="w-11 h-[52px] rounded-xl tile-ivory inline-flex items-center justify-center disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <Delete className="w-4.5 h-4.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleClearTray}
                  disabled={selectedTileIds.length === 0}
                  aria-label="Clear word tray"
                  className="w-11 h-[52px] rounded-xl tile-ivory inline-flex items-center justify-center disabled:opacity-40 cursor-pointer shrink-0"
                >
                  <X className="w-4.5 h-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 min-h-[28px]">
                <div className="text-[12px] font-medium" aria-live="polite">
                  {feedback ? (
                    <span
                      className={
                        feedback.kind === 'success'
                          ? 'text-[#103F2E] font-semibold'
                          : feedback.kind === 'error'
                          ? 'text-[#8C3712] font-semibold'
                          : feedback.kind === 'hint'
                          ? 'text-[#8A5A00] font-semibold'
                          : 'text-[#515F57]'
                      }
                    >
                      {feedback.text}
                    </span>
                  ) : (
                    <span className="text-[#6B766F]">
                      Matches auto-check as soon as a word is complete.
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCheckWord}
                  disabled={selectedTileIds.length === 0}
                  className="px-3.5 py-1.5 rounded-lg tile-forest text-[12px] font-bold disabled:opacity-40 cursor-pointer shrink-0"
                >
                  Check
                </button>
              </div>
            </div>

            {/* 4-Column Tactile Letter-Group Tile Bank */}
            <div className="rounded-2xl bg-[#F4F2EA] border border-[#DDDAD0] p-3.5 sm:p-4">
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {orderedTiles.map((tile) => {
                  const isLocked = lockedTileIds.has(tile.id);
                  const isSelected = selectedTileIds.includes(tile.id);
                  const isHint = hintTileId === tile.id;

                  return (
                    <motion.button
                      key={tile.id}
                      layout
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleTileTap(tile)}
                      className={`h-14 sm:h-[62px] rounded-xl font-mono text-[15px] sm:text-[18px] font-bold tracking-[0.1em] transition-all flex items-center justify-center ${
                        isLocked
                          ? 'bg-[#E5E3DA] text-[#ABA79A] border border-transparent shadow-none opacity-45 cursor-default line-through'
                          : isSelected
                          ? 'bg-[#103F2E] text-[#F4C44E] border border-[#0B2E21] shadow-none translate-y-[2px] cursor-pointer'
                          : isHint
                          ? 'tile-amber ring-2 ring-[#103F2E] ring-offset-2 ring-offset-[#F4F2EA] cursor-pointer'
                          : 'bg-[#F5E8C8] hover:bg-[#F9EFD7] text-[#1D241F] border border-[#D8C7A0] shadow-[0_3px_0_0_#C9B487] active:translate-y-[2px] active:shadow-[0_1px_0_0_#C9B487] cursor-pointer'
                      }`}
                    >
                      {tile.text}
                    </motion.button>
                  );
                })}
              </div>

              {/* Shuffle / Hint / Reset action row */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="h-11 rounded-xl bg-white border border-[#D4D1C4] text-[13px] sm:text-[14px] font-semibold text-[#14201A] hover:border-[#103F2E] inline-flex items-center justify-center gap-1.5 shadow-[0_2px_0_0_#DDDAD0] active:translate-y-[1px] cursor-pointer"
                >
                  <Shuffle className="w-4 h-4 text-[#103F2E]" aria-hidden="true" />
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={handleHint}
                  disabled={isAllSolved}
                  className="h-11 rounded-xl bg-white border border-[#D4D1C4] text-[13px] sm:text-[14px] font-semibold text-[#14201A] hover:border-[#103F2E] disabled:opacity-45 inline-flex items-center justify-center gap-1.5 shadow-[0_2px_0_0_#DDDAD0] active:translate-y-[1px] cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4 text-[#C48B14]" aria-hidden="true" />
                  Hint
                </button>
                <button
                  type="button"
                  onClick={handleResetClick}
                  className={`h-11 rounded-xl border text-[13px] sm:text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-[0_2px_0_0_#DDDAD0] active:translate-y-[1px] cursor-pointer ${
                    confirmReset
                      ? 'bg-[#FEF3E8] border-[#E6A979] text-[#8C3712]'
                      : 'bg-white border-[#D4D1C4] text-[#14201A] hover:border-[#103F2E]'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  {confirmReset ? 'Confirm?' : 'Reset'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress Strip */}
        <div className="mt-5 px-5 py-3.5 rounded-2xl bg-[#E6F4EC] border border-[#C6E1D2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[14px] font-semibold text-[#103F2E]">
            <Trophy className="w-5 h-5 text-[#D9A426] shrink-0" aria-hidden="true" />
            <span>
              {isAllSolved
                ? isLabeled
                  ? `${activePackTitle} complete! All ${totalClues} clues are solved.`
                  : `Puzzle complete! All ${totalClues} clues are solved.`
                : `Complete all ${totalClues} clues to finish the ${
                    isLabeled ? 'practice pack' : 'puzzle'
                  }!`}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:w-64">
            <div className="flex-1 h-2.5 rounded-full bg-white/80 overflow-hidden border border-[#C6E1D2]">
              <div
                className="h-full rounded-full bg-[#176B4D] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-[13px] font-bold text-[#103F2E] tabular-nums shrink-0">
              {solvedCount} / {totalClues}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {isAllSolved && nextUnsolvedIdx !== -1 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mt-4 px-5 py-4 rounded-2xl bg-[#103F2E] text-white flex flex-wrap items-center justify-between gap-3"
            >
              <p className="text-[14px] font-medium">
                Ready for another {isLabeled ? 'practice pack' : 'round'}? Try{' '}
                <strong className="text-[#F4C44E]">
                  {isLabeled
                    ? nextPackLabel(nextUnsolvedIdx)
                    : `Puzzle ${nextUnsolvedIdx + 1}`}
                </strong>{' '}
                next.
              </p>
              <button
                type="button"
                onClick={() => switchPuzzle(nextUnsolvedIdx)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl tile-amber text-[13px] font-bold cursor-pointer"
              >
                {isLabeled
                  ? `Play ${nextPackLabel(nextUnsolvedIdx)}`
                  : `Play Puzzle ${nextUnsolvedIdx + 1}`}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
