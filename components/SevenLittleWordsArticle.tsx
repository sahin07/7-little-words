import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Delete,
  Lightbulb,
  ListChecks,
  Puzzle,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { getAllCategories } from '@/lib/data';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface SevenWordsFaqItem {
  question: string;
  answer: string;
}

export const SEVEN_WORDS_FAQS: SevenWordsFaqItem[] = [
  {
    question: 'What is 7 Little Words?',
    answer:
      '7 Little Words is a word puzzle game where players solve seven clues by combining groups of scrambled letters. Each clue has a target word length, and the goal is to find all seven answers to complete the puzzle.',
  },
  {
    question: 'How do you play 7 Little Words?',
    answer:
      'Select a puzzle, choose one of the seven clues, and tap the scrambled letter chunks to build the answer. As soon as your combined tiles match any remaining unsolved clue, the game automatically marks it solved.',
  },
  {
    question: 'How many clues are in each 7 Little Words puzzle?',
    answer:
      'Each puzzle contains seven clues. Every clue represents a word or phrase that you must discover using the available letter chunks.',
  },
  {
    question: 'What are letter chunks in 7 Little Words?',
    answer:
      'Letter chunks are groups of two or more letters displayed as individual tiles. You combine these tiles in the correct order to form the answer to a clue.',
  },
  {
    question: 'How many puzzles can I play?',
    answer:
      'This page currently offers 11 numbered puzzle selections. Choose a number from the puzzle selector to load a different puzzle sheet.',
  },
  {
    question: 'Does 7 Little Words check answers automatically?',
    answer:
      'Yes. As soon as your selected letter chunks spell an exact match for any remaining unsolved clue, the game automatically solves it and locks its tiles. You can also press Check to test the tiles currently in your tray.',
  },
  {
    question: 'Can I shuffle the letter chunks?',
    answer:
      'Yes. Use the Shuffle button to rearrange the available letter tiles. This changes their display order and can make it easier to look for possible word combinations.',
  },
  {
    question: 'Can I get hints when solving a difficult clue?',
    answer:
      'Yes. Press the Hint button to focus your active unsolved clue and highlight the next missing letter-chunk tile needed for that word with an amber ring and feedback message.',
  },
  {
    question: 'Can I reset a 7 Little Words puzzle?',
    answer:
      'Yes. If no clues are solved yet, Reset clears your word tray right away. Once one or more clues are solved, click Reset twice to confirm and clear the current puzzle sheet—your other 10 sheets stay saved.',
  },
  {
    question: 'Does my 7 Little Words progress save automatically?',
    answer:
      'Yes. Your puzzle progress is saved automatically in your browser’s local storage, allowing you to return later using the same browser and device.',
  },
  {
    question: 'Can I play 7 Little Words online for free?',
    answer:
      'Yes. You can play the interactive 7 Little Words puzzle directly on this website without downloading a separate application.',
  },
  {
    question: 'What should I do if I cannot solve a clue?',
    answer:
      'Start with clues you understand, consider synonyms, check the required answer length, and look for useful letter combinations. You can also use Shuffle or Hint when you need a nudge.',
  },
  {
    question: 'Are 7 Little Words and Mini Crosswords the same game?',
    answer:
      'No. 7 Little Words uses scrambled letter chunks to build answers, while Mini Crosswords uses a 5×5 crossword grid with horizontal Across and vertical Down clues.',
  },
  {
    question: 'Can I play other word puzzles on this website?',
    answer:
      'Yes. You can also explore 5 Little Words, 4 Little Words, Mini Crosswords, Vocabulary, Classroom, and District Quiz through the Word Puzzles Hub.',
  },
];

