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
  Shuffle,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface FourWordsFaqItem {
  question: string;
  answer: string;
}

export const FOUR_WORDS_FAQS: FourWordsFaqItem[] = [
  {
    question: 'What is 4 Little Words?',
    answer:
      '4 Little Words is an interactive word puzzle where you solve four clues by selecting the correct letter-chunk tiles from the bank below the clues.',
  },
  {
    question: 'How many clues are in each 4 Little Words puzzle?',
    answer:
      'Each puzzle round contains four clues. You need to complete all four answers to finish the round.',
  },
  {
    question: 'How many puzzles are available?',
    answer: 'The current game page provides five selectable practice puzzles.',
  },
  {
    question: 'How do I play 4 Little Words?',
    answer:
      'Choose a puzzle, read its four clues, tap the appropriate letter tiles to build each answer, and complete all four words.',
  },
  {
    question: 'Do I need to type the answers?',
    answer:
      'No. The game uses selectable letter tiles. Tap the tiles in order to build your answer inside the word tray.',
  },
  {
    question: 'Are answers checked automatically?',
    answer:
      'Yes. As soon as your selected tiles spell an exact match for any remaining unsolved clue, the game automatically marks that clue solved and locks its tiles.',
  },
  {
    question: 'What does the Shuffle button do?',
    answer:
      'Shuffle rearranges the available letter tiles so you can view them in a different order without clearing your solved answers.',
  },
  {
    question: 'Can I get help with a difficult clue?',
    answer:
      'Yes. Use the Hint button to focus your active clue and highlight the next missing letter-chunk tile needed for that word.',
  },
  {
    question: 'Can I restart a puzzle?',
    answer:
      'Yes. If no clues are solved yet, Reset clears your word tray right away. Once one or more clues are solved, click Reset twice to confirm and restart only the current round.',
  },
  {
    question: 'Is 4 Little Words different from 7 Little Words?',
    answer:
      'Yes. The 4 Little Words game has four clues per round across five practice sets, while the 7 Little Words game has seven clues per sheet across eleven puzzle sets.',
  },
  {
    question: 'Can I play other word puzzles on the same website?',
    answer:
      'Yes. The Word Puzzles Hub also includes 7 Little Words, 5 Little Words, Mini Crosswords, Vocabulary, Classroom, and District Quiz.',
  },
  {
    question: 'Does my puzzle progress save automatically?',
    answer:
      'Yes. Progress saves automatically in your browser’s local storage, allowing you to switch between puzzle formats and return to your progress on the same browser and device.',
  },
];

const SAMPLE_CHUNKS = ['CAN', 'OLI', 'NO', 'ST', 'AR', 'TE'];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Puzzle (1–5)',
    detail:
      'Switch between five compact 4-clue practice rounds. Each round tracks solved clues independently.',
  },
  {
    num: '2',
    title: 'Four-Clue Ledger & Length',
    detail:
      'Click any clue to focus it. Each row shows the required letter count and crosses off when solved.',
  },
  {
    num: '3',
    title: 'Word Tray, Backspace & Clear',
    detail:
      'Selected chunks appear in order. Tap a chunk, Backspace, or X to undo, or let auto-check solve it.',
  },
  {
    num: '4',
    title: 'Check Button',
    detail:
      'Tests the assembled word in your tray against remaining unsolved clues and shows feedback.',
  },
  {
    num: '5',
    title: 'Letter-Chunk Tile Bank',
    detail:
      'Tap multi-letter tiles to build each answer. Once a clue is solved, its tiles lock and gray out.',
  },
  {
    num: '6',
    title: 'Shuffle Button',
    detail:
      'Rearranges the tile bank into a fresh visual layout without erasing any solved answers.',
  },
  {
    num: '7',
    title: 'Hint Button',
    detail:
      'Focuses your active clue and highlights the next missing tile needed with an amber ring.',
  },
  {
    num: '8',
    title: 'Reset Button',
    detail:
      'Clears your tray immediately, or uses a two-click confirm when solved clues exist.',
  },
];

