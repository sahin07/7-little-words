'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Check,
  Lightbulb,
  MapPin,
  RotateCcw,
  Trophy,
  X,
} from 'lucide-react';
import type { DistrictQuizRound } from '@/lib/play-modes';

type RoundAnswers = Record<string, string>;
type StoredDistrictState = Record<string, RoundAnswers>;

const STORAGE_KEY = '7lw_district_quiz_v1';
const STORAGE_EVENT = '7lw-district-quiz-change';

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

function saveStore(next: StoredDistrictState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function parseStore(raw: string): StoredDistrictState {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as StoredDistrictState;
  } catch {
    return {};
  }
}

export default function DistrictQuizBoard({
  rounds,
}: {
  rounds: DistrictQuizRound[];
}) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const store = useMemo(() => parseStore(raw), [raw]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const round = rounds[roundIdx] ?? rounds[0];
  const answers = useMemo(() => store[round.slug] ?? {}, [store, round.slug]);
  const question = round.questions[questionIdx] ?? round.questions[0];

  const picked = answers[question.id] ?? null;
  const isAnswered = picked !== null;
  const isCorrect = picked === question.answer;

  const answeredCount = round.questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = round.questions.filter(
    (q) => answers[q.id] === q.answer
  ).length;
  const roundComplete = answeredCount === round.questions.length;
  const progressPct = Math.round((correctCount / round.questions.length) * 100);

  const switchRound = (idx: number) => {
    setRoundIdx(idx);
    setQuestionIdx(0);
    setShowHint(false);
  };

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    saveStore({
      ...store,
      [round.slug]: {
        ...answers,
        [question.id]: option,
      },
    });
  };

  const handleNext = () => {
    setShowHint(false);
    if (questionIdx < round.questions.length - 1) {
      setQuestionIdx((prev) => prev + 1);
      return;
    }
    // On the last index: finish unanswered questions in this round before leaving
    const unansweredInRound = round.questions.findIndex((q) => !answers[q.id]);
    if (unansweredInRound !== -1) {
      setQuestionIdx(unansweredInRound);
      return;
    }
    const nextIncomplete = rounds.findIndex(
      (r, idx) =>
        idx !== roundIdx &&
        r.questions.some((q) => !(store[r.slug]?.[q.id]))
    );
    if (nextIncomplete !== -1) {
      switchRound(nextIncomplete);
    }
  };

  const handleResetRound = () => {
    saveStore({ ...store, [round.slug]: {} });
    setQuestionIdx(0);
    setShowHint(false);
  };

  return (
    <div className="space-y-5">
      {/* Round selector strip */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[14px] font-bold text-[#14201A]">
            <MapPin className="w-4.5 h-4.5 text-[#176B4D]" aria-hidden="true" />
            Select a Geography Round:
          </span>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Choose a district quiz round"
          >
            {rounds.map((item, idx) => {
              const rAnswers = store[item.slug] ?? {};
              const rDone = item.questions.every((q) => Boolean(rAnswers[q.id]));
              const active = idx === roundIdx;
              const shortLabel =
                idx === 0
                  ? 'Famous'
                  : idx === 1
                  ? 'Civic'
                  : idx === 2
                  ? 'Historic'
                  : 'Arts';
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${item.title}${rDone ? ' (completed)' : ''}`}
                  title={item.title}
                  onClick={() => switchRound(idx)}
                  className={`h-10 min-w-[54px] px-3.5 rounded-xl font-sans text-[13px] sm:text-[14px] font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                    active
                      ? 'bg-[#103F2E] text-white border border-[#0B2E21] shadow-[0_3px_0_0_#0A2A1E]'
                      : rDone
                      ? 'bg-[#E6F4EC] text-[#103F2E] border border-[#BBDAC8]'
                      : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0] hover:bg-white'
                  }`}
                >
                  <span>{shortLabel}</span>
                  {rDone && (
                    <Check
                      className={`w-3.5 h-3.5 ${
                        active ? 'text-[#F4C44E]' : 'text-[#176B4D]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[13px] font-medium text-[#515F57] sm:text-right max-w-md">
          <span className="text-[#103F2E] font-semibold">{round.title}</span>
          {' · '}
          7 city-matching questions
        </p>
      </div>

      {/* Main Quiz Board */}
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow">
        <div className="px-5 sm:px-7 py-4 bg-[#103F2E] text-white flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[12px] font-semibold text-[#CFE6DA]">
              Round {roundIdx + 1} &middot; {round.subtitle}
            </p>
            <h2 className="font-editorial text-[22px] sm:text-[26px] font-bold text-white leading-tight">
              {round.title}
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[12px] font-bold tabular-nums">
            {round.questions.length} Questions
          </span>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {/* Question step pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Jump to question">
              {round.questions.map((q, idx) => {
                const ans = answers[q.id];
                const ok = ans === q.answer;
                const active = idx === questionIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setQuestionIdx(idx);
                      setShowHint(false);
                    }}
                    className={`w-9 h-9 rounded-lg font-mono text-[13px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#103F2E] text-[#F4C44E] ring-2 ring-[#F4C44E]'
                        : ans
                        ? ok
                          ? 'bg-[#E6F4EC] text-[#103F2E] border border-[#BBDAC8]'
                          : 'bg-[#FEF3E8] text-[#8C3712] border border-[#F3C8A4]'
                        : 'bg-[#F3F1E9] text-[#515F57] border border-[#DDDAD0] hover:bg-white'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#14201A] hover:border-[#103F2E] cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-[#C48B14]" aria-hidden="true" />
                {showHint ? 'Hide hint' : 'Hint'}
              </button>
              <button
                type="button"
                onClick={handleResetRound}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#515F57] hover:text-[#14201A] hover:border-[#103F2E] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* Prompt Tile Card */}
          <div className="rounded-2xl bg-[#F4F2EA] border border-[#DDDAD0] p-5 sm:p-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg tile-amber font-mono text-[12px] font-bold tracking-wide uppercase">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {question.district}
            </span>
            <p className="mt-3 font-editorial text-[24px] sm:text-[30px] font-bold text-[#14201A] leading-snug">
              {question.prompt}
            </p>
            {showHint && (
              <p className="mt-3 text-[14px] text-[#365445] bg-[#E6F4EC] border border-[#C6E1D2] rounded-xl px-4 py-2.5">
                <strong className="text-[#103F2E]">Hint:</strong> {question.hint}
              </p>
            )}
          </div>

          {/* 4 tactile answer buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {question.options.map((opt, idx) => {
              const chosen = picked === opt;
              const isAnswer = opt === question.answer;
              let tileClass =
                'bg-white border-[#D4D1C4] text-[#14201A] shadow-[0_3px_0_0_#DDDAD0] hover:border-[#103F2E] hover:bg-[#FAFBF9] cursor-pointer';

              if (isAnswered) {
                if (isAnswer) {
                  tileClass =
                    'bg-[#E6F4EC] border-[#176B4D] text-[#103F2E] shadow-[0_3px_0_0_#9AC6AE] cursor-default';
                } else if (chosen) {
                  tileClass =
                    'bg-[#FEF3E8] border-[#C2410C] text-[#8C3712] shadow-[0_3px_0_0_#E6B287] cursor-default';
                } else {
                  tileClass =
                    'bg-[#F6F5F0] border-[#E0DDD2] text-[#7D8781] opacity-65 cursor-default';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(opt)}
                  className={`min-h-[62px] px-5 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all ${tileClass}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F3F1E9] font-mono text-[13px] font-bold text-[#14201A] shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-editorial text-[19px] font-bold truncate">
                      {opt}
                    </span>
                  </div>
                  {isAnswered && isAnswer && (
                    <Check className="w-5 h-5 text-[#176B4D] shrink-0" aria-hidden="true" />
                  )}
                  {isAnswered && chosen && !isAnswer && (
                    <X className="w-5 h-5 text-[#C2410C] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation + Next */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isCorrect
                    ? 'bg-[#E6F4EC] border-[#BBDAC8] text-[#103F2E]'
                    : 'bg-[#FCF3D4] border-[#EAD07F] text-[#3A3010]'
                }`}
              >
                <div className="space-y-1">
                  <p className="font-bold text-[15px]">
                    {isCorrect
                      ? `Correct! ${question.district} is in ${question.answer}.`
                      : `Not quite — ${question.district} is in ${question.answer}.`}
                  </p>
                  <p className="text-[14px] leading-relaxed">{question.fact}</p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-xl tile-forest text-[14px] font-semibold shrink-0 cursor-pointer"
                >
                  {questionIdx < round.questions.length - 1
                    ? 'Next Question'
                    : roundComplete
                    ? 'Next Round'
                    : 'Continue'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trophy Score Strip */}
          <div className="px-5 py-3.5 rounded-2xl bg-[#E6F4EC] border border-[#C6E1D2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-[14px] font-semibold text-[#103F2E]">
              <Trophy className="w-5 h-5 text-[#D9A426] shrink-0" aria-hidden="true" />
              <span>
                {roundComplete
                  ? `Round complete! You scored ${correctCount} out of ${round.questions.length}.`
                  : `${answeredCount} of ${round.questions.length} answered in this round.`}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:w-56">
              <div className="flex-1 h-2.5 rounded-full bg-white/80 overflow-hidden border border-[#C6E1D2]">
                <div
                  className="h-full rounded-full bg-[#176B4D] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono text-[13px] font-bold text-[#103F2E] tabular-nums shrink-0">
                {correctCount} / {round.questions.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