const SAMPLE_CHUNKS = ['DIS', 'EST', 'RA', 'ENT', 'HON', 'RUS'];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Puzzle (1–11)',
    detail:
      'Switch between 11 distinct 7-clue puzzle sheets. Each sheet tracks solved clues independently.',
  },
  {
    num: '2',
    title: 'Seven-Clue Ledger & Length',
    detail:
      'Click any clue to focus it. Each row shows the required letter count and crosses off automatically when solved.',
  },
  {
    num: '3',
    title: 'Word Tray, Backspace & Clear',
    detail:
      'Selected chunks appear in order. Tap a chunk, Backspace, or X to undo, or wait for auto-check.',
  },
  {
    num: '4',
    title: 'Check Button',
    detail:
      'Validates the assembled tiles in your tray against remaining unsolved clues and reports feedback.',
  },
  {
    num: '5',
    title: 'Scrambled Tile Bank',
    detail:
      'Tap multi-letter chunks to build words. Once a clue is solved, its tiles lock and gray out.',
  },
  {
    num: '6',
    title: 'Shuffle Button',
    detail:
      'Rearranges the letter bank into a new visual layout whenever you want a fresh scan.',
  },
  {
    num: '7',
    title: 'Hint Button',
    detail:
      'Focuses your active clue and highlights the next missing tile with an amber ring.',
  },
  {
    num: '8',
    title: 'Reset Button',
    detail:
      'Clears solved clues for the current sheet using a two-click confirm when progress exists.',
  },
];

const MORE_PUZZLES = [
  {
    href: '/play/mini-crosswords',
    title: 'Mini Crosswords',
    anchor: 'Play Mini Crosswords',
    description: 'Solve horizontal Across and vertical Down clues across 10 grids.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    anchor: 'Play 5 Little Words',
    description: 'Explore a shorter five-clue word-tile challenge.',
  },
  {
    href: '/play/4-little-words',
    title: '4 Little Words',
    anchor: 'Play 4 Little Words',
    description: 'Try a quick four-clue warm-up round.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary',
    anchor: 'Explore vocabulary puzzles',
    description: 'Practise word knowledge, roots, and meanings.',
  },
  {
    href: '/play/classroom-word-puzzles',
    title: 'Classroom',
    anchor: 'Classroom word activities',
    description: 'Explore subject-themed educational puzzle packs.',
  },
  {
    href: '/play/district-quiz',
    title: 'District Quiz',
    anchor: 'Try the District Quiz',
    description: 'Match world districts and quarters to their home cities.',
  },
];

