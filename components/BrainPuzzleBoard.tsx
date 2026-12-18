'use client';

import { useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import MatchstickBoard from '@/components/MatchstickBoard';
import SudokuBoard from '@/components/SudokuBoard';
import {
  LOGIC_PUZZLES,
  MATCHSTICK_PUZZLES,
  MATH_RIDDLES,
  NUMBER_PUZZLES,
  SUDOKU_PUZZLES,
  normalizeAnswer,
  type BrainPuzzleKind,
} from '@/lib/brain-puzzles';

function PuzzlePicker({
  count,
  active,
  onSelect,
  label,
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  label: string;
}) {
  return (
    <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl px-4 sm:px-6 py-3.5 sheet-shadow flex flex-wrap items-center gap-2">
      <span className="text-[14px] font-bold text-[#14201A] mr-1">{label}</span>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(index)}
          className={`h-10 min-w-[44px] px-3 rounded-xl font-mono text-[14px] font-bold cursor-pointer ${
            index === active
              ? 'bg-[#103F2E] text-white border border-[#0B2E21]'
              : 'bg-[#F3F1E9] text-[#4A5750] border border-[#DDDAD0]'
          }`}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}

function MathRiddleBoard() {
  const [active, setActive] = useState(0);
  const riddle = MATH_RIDDLES[active];
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  function select(index: number) {
    setActive(index);
    setAnswer('');
    setStatus('idle');
    setShowHint(false);
  }

  function check() {
    const guess = normalizeAnswer(answer);
    const ok = riddle.answers.some((item) => normalizeAnswer(item) === guess);
    setStatus(ok ? 'right' : 'wrong');
  }

  return (
    <div className="space-y-5">
      <PuzzlePicker count={MATH_RIDDLES.length} active={active} onSelect={select} label="Select a riddle" />
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-7 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">
          {riddle.title}
        </p>
        <h2 className="mt-2 font-editorial text-[24px] sm:text-[30px] font-bold text-[#14201A] leading-tight">
          {riddle.prompt}
        </h2>
        <label className="mt-5 block text-[13px] font-semibold text-[#515F57]" htmlFor="riddle-answer">
          Your answer
        </label>
        <input
          id="riddle-answer"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value);
            setStatus('idle');
          }}
          className="mt-1.5 h-12 w-full rounded-xl border border-[#D4D1C4] bg-white px-4 text-[16px] text-[#14201A] outline-none focus:border-[#176B4D]"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={check} className="h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold cursor-pointer">
            Check
          </button>
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            Hint
          </button>
        </div>
        {showHint && <p className="mt-3 text-[14px] text-[#324039]">{riddle.hint}</p>}
        {status === 'right' && (
          <p className="mt-3 text-[14px] font-medium text-[#103F2E]">Correct. {riddle.explanation}</p>
        )}
        {status === 'wrong' && (
          <p className="mt-3 text-[14px] text-[#7A2E1F]">Not quite. Try again or use the hint.</p>
        )}
      </div>
    </div>
  );
}

