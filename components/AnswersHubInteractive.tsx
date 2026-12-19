'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, ChevronDown, Search } from 'lucide-react';
import DailyAnswerBoard from '@/components/DailyAnswerBoard';
import DayAnswerOpenList from '@/components/DayAnswerOpenList';
import {
  formatAnswersForTitle,
  formatPuzzleUpdatedLabel,
} from '@/lib/answers-hub';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export interface HubPuzzleSet {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
}

export default function AnswersHubInteractive({
  puzzleSets,
  todayDate,
}: {
  puzzleSets: HubPuzzleSet[];
  todayDate: string;
}) {
  const [selectedDate, setSelectedDate] = useState(todayDate);
  const [dateInput, setDateInput] = useState(todayDate);
  const [setIdx, setSetIdx] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const setsForDate = useMemo(
    () => puzzleSets.filter((s) => s.puzzle.date === selectedDate),
    [puzzleSets, selectedDate]
  );

  const active = setsForDate[setIdx] ?? setsForDate[0] ?? null;
  const todaySet = puzzleSets.find((s) => s.puzzle.date === todayDate);
  const rail = puzzleSets.slice(0, 5);

  const availableDates = useMemo(
    () => new Set(puzzleSets.map((s) => s.puzzle.date)),
    [puzzleSets]
  );

  const selectDate = (date: string) => {
    if (!availableDates.has(date)) {
      setFeedback(`No published answers for ${date} yet.`);
      return;
    }
    setFeedback(null);
    setSelectedDate(date);
    setDateInput(date);
    setSetIdx(0);
    document.getElementById('todays-answers')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    selectDate(dateInput);
  };

  const statusPuzzle = active?.puzzle ?? todaySet?.puzzle ?? null;
  const updatedLabel = statusPuzzle
    ? formatPuzzleUpdatedLabel(statusPuzzle)
    : null;

  return (
    <div className="space-y-8">
      {/* Edition + date + updated time (Minute Cryptic–style status strip) */}
      {statusPuzzle && updatedLabel && (
        <div className="rounded-2xl border border-[#CFE4D8] bg-[#E9F5EF] px-5 py-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center h-8 px-3 rounded-full bg-[#176B4D] text-white text-[13px] font-semibold">
            Edition #{statusPuzzle.puzzleNumber}
          </span>
          <span className="font-editorial text-[18px] font-bold text-[#14201A]">
            {statusPuzzle.displayDate}
          </span>
          <span className="text-[#B7C0BA]" aria-hidden="true">
            ·
          </span>
          <span className="text-[13px] font-medium text-[#515F57] tabular-nums">
            {updatedLabel}
          </span>
        </div>
      )}

      {/* Date finder — same forest/paper style as the rest of the hub */}
      <form
        onSubmit={handleFind}
        className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-5"
      >
        <label
          htmlFor="answers-hub-date"
          className="block font-editorial text-[19px] font-bold text-[#14201A]"
        >
          Find answers by date
        </label>
        <p className="mt-1 text-[13px] text-[#515F57]">
          Select a puzzle date. Each published day has an edition number (#) that
          updates as new verified sheets go live.
        </p>
        <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Calendar
              className="w-4 h-4 text-[#176B4D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="answers-hub-date"
              type="date"
              value={dateInput}
              onChange={(e) => {
                setDateInput(e.target.value);
                setFeedback(null);
              }}
              className="w-full h-11 pl-10 pr-3 rounded-xl bg-white border border-[#C9C6B8] text-[14px] text-[#14201A] focus:border-[#176B4D] outline-none font-mono tabular-nums"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-xl tile-forest text-[14px] font-semibold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Find Answers
          </button>
        </div>
        {active && (
          <p className="mt-3 text-[13px] text-[#515F57]">
            Showing{' '}
            <span className="font-semibold text-[#14201A]">
              {active.puzzle.displayDate}
            </span>
            <span className="mx-1.5 text-[#B7C0BA]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono font-bold text-[#176B4D] tabular-nums">
              #{active.puzzle.puzzleNumber}
            </span>
            <span className="mx-1.5 text-[#B7C0BA]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">
              {formatPuzzleUpdatedLabel(active.puzzle)}
            </span>
          </p>
        )}
        {feedback && (
          <p className="mt-2 text-[13px] text-[#8A5A00]" role="status">
            {feedback}
          </p>
        )}
      </form>

      {/* Date rail — Today #N / recent days / archive */}
      <div>
        <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#176B4D] mb-2.5">
          Date rail
        </p>
        <div className="flex flex-wrap gap-2">
          {rail.map((set, i) => {
            const isToday = set.puzzle.date === todayDate;
            const activeChip = set.puzzle.date === selectedDate;
            const label = isToday
              ? `Today #${set.puzzle.puzzleNumber}`
              : i === 1
                ? `Yesterday #${set.puzzle.puzzleNumber}`
                : `${shortDate(set.puzzle.date)} #${set.puzzle.puzzleNumber}`;
            return (
              <button
                key={set.puzzle.slug}
                type="button"
                onClick={() => selectDate(set.puzzle.date)}
                className={`h-9 px-3.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                  activeChip
                    ? 'bg-[#176B4D] text-white'
                    : 'bg-white border border-[#D4D1C4] text-[#14201A] hover:border-[#176B4D]'
                }`}
              >
                {label}
              </button>
            );
          })}
          <Link
            href="/answers"
            className="inline-flex items-center h-9 px-3.5 rounded-full bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#14201A] hover:border-[#176B4D]"
          >
            Archive
          </Link>
        </div>
        {todaySet && (
          <p className="mt-2.5 text-[12px] text-[#515F57]">
            Latest published sheet:{' '}
            <span className="font-semibold text-[#14201A]">
              {todaySet.puzzle.displayDate}
            </span>{' '}
            · edition{' '}
            <span className="font-mono font-bold text-[#176B4D] tabular-nums">
              #{todaySet.puzzle.puzzleNumber}
            </span>
          </p>
        )}
      </div>

      {/* Today's answers — site A date labeling + open list + reveal */}
      <section id="todays-answers" className="scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#176B4D]">
              Today&apos;s answers
            </p>
            <h2 className="mt-1 font-editorial text-[28px] sm:text-[32px] font-bold tracking-tight text-[#14201A]">
              {active
                ? formatAnswersForTitle(active.puzzle.date)
                : "Today's 7 Little Words Answers"}
            </h2>
            {active && (
              <p className="mt-1.5 text-[15px] text-[#515F57]">
                {active.puzzle.displayDate}
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                Edition{' '}
                <span className="font-mono font-semibold text-[#103F2E] tabular-nums">
                  #{active.puzzle.puzzleNumber}
                </span>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                Open list + spoiler-safe reveal for this date.
              </p>
            )}
          </div>
          {active && (
            <Link
              href={`/answers/${active.puzzle.slug}`}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#176B4D] hover:underline"
            >
              Full day page
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {setsForDate.length > 1 && (
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Puzzle sets for this date"
          >
            {setsForDate.map((set, idx) => {
              const on = idx === setIdx;
              return (
                <button
                  key={set.puzzle.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setSetIdx(idx)}
                  className={`h-10 px-4 rounded-xl text-[13px] font-semibold cursor-pointer transition-colors ${
                    on
                      ? 'bg-[#103F2E] text-white'
                      : 'bg-white border border-[#D4D1C4] text-[#14201A] hover:border-[#176B4D]'
                  }`}
                >
                  Puzzle {set.puzzle.setIndex ?? idx + 1}
                </button>
              );
            })}
          </div>
        )}

        {setsForDate.length === 1 && active && (
          <p className="text-[13px] font-semibold text-[#103F2E]">
            Puzzle {active.puzzle.setIndex ?? 1}
            <span className="mx-1.5 font-normal text-[#515F57]">·</span>
            <span className="font-normal text-[#515F57]">
              {active.clues.length} clues
            </span>
          </p>
        )}

        {!active ? (
          <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-6 text-[14px] text-[#515F57]">
            No verified puzzle answers are published for this date yet.
          </div>
        ) : (
          <>
            {/* Jump-to-clue — anchors + clue detail pages (site B) */}
            <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E7E4D8] flex flex-wrap items-center justify-between gap-2 bg-[#F6F5F0]">
                <p className="text-[13px] font-semibold text-[#14201A]">
                  Jump to a clue
                </p>
                <p className="text-[12px] text-[#515F57]">
                  <span className="font-mono font-bold text-[#103F2E] tabular-nums">
                    {active.clues.length}
                  </span>{' '}
                  clues · edition #{active.puzzle.puzzleNumber}
                </p>
              </div>
              <ol className="divide-y divide-[#EAE7DC]">
                {active.clues.map((clue, index) => (
                  <li
                    key={clue.slug}
                    className="flex flex-wrap items-center gap-2 px-5 py-3.5 hover:bg-[#FAF8F2] transition-colors"
                  >
                    <a
                      href={`#hub-clue-${index + 1}`}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="font-mono text-[13px] font-bold text-[#176B4D] tabular-nums w-7 shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 font-editorial text-[17px] font-bold text-[#14201A] truncate">
                        {clue.clue}
                      </span>
                      <span className="hidden sm:inline font-mono text-[12px] font-semibold text-[#515F57] tabular-nums shrink-0">
                        {clue.letterCount} ltrs
                      </span>
                      <ChevronDown
                        className="w-4 h-4 text-[#8A9890] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                    <Link
                      href={`/clues/${clue.slug}`}
                      className="text-[12px] font-semibold text-[#176B4D] hover:underline whitespace-nowrap"
                    >
                      Clue page →
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            {/* Site A open tiles = answer list */}
            <DayAnswerOpenList clues={active.clues} />

            <div>
              <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
                Spoiler-safe reveal board
              </h3>
              <p className="mt-1 mb-3 text-[13px] text-[#515F57]">
                Prefer to hide answers until you tap? Use the board below.
              </p>
              <DailyAnswerBoard
                clues={active.clues}
                isReferenceSet={active.puzzle.isReferenceSet}
              />
            </div>
          </>
        )}
      </section>

      {/* Archive-style recent dates (site A) */}
      <section id="hub-recent-dates" className="scroll-mt-24 space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
              Recent answer dates
            </h2>
            <p className="mt-1 text-[14px] text-[#515F57]">
              Browse previous published sheets — same feed style as the archive.
            </p>
          </div>
          <Link
            href="/answers"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#176B4D] hover:underline"
          >
            Full archive &amp; calendar
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow divide-y divide-[#EAE7DC] overflow-hidden">
          {puzzleSets.slice(0, 6).map((set) => (
            <li key={set.puzzle.slug}>
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <button
                  type="button"
                  onClick={() => selectDate(set.puzzle.date)}
                  className="text-left min-w-0 cursor-pointer"
                >
                  <p className="font-editorial text-[17px] font-bold text-[#14201A] hover:text-[#176B4D] transition-colors">
                    7 Little Words Answers for {slashDate(set.puzzle.date)}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#515F57]">
                    Edition{' '}
                    <span className="font-mono font-semibold text-[#103F2E] tabular-nums">
                      #{set.puzzle.puzzleNumber}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {set.clues.length} clues
                  </p>
                </button>
                <Link
                  href={`/answers/${set.puzzle.slug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#176B4D] hover:underline shrink-0"
                >
                  View answers
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function shortDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function slashDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}