export default function SevenLittleWordsArticle() {
  const categories = getAllCategories();

  return (
    <article className="mt-12 space-y-10">
      {/* H2: What Is 7 Little Words? + editorial desk illustration */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Is 7 Little Words?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            7 Little Words is a word puzzle game that challenges players to solve seven
            clues using groups of scrambled letters. Instead of entering individual
            letters, players select available letter chunks and combine them to form the
            correct answer. Each clue has a target word length, helping players narrow
            down possible solutions. The goal is to solve all seven clues and complete
            the puzzle sheet.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Every chunk belongs to one answer on the board, so each solved word reduces
            the remaining bank and brings the final clues into clearer focus.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/7-little-words-game-preview.jpg"
            alt="Interactive 7 Little Words puzzle with seven clues and scrambled letter chunks"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      {/* H2: How to Play 7 Little Words + Annotated Board Walkthrough */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play 7 Little Words
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Use this annotated walkthrough to see how every clue row, tile button, and
            action control inside the board above works.
          </p>
        </div>

        {/* Annotated UI walkthrough diagram matching PlayGameBoard.tsx */}
        <figure className="mt-6 rounded-2xl border border-[#D4D1C4] bg-[#F6F5F0] p-4 sm:p-6">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#DFDDD2] p-4 sm:p-5 space-y-4">
            {/* Mock Select a Puzzle bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-[#DFDDD2]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[11px] font-bold shrink-0">
                  1
                </span>
                <Puzzle className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                <span className="text-[12px] font-bold text-[#14201A]">
                  Select a Puzzle:
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`w-7 h-7 rounded-lg font-mono text-[11px] font-bold inline-flex items-center justify-center ${
                        n === 1
                          ? 'bg-[#103F2E] text-white'
                          : 'bg-[#F3F1E9] text-[#515F57] border border-[#DDDAD0]'
                      }`}
                    >
                      {n}
                    </span>
                  ))}
                  <span className="px-1.5 font-mono text-[11px] text-[#515F57]">… 11</span>
                </div>
              </div>
              <span className="text-[11px] text-[#515F57] font-medium">
                11 sheets saved locally
              </span>
            </div>

            {/* Mock 2-column play board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Mock Left: Clue Ledger */}
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#D7D9CF] bg-white">
                <span className="absolute top-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold z-10">
                  2
                </span>
                <div className="px-3.5 py-2.5 bg-[#103F2E] text-white flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-[#F4C44E]" aria-hidden="true" />
                  <span className="font-editorial text-[14px] font-bold">Puzzle 1</span>
                </div>
                <ul className="divide-y divide-[#EAE7DC] text-[12px]" aria-hidden="true">
                  <li className="px-3.5 py-2.5 bg-[#FCF3D4]/70 border-l-4 border-l-[#F4C44E] flex justify-between gap-2">
                    <span className="font-medium text-[#14201A]">1. Illustrative clue</span>
                    <span className="font-mono text-[11px] text-[#515F57]">9 letters</span>
                  </li>
                  <li className="px-3.5 py-2.5 bg-[#E9F5EE]/70 flex justify-between gap-2 text-[#516359]">
                    <span className="line-through">2. Completed clue</span>
                    <span className="font-mono text-[11px]">Solved</span>
                  </li>
                  <li className="px-3.5 py-2.5 flex justify-between gap-2 text-[#14201A]">
                    <span>3. Remaining clue</span>
                    <span className="font-mono text-[11px] text-[#515F57]">6 letters</span>
                  </li>
                </ul>
              </div>

              {/* Mock Right: Tray + Bank + Buttons */}
              <div className="lg:col-span-7 space-y-3">
                {/* Word tray */}
                <div className="relative rounded-xl border border-[#D4D1C4] bg-white p-3">
                  <span className="absolute -top-2.5 -left-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] border-2 border-[#FFFDF7] font-mono text-[11px] font-bold">
                    3
                  </span>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <div className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#D4D1C4] bg-[#FAF9F4] flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#F4C44E] font-mono text-[11px] font-bold text-[#14201A]">
                        DIS
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F4C44E] font-mono text-[11px] font-bold text-[#14201A]">
                        HON
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-[#F3F1E9] border border-[#D4D1C4] inline-flex items-center justify-center">
                      <Delete className="w-3.5 h-3.5 text-[#14201A]" />
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#F3F1E9] border border-[#D4D1C4] inline-flex items-center justify-center">
                      <X className="w-3.5 h-3.5 text-[#14201A]" />
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#515F57]">Auto-checks on exact match</span>
                    <span className="relative inline-flex items-center px-3 py-1 rounded-md bg-[#103F2E] text-white font-bold">
                      <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                        4
                      </span>
                      Check
                    </span>
                  </div>
                </div>

                {/* Tile bank */}
                <div className="relative rounded-xl bg-[#F4F2EA] border border-[#DDDAD0] p-3">
                  <span className="absolute -top-2.5 -left-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] border-2 border-[#FFFDF7] font-mono text-[11px] font-bold">
                    5
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5" aria-hidden="true">
                    {SAMPLE_CHUNKS.map((chunk, i) => (
                      <span
                        key={chunk}
                        className={`h-9 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center border ${
                          i === 0
                            ? 'bg-[#103F2E] text-[#F4C44E] border-[#0B2E21]'
                            : i === 2
                            ? 'bg-[#F4C44E] text-[#14201A] border-[#B48312] ring-2 ring-[#103F2E]'
                            : i === 5
                            ? 'bg-[#E5E3DA] text-[#ABA79A] border-transparent line-through opacity-60'
                            : 'bg-[#F5E8C8] text-[#1D241F] border-[#D8C7A0]'
                        }`}
                      >
                        {chunk}
                      </span>
                    ))}
                  </div>

                  {/* Mock action buttons */}
                  <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-semibold">
                    <div className="relative h-8 rounded-lg bg-white border border-[#D4D1C4] text-[#14201A] inline-flex items-center justify-center gap-1">
                      <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                        6
                      </span>
                      <Shuffle className="w-3 h-3 text-[#103F2E]" aria-hidden="true" />
                      Shuffle
                    </div>
                    <div className="relative h-8 rounded-lg bg-white border border-[#D4D1C4] text-[#14201A] inline-flex items-center justify-center gap-1">
                      <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                        7
                      </span>
                      <Lightbulb className="w-3 h-3 text-[#C48B14]" aria-hidden="true" />
                      Hint
                    </div>
                    <div className="relative h-8 rounded-lg bg-white border border-[#D4D1C4] text-[#14201A] inline-flex items-center justify-center gap-1">
                      <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                        8
                      </span>
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      Reset
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <figcaption className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CONTROL_CALLOUTS.map((item) => (
              <div
                key={item.num}
                className="flex items-start gap-2.5 rounded-xl bg-white border border-[#E4E1D6] p-3"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[11px] font-bold shrink-0 mt-0.5">
                  {item.num}
                </span>
                <div>
                  <p className="text-[13px] font-bold text-[#14201A] leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#515F57] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </figcaption>
        </figure>

        {/* Detailed H3 walkthrough steps */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Select a Puzzle
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Choose one of the 11 available puzzle sheets using the numbered selector at
              the top of the board. Each selection loads its own seven clues and
              scrambled letter-chunk bank.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Read the Seven Clues
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Scan all seven clues in the left ledger before picking tiles. Each entry
              lists the required letter count right beside the clue so you know the exact
              word length.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Select a Target Clue
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Click any unsolved clue to focus it with an amber left border. That sets
              the target letter count in the tray and tells the Hint button which word to
              help with next.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Build Words Using Letter Chunks
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Tap scrambled tiles in sequence to assemble a complete word in the tray:
              each tile holds a multi-letter chunk, chunks join in the exact order you
              tap them, and tapping a selected chunk (or Backspace / X) removes it.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Complete and Check an Answer
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              As soon as your assembled tiles exactly match any remaining unsolved clue,
              the board automatically solves it and locks those tiles. Pressing{' '}
              <strong>Check</strong> manually tests the current tray and warns you if the
              combination does not match any clue yet.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Shuffle the Letter Chunks
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Use <strong>Shuffle</strong> to rearrange the tile bank into a new visual
              order whenever word endings or beginnings stop jumping out. It never clears
              your solved clues or active selection.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Use Hints
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Hint</strong> to illuminate the next missing tile needed for
              your currently focused clue. It rings the exact tile in deep forest green
              and names the chunk in the feedback strip beneath the tray.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Reset Your Puzzle
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              If no clues are solved yet, <strong>Reset</strong> clears your tray
              immediately. Once one or more clues are solved, click Reset twice to
              confirm and wipe only the current puzzle sheet—the other 10 sheets stay
              saved.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Understanding Letter Chunks in 7 Little Words */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Understanding Letter Chunks in 7 Little Words
          </h2>
          <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
            {SAMPLE_CHUNKS.map((chunk) => (
              <span
                key={chunk}
                className="px-3 py-1.5 rounded-lg bg-[#F5E8C8] border border-[#D8C7A0] font-mono text-[13px] font-bold tracking-[0.08em] text-[#1D241F] shadow-[0_2px_0_0_#C9B487]"
              >
                {chunk}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              What Are Letter Chunks?
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Unlike a crossword or word-search letter tile, each chunk holds two, three,
              or more consecutive letters—such as illustrative examples like{' '}
              <strong>DIS</strong>, <strong>EST</strong>, <strong>RA</strong>,{' '}
              <strong>ENT</strong>, <strong>HON</strong>, or <strong>RUS</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              How Do Letter Chunks Form an Answer?
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Players tap tiles in left-to-right order so the chunks snap together into a
              complete word. Changing the order changes the word, and spotting familiar
              prefixes or suffixes helps lock the seams quickly.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Why Does Word Length Matter?
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Every clue lists its exact letter count beside it. Comparing the running
              count in the tray against your target clue stops you from chasing synonyms
              that are too short or too long.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Can Letter Chunks Be Used for Different Clues?
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              No. In this game each tile belongs to one specific clue and is locked and
              crossed out as soon as that clue is solved—chunks are never reused across
              different answers on the same sheet.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Tips for Solving 7 Little Words Puzzles */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving 7 Little Words Puzzles
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Read the Entire Clue',
              text: 'Check whether the clue asks for a person, object, location, plant, animal, action, or expression so your answer matches the right grammatical form.',
            },
            {
              title: 'Think of Synonyms',
              text: 'Test alternative wording instead of fixating on one guess—word puzzles often reward a slightly less obvious synonym that matches the tiles.',
            },
            {
              title: 'Use the Required Letter Count',
              text: 'Rule out any candidate word that does not match the exact letter total shown beside the clue.',
            },
            {
              title: 'Look for Useful Letter Combinations',
              text: 'Scan for prefixes and endings like DIS-, UN-, -TION, -MENT, or -EST and rare letters such as Q, Z, or J.',
            },
            {
              title: 'Solve Familiar Clues First',
              text: 'Locking in easy answers retires their tiles right away, leaving far fewer chunks to inspect for the toughest clues.',
            },
            {
              title: 'Use Hints Strategically',
              text: 'Try combining leftover chunks first, then tap Hint when you need a single starting nudge rather than giving away the whole board.',
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-[#E4E1D6] bg-white p-5"
            >
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                {tip.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* H2: What Types of Clues Can You Find? (real database categories!) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              What Types of Clues Can You Find?
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Our 11 puzzle sheets draw from ten real clue categories in the local
              reference database:
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
            <Link
              href="/clue-finder"
              className="inline-flex items-center gap-1 text-[#103F2E] hover:underline"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              Search word puzzle clues
            </Link>
            <Link
              href="/7-little-words-answers-today"
              className="inline-flex items-center gap-1 text-[#103F2E] hover:underline"
            >
              <Trophy className="w-3.5 h-3.5 text-[#C48B14]" aria-hidden="true" />
              Find today&rsquo;s puzzle answers
            </Link>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="rounded-xl border border-[#E4E1D6] bg-white p-4 hover:border-[#176B4D] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="font-editorial text-[16px] font-bold text-[#14201A]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-[12px] text-[#515F57] leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <span className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-[#103F2E]">
                <Check className="w-3 h-3 text-[#176B4D]" aria-hidden="true" />
                Browse clues
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <BookOpen className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[13px] text-[#1E3B2E] leading-snug">
              Want a deeper breakdown of prefixes, suffixes, and solving strategies?
            </p>
          </div>
          <Link
            href="/blog/how-to-play-7-little-words"
            className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
          >
            Learn how to play 7 Little Words
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* H2: Explore More Word Puzzles */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Explore More Word Puzzles
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Try a compact word-tile round, a 5×5 mini crossword, or a world-district
              geography quiz.
            </p>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Explore all word puzzles
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MORE_PUZZLES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-[#E4E1D6] bg-white p-5 hover:border-[#176B4D] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                    {item.title}
                  </h3>
                  <Puzzle className="w-4 h-4 text-[#176B4D] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] group-hover:underline">
                {item.anchor}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* H2: Frequently Asked Questions (all 14 Q&As synced with FAQPage JSON-LD; 8 shown initially) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About 7 Little Words
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Quick answers covering the rules, letter chunks, hints, progress saving, and
            other word puzzles on the site.
          </p>
        </div>
        <ExpandableFaqAccordion items={SEVEN_WORDS_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