function NumberPuzzleBoard() {
  const [active, setActive] = useState(0);
  const puzzle = NUMBER_PUZZLES[active];
  const [values, setValues] = useState<string[]>(() =>
    puzzle.cells.map((cell) => (cell == null ? '' : String(cell)))
  );
  const [message, setMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  function select(index: number) {
    const next = NUMBER_PUZZLES[index];
    setActive(index);
    setValues(next.cells.map((cell) => (cell == null ? '' : String(cell))));
    setMessage(null);
    setShowHint(false);
  }

  function check() {
    const ok = puzzle.solution.every((value, index) => Number(values[index]) === value);
    setMessage(ok ? 'Solved. Every blank matches the pattern.' : 'Some blanks are still wrong.');
  }

  const blanks = puzzle.cells
    .map((cell, index) => ({ cell, index }))
    .filter((item) => item.cell == null);

  return (
    <div className="space-y-5">
      <PuzzlePicker count={NUMBER_PUZZLES.length} active={active} onSelect={select} label="Select a puzzle" />
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-7 sheet-shadow">
        <h2 className="font-editorial text-[24px] font-bold text-[#14201A]">{puzzle.title}</h2>
        <p className="mt-2 text-[15px] text-[#324039] leading-relaxed">{puzzle.prompt}</p>

        {puzzle.kind === 'magic' ? (
          <div className="mt-5 mx-auto grid w-full max-w-[280px] grid-cols-3 gap-2">
            {puzzle.cells.map((cell, index) =>
              cell == null ? (
                <input
                  key={index}
                  inputMode="numeric"
                  value={values[index]}
                  onChange={(event) => {
                    const next = [...values];
                    next[index] = event.target.value.replace(/[^0-9]/g, '').slice(0, 2);
                    setValues(next);
                    setMessage(null);
                  }}
                  className="aspect-square rounded-xl border-2 border-[#176B4D] bg-white text-center font-mono text-[22px] font-bold text-[#14201A] outline-none"
                  aria-label={`Blank ${index + 1}`}
                />
              ) : (
                <div
                  key={index}
                  className="aspect-square rounded-xl bg-[#E6F4EC] border border-[#176B4D] flex items-center justify-center font-mono text-[22px] font-bold text-[#103F2E]"
                >
                  {cell}
                </div>
              )
            )}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-2">
            {[
              [0],
              [1, 2],
              [3, 4, 5],
            ].map((row) => (
              <div key={row.join('-')} className="flex gap-2">
                {row.map((index) =>
                  puzzle.cells[index] == null ? (
                    <input
                      key={index}
                      inputMode="numeric"
                      value={values[index]}
                      onChange={(event) => {
                        const next = [...values];
                        next[index] = event.target.value.replace(/[^0-9]/g, '').slice(0, 2);
                        setValues(next);
                        setMessage(null);
                      }}
                      className="w-16 h-16 rounded-xl border-2 border-[#176B4D] bg-white text-center font-mono text-[22px] font-bold outline-none"
                      aria-label={`Pyramid blank ${index + 1}`}
                    />
                  ) : (
                    <div
                      key={index}
                      className="w-16 h-16 rounded-xl bg-[#E6F4EC] border border-[#176B4D] flex items-center justify-center font-mono text-[22px] font-bold text-[#103F2E]"
                    >
                      {puzzle.cells[index]}
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        )}

        <p className="mt-3 text-center text-[12px] text-[#6A776F]">{blanks.length} blanks to fill</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={check} className="h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold cursor-pointer">
            Check
          </button>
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
            onClick={() => select(active)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset
          </button>
        </div>
        {showHint && <p className="mt-3 text-center text-[14px] text-[#324039]">{puzzle.hint}</p>}
        {message && <p className="mt-2 text-center text-[14px] font-medium text-[#103F2E]">{message}</p>}
      </div>
    </div>
  );
}

function LogicBoard() {
  const [active, setActive] = useState(0);
  const puzzle = LOGIC_PUZZLES[active];
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  function select(index: number) {
    setActive(index);
    setPicks({});
    setMessage(null);
    setShowHint(false);
  }

  function check() {
    const ok = puzzle.people.every((person) => picks[person] === puzzle.solution[person]);
    setMessage(ok ? 'Solved. Every match fits the clues.' : 'One or more matches do not fit the clues.');
  }

  return (
    <div className="space-y-5">
      <PuzzlePicker count={LOGIC_PUZZLES.length} active={active} onSelect={select} label="Select a challenge" />
      <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-7 sheet-shadow">
        <h2 className="font-editorial text-[24px] font-bold text-[#14201A]">{puzzle.title}</h2>
        <p className="mt-2 text-[15px] text-[#324039]">{puzzle.prompt}</p>
        <ul className="mt-4 space-y-2">
          {puzzle.clues.map((clue) => (
            <li key={clue} className="rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] px-4 py-2.5 text-[14px] text-[#324039]">
              {clue}
            </li>
          ))}
        </ul>
        <div className="mt-5 space-y-3">
          {puzzle.people.map((person) => (
            <label key={person} className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="sm:w-24 text-[14px] font-semibold text-[#14201A]">{person}</span>
              <select
                value={picks[person] ?? ''}
                onChange={(event) => {
                  setPicks((current) => ({ ...current, [person]: event.target.value }));
                  setMessage(null);
                }}
                className="h-11 flex-1 rounded-xl border border-[#D4D1C4] bg-white px-3 text-[14px] text-[#14201A]"
              >
                <option value="">Choose</option>
                {puzzle.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={check} className="h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold cursor-pointer">
            Check
          </button>
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="h-10 px-4 rounded-xl tile-ivory text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            Hint
          </button>
        </div>
        {showHint && <p className="mt-3 text-[14px] text-[#324039]">{puzzle.hint}</p>}
        {message && <p className="mt-2 text-[14px] font-medium text-[#103F2E]">{message}</p>}
      </div>
    </div>
  );
}

export default function BrainPuzzleBoard({ kind }: { kind: BrainPuzzleKind }) {
  if (kind === 'sudoku') return <SudokuBoard puzzles={SUDOKU_PUZZLES} />;
  if (kind === 'matchstick-puzzles') return <MatchstickBoard puzzles={MATCHSTICK_PUZZLES} />;
  if (kind === 'number-puzzles') return <NumberPuzzleBoard />;
  if (kind === 'logic-challenges') return <LogicBoard />;
  return <MathRiddleBoard />;
}
