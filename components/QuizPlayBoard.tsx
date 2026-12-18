'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  QUIZ_QUESTION_SECONDS,
  type QuizRecord,
} from '@/lib/quizzes';

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export default function QuizPlayBoard({ quiz }: { quiz: QuizRecord }) {
  const levels = quiz.levels;
  const levelCount = levels.length;
  const questionsPerLevel = levels[0]?.questions.length ?? 0;
  const totalQuestions = levelCount * questionsPerLevel;

  const [levelIndex, setLevelIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [score, setScore] = useState(0);
  const [levelScore, setLevelScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(QUIZ_QUESTION_SECONDS);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [levelComplete, setLevelComplete] = useState(false);
  const [finished, setFinished] = useState(false);

  const level = levels[levelIndex];
  const question = level?.questions[questionIndex];

  const progressLabel = useMemo(
    () =>
      `Level ${levelIndex + 1} of ${levelCount} · Question ${questionIndex + 1} of ${questionsPerLevel}`,
    [levelCount, levelIndex, questionIndex, questionsPerLevel]
  );

  useEffect(() => {
    if (locked || finished || levelComplete) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((value) => value + 1);
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [locked, finished, levelComplete, levelIndex, questionIndex]);

  useEffect(() => {
    if (locked || finished || levelComplete) return;
    if (secondsLeft === 0) {
      setLocked(true);
      setTimedOut(true);
    }
  }, [secondsLeft, locked, finished, levelComplete]);

  function choose(choiceIndex: number) {
    if (locked || finished || levelComplete || !question) return;
    setSelected(choiceIndex);
    setLocked(true);
    setTimedOut(false);
    if (choiceIndex === question.answerIndex) {
      setScore((value) => value + 1);
      setLevelScore((value) => value + 1);
    }
  }

  function resetQuestionClock() {
    setSecondsLeft(QUIZ_QUESTION_SECONDS);
    setSelected(null);
    setLocked(false);
    setTimedOut(false);
  }

  function next() {
    if (!locked) return;
    if (questionIndex + 1 < questionsPerLevel) {
      setQuestionIndex((value) => value + 1);
      resetQuestionClock();
      return;
    }
    setLevelComplete(true);
  }

  function startNextLevel() {
    setLevelIndex((value) => value + 1);
    setQuestionIndex(0);
    setLevelScore(0);
    setLevelComplete(false);
    resetQuestionClock();
  }

  function finishQuiz() {
    setLevelComplete(false);
    setFinished(true);
  }

  function restart() {
    setLevelIndex(0);
    setQuestionIndex(0);
    setSelected(null);
    setLocked(false);
    setTimedOut(false);
    setScore(0);
    setLevelScore(0);
    setSecondsLeft(QUIZ_QUESTION_SECONDS);
    setElapsedSeconds(0);
    setLevelComplete(false);
    setFinished(false);
  }

  if (finished) {
    return (
      <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
        <div className="px-6 sm:px-8 py-7 bg-[#103F2E] text-white border-b-4 border-[#F4C44E]">
          <p className="text-[13px] text-[#CFE6DA]">Quiz complete · {formatTime(elapsedSeconds)}</p>
          <h2 className="mt-1 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight">
            You scored {score} of {totalQuestions}
          </h2>
        </div>
        <div className="px-6 sm:px-8 py-6 space-y-4">
          <p className="text-[15px] leading-relaxed text-[#324039]">
            {score === totalQuestions
              ? 'Perfect round. You cleared all 3 levels.'
              : 'Review the answers, then play again or open a related quiz from the sidebar.'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#F4C44E] px-5 text-[14px] font-bold text-[#14201A] hover:bg-[#f7d06b] transition-colors"
          >
            Play again
          </button>
        </div>
      </section>
    );
  }

  if (levelComplete) {
    const lastLevel = levelIndex + 1 >= levelCount;
    return (
      <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
        <div className="px-6 sm:px-8 py-7 bg-[#103F2E] text-white border-b-4 border-[#F4C44E]">
          <p className="text-[13px] text-[#CFE6DA]">
            Level {levelIndex + 1} complete · {formatTime(elapsedSeconds)}
          </p>
          <h2 className="mt-1 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight">
            Level score {levelScore} of {questionsPerLevel}
          </h2>
        </div>
        <div className="px-6 sm:px-8 py-6 space-y-4">
          <p className="text-[15px] leading-relaxed text-[#324039]">
            Total so far: {score} of {(levelIndex + 1) * questionsPerLevel}.
            {lastLevel
              ? ' That was the last level.'
              : ` Next up is Level ${levelIndex + 2}, with 7 new questions.`}
          </p>
          <button
            type="button"
            onClick={lastLevel ? finishQuiz : startNextLevel}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#F4C44E] px-5 text-[14px] font-bold text-[#14201A] hover:bg-[#f7d06b] transition-colors"
          >
            {lastLevel ? 'See final score' : `Start Level ${levelIndex + 2}`}
          </button>
        </div>
      </section>
    );
  }

  if (!question) return null;

  const answeredCorrectly = selected === question.answerIndex;

  return (
    <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
      <div className="px-6 sm:px-8 py-6 bg-[#103F2E] text-white border-b-4 border-[#F4C44E]">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] text-[#CFE6DA]">{progressLabel}</p>
          <p
            className={`font-mono text-[13px] font-semibold ${
              secondsLeft <= 5 && !locked ? 'text-[#F4C44E]' : 'text-[#CFE6DA]'
            }`}
            aria-live="polite"
          >
            {secondsLeft}s
          </p>
        </div>
        <h2 className="mt-2 font-editorial text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight">
          {question.prompt}
        </h2>
      </div>

      <div className="px-6 sm:px-8 py-6 space-y-3">
        {question.choices.map((choice, choiceIndex) => {
          const isSelected = selected === choiceIndex;
          const isCorrect = choiceIndex === question.answerIndex;
          let tone =
            'border-[#D4D1C4] bg-white hover:border-[#176B4D] text-[#14201A]';
          if (locked && isCorrect) {
            tone = 'border-[#176B4D] bg-[#E6F4EC] text-[#103F2E]';
          } else if (locked && isSelected && !isCorrect) {
            tone = 'border-[#B4533A] bg-[#FBEDEA] text-[#7A2E1F]';
          }

          return (
            <button
              key={choice}
              type="button"
              onClick={() => choose(choiceIndex)}
              disabled={locked}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-medium transition-colors ${tone}`}
            >
              <span>{choice}</span>
              <span className="font-mono text-[12px] font-semibold text-[#8A9890]">
                {String.fromCharCode(65 + choiceIndex)}
              </span>
            </button>
          );
        })}

        {locked && (
          <div className="rounded-xl border border-[#DCE5DF] bg-[#F6F5F0] px-4 py-3.5">
            <p className="text-[13px] font-semibold text-[#103F2E]">
              {timedOut ? "Time's up" : answeredCorrectly ? 'Correct' : 'Not quite'}
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#324039]">
              {question.explanation}
            </p>
            <button
              type="button"
              onClick={next}
              className="mt-3 inline-flex h-10 items-center justify-center rounded-xl bg-[#103F2E] px-4 text-[13px] font-bold text-white hover:bg-[#176B4D] transition-colors"
            >
              {questionIndex + 1 >= questionsPerLevel
                ? 'See level score'
                : 'Next question'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