const FEATURES = [
  'Five selectable 4-clue practice rounds built for quick sessions',
  'Four clear clues per round with exact letter-count hints beside each clue',
  'Selectable multi-letter chunk tiles with auto-check on exact match',
  'Check button to test your current tray against remaining unsolved clues',
  'Shuffle button to rearrange remaining tiles into a fresh layout',
  'Hint button highlighting the next missing tile for your active clue',
  'Two-step Reset confirmation so solved rounds are never cleared by accident',
  'Automatic browser-based progress saving via local storage (no account needed)',
];

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    anchor: 'Play 7 Little Words',
    description: 'Solve seven clues by matching scrambled letter chunks.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    anchor: 'Play 5 Little Words',
    description: 'Try a five-clue sprint for a slightly longer coffee-break round.',
  },
  {
    href: '/play/mini-crosswords',
    title: 'Mini Crosswords',
    anchor: 'Play Mini Crosswords',
    description: 'Solve compact crossword clues using Across and Down answers.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary',
    anchor: 'Explore vocabulary puzzles',
    description: 'Practise word knowledge, roots, and synonym meanings.',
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
    description: 'Match iconic global districts and quarters to their home cities.',
  },
];

export default function FourLittleWordsArticle() {
  return (
    <article className="mt-12 space-y-10">
      {/* 1. Intro Card — What Is 4 Little Words? + preview image (matches Mini Crosswords & 7 Little Words) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Is 4 Little Words?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            4 Little Words is a compact, interactive word puzzle game built around four
            clues and a collection of selectable letter-chunk tiles. Every clue
            describes a word—such as objects, food, characteristics, or everyday
            expressions—and your goal is to find all four answers to finish the round.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Unlike traditional crossword puzzles, you do not fill intersecting Across
            and Down rows. Instead, you focus on one clue at a time, tapping chunks from
            the tile bank below. With five practice rounds available, 4 Little Words
            offers a quick, approachable way to practise vocabulary and word recognition
            at your own pace.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/4-little-words-game-preview.jpg"
            alt="4 Little Words online puzzle showing four word clues and selectable letter tiles."
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      {/* 2. How to Play 4 Little Words + Annotated UI Walkthrough */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play 4 Little Words
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Every control sits directly inside the four-clue board above. Use this
            annotated walkthrough to see how each selector, tile button, and action
            control works.
          </p>
        </div>

        {/* Annotated board diagram matching PlayGameBoard.tsx */}
        <figure className="mt-6 rounded-2xl border border-[#D4D1C4] bg-[#F6F5F0] p-4 sm:p-6">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#DFDDD2] p-4 sm:p-5 space-y-4">
            {/* Mock selector */}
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
                </div>
              </div>
              <span className="text-[11px] text-[#515F57] font-medium">
                5 practice sets
              </span>
            </div>

            {/* Mock 2-col board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: 4-Clue Ledger */}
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
                    <span className="font-medium text-[#14201A]">1. Tube-shaped Italian pastry</span>
                    <span className="font-mono text-[11px] text-[#515F57]">7 letters</span>
                  </li>
                  <li className="px-3.5 py-2.5 bg-[#E9F5EE]/70 flex justify-between gap-2 text-[#516359]">
                    <span className="line-through">2. Completed clue</span>
                    <span className="font-mono text-[11px]">Solved</span>
                  </li>
                  <li className="px-3.5 py-2.5 flex justify-between gap-2 text-[#14201A]">
                    <span>3. Third clue</span>
                    <span className="font-mono text-[11px] text-[#515F57]">6 letters</span>
                  </li>
                  <li className="px-3.5 py-2.5 flex justify-between gap-2 text-[#14201A]">
                    <span>4. Fourth clue</span>
                    <span className="font-mono text-[11px] text-[#515F57]">8 letters</span>
                  </li>
                </ul>
              </div>

              {/* Right: Word Tray + Tile Bank + Controls */}
              <div className="lg:col-span-7 space-y-3">
                <div className="relative rounded-xl border border-[#D4D1C4] bg-white p-3">
                  <span className="absolute -top-2.5 -left-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] border-2 border-[#FFFDF7] font-mono text-[11px] font-bold">
                    3
                  </span>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <div className="flex-1 min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#D4D1C4] bg-[#FAF9F4] flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#F4C44E] font-mono text-[11px] font-bold text-[#14201A]">
                        CAN
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F4C44E] font-mono text-[11px] font-bold text-[#14201A]">
                        NO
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
                            : i === 1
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

            {/* Mock progress strip */}
            <div className="px-3.5 py-2 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] flex items-center justify-between gap-3 text-[12px] font-semibold text-[#103F2E]">
              <span className="inline-flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#D9A426]" aria-hidden="true" />
                Complete all 4 clues to finish the puzzle!
              </span>
              <span className="font-mono text-[11px] font-bold tabular-nums">1 / 4</span>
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
              Choose one of the five numbered practice rounds using the selector at the
              top of the board. Each selection loads four fresh clues and a matching bank
              of letter chunks.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Read the Four Clues
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Scan all four clue descriptions before tapping a tile. Each row lists the
              exact required letter count so you can spot short, familiar answers right
              away.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Select Letter Tiles
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Tap scrambled chunks in sequence to build your answer in the word tray. Tap
              a selected chunk, Backspace, or X anytime to undo a choice.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Complete and Check an Answer
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Matches auto-check as soon as your tiles spell any remaining unsolved clue.
              You can also press <strong>Check</strong> manually to verify the tiles
              currently sitting in the tray.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Use Shuffle and Hints
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Shuffle</strong> to rearrange the remaining tiles for a fresh
              scan, or press <strong>Hint</strong> to focus the active clue and highlight
              its next missing chunk with an amber ring.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Reset a Round
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              If no clues are solved yet, <strong>Reset</strong> clears your tray right
              away. Once one or more clues are solved, click Reset twice to confirm and
              clear only the current round—the other four rounds stay saved.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full-width Mechanic Explainer — How the Letter Tiles Work */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How the Letter Tiles Work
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
              Chunks Instead of Typing
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Instead of typing individual letters on a keyboard, you tap multi-letter
              chunk tiles displayed below the clues. Each tile joins the word tray in the
              exact order you select it.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Single-Use Tiles Per Clue
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Every tile belongs to one specific answer on the board. As soon as a clue
              is solved, its tiles lock and gray out—shrinking the bank for the remaining
              clues.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Full-width Tips for Solving 4 Little Words */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving 4 Little Words
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Start with the easiest clue',
              text: 'Read all four clues before choosing one. If a clue immediately brings a word to mind, solve it first to clear its tiles.',
            },
            {
              title: 'Check the answer length',
              text: 'The number of required letters is a key clue. Use it to rule out words that are too short or too long.',
            },
            {
              title: 'Think of synonyms',
              text: 'Some clues describe a word indirectly. Consider alternative words with similar meanings rather than fixing on only one idea.',
            },
            {
              title: 'Look for familiar word patterns',
              text: 'Common prefixes, suffixes, and letter combinations help you spot likely seams between chunks quickly.',
            },
            {
              title: 'Shuffle when you get stuck',
              text: 'If the current layout hides a word, tap Shuffle to view the leftover tiles in a completely new arrangement.',
            },
            {
              title: 'Use hints when needed',
              text: 'If you cannot spot the last word, tap Hint to highlight the next needed tile instead of guessing repeatedly.',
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

      {/* 5. 2-column Features & Why Play Short Word Puzzles + Dedicated Guide Links (matches Mini Crosswords layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            What Makes These 4 Little Words Rounds Different?
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57]">
            Built for calm, distraction-free browser play, every feature matches what is
            live inside the board above:
          </p>
          <ul className="mt-4 space-y-2.5">
            {FEATURES.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-[14px] text-[#324038] leading-snug"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F4EC] text-[#103F2E] shrink-0 mt-0.5">
                  <Check className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow flex flex-col justify-between">
          <div>
            <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
              Why Play Short Word Puzzles?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Short word puzzles are an approachable way to enjoy language challenges
              without committing to a long game session. 4 Little Words combines clue
              interpretation, vocabulary recognition, and letter-tile selection in a
              compact format that fits comfortably into a quick break.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#515F57] list-disc pl-5">
              <li>Four quick answers per round across five practice sets</li>
              <li>Everyday vocabulary, objects, foods, and descriptive phrases</li>
              <li>No account or download required—play straight in your browser</li>
              <li>Smooth warm-up before tackling 5 Little Words or 7 Little Words</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <BookOpen
                className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[13px] text-[#1E3B2E] leading-snug">
                Read the dedicated guides for this mode:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/blog/how-to-play-4-little-words"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                How to Play
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/how-to-solve-4-little-words"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                How to Solve
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 6. Full-width Explore More Word Puzzles (all 6 other modes) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Explore More Word Puzzles
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Ready for a different format? Switch to any of the other playable word
              games and quizzes on 7LittleWord.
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

      {/* 7. Frequently Asked Questions (12 Q&As synced 1:1 with FAQPage JSON-LD; 8 shown initially) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About 4 Little Words
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Quick answers covering the four-clue rules, selectable letter tiles,
            controls, progress saving, and more puzzles on the site.
          </p>
        </div>
        <ExpandableFaqAccordion items={FOUR_WORDS_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
