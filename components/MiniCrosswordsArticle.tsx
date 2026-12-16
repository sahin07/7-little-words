import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Grid3X3,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface MiniCrosswordFaqItem {
  question: string;
  answer: string;
}

export const MINI_CROSSWORDS_FAQS: MiniCrosswordFaqItem[] = [
  {
    question: 'What are mini crosswords?',
    answer:
      'Mini crosswords are smaller versions of traditional crossword puzzles. They use a compact 5×5 grid with Across and Down clues that players solve by filling in the correct letters.',
  },
  {
    question: 'How do you play mini crosswords?',
    answer:
      'Select a puzzle grid, read the Across and Down clues, and enter letters into the corresponding crossword cells. Complete the intersecting words to solve the entire puzzle.',
  },
  {
    question: 'What are Across and Down clues?',
    answer:
      'Across clues are answered horizontally, while Down clues are answered vertically. Both directions intersect, allowing correctly entered letters to help solve other clues.',
  },
  {
    question: 'How many puzzles are available?',
    answer:
      'The Mini Crosswords game currently offers 10 numbered puzzle selections. Choose a grid number to load its clues and start solving.',
  },
  {
    question: 'How do I enter answers in the crossword grid?',
    answer:
      'Select a cell in the crossword grid and type a letter. The cursor advances through the active word, arrow keys and Backspace move between squares, and clicking an intersecting square again switches between Across and Down.',
  },
  {
    question: 'Can I check my crossword answers?',
    answer:
      'Yes. Use the Check button to verify every filled letter on the grid; incorrect entries are outlined in terracotta so you can fix them without losing your other work.',
  },
  {
    question: 'Can I get hints for difficult crossword clues?',
    answer:
      'Yes. Select a word and click the Hint button to reveal the next missing or incorrect letter inside your currently active word.',
  },
  {
    question: 'Can I reset a mini crossword puzzle?',
    answer:
      'Yes. Click the Reset button to clear all entered letters on the currently selected grid so you can start that puzzle fresh. Your progress on the other grids remains saved in your browser.',
  },
  {
    question: 'Do mini crosswords help improve vocabulary?',
    answer:
      'Mini crosswords expose players to different words, meanings, spelling patterns, and general knowledge topics. They offer an enjoyable way to practise recognizing words and understanding clues.',
  },
  {
    question: 'Are mini crosswords suitable for beginners?',
    answer:
      'Yes. Compact crossword grids are approachable for beginners because they contain fewer clues and a smaller solving area than traditional crossword puzzles.',
  },
  {
    question: 'Can I play mini crosswords online for free?',
    answer:
      'Yes. You can play the interactive Mini Crosswords game directly in your web browser without downloading a separate application.',
  },
  {
    question: 'Does my mini crossword progress save automatically?',
    answer:
      'Yes. The game saves progress automatically in your browser’s local storage, allowing you to return to your puzzle later using the same browser and device.',
  },
  {
    question: 'What should I do if I cannot solve a crossword clue?',
    answer:
      'Try solving the easier clues first. Use the answer length, crossing letters, and clue meaning to narrow down possible words, and tap Hint whenever you need a letter revealed.',
  },
  {
    question: 'What other word puzzles can I play?',
    answer:
      'You can explore 7 Little Words, 5 Little Words, 4 Little Words, Vocabulary, Classroom, and District Quiz through the Word Puzzles Hub.',
  },
];

const DIAGRAM_GRID: Array<Array<string | null>> = [
  ['F', 'J', 'O', 'R', 'D'],
  ['L', null, 'B', null, 'R'],
  ['O', 'P', 'E', 'R', 'A'],
  ['R', null, 'S', null, 'M'],
  ['A', 'R', 'E', 'N', 'A'],
];

const DIAGRAM_NUMBERS: Record<string, string> = {
  '0,0': '1',
  '0,2': '2',
  '0,4': '3',
  '2,0': '4',
  '4,0': '5',
};

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    anchor: 'Play 7 Little Words',
    description: 'Solve seven clues by combining groups of letter chunks.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    anchor: 'Play 5 Little Words',
    description: 'Explore a shorter five-clue word-tile puzzle format.',
  },
  {
    href: '/play/4-little-words',
    title: '4 Little Words',
    anchor: 'Play 4 Little Words',
    description: 'Try a compact four-clue challenge for a quick warm-up.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary',
    anchor: 'Explore vocabulary puzzles',
    description: 'Explore word knowledge, roots, and synonym challenges.',
  },
  {
    href: '/play/classroom-word-puzzles',
    title: 'Classroom',
    anchor: 'Classroom word activities',
    description: 'Discover subject-grouped word packs for study and learning.',
  },
  {
    href: '/play/district-quiz',
    title: 'District Quiz',
    anchor: 'Try the District Quiz',
    description: 'Match iconic global districts and neighborhoods to their cities.',
  },
];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Grid (1–10)',
    detail: 'Switch between ten distinct 5×5 puzzles. Each grid keeps its own saved letters.',
  },
  {
    num: '2',
    title: 'Active Square & Word Highlight',
    detail:
      'Amber marks the square you are typing into; soft green marks every square in the active word.',
  },
  {
    num: '3',
    title: 'Across & Down Clue Panels',
    detail:
      'Click any clue to jump to its first letter. Completed words are crossed off in soft green.',
  },
  {
    num: '4',
    title: 'Check Button',
    detail:
      'Highlights any incorrect filled letters in terracotta without erasing your other entries.',
  },
  {
    num: '5',
    title: 'Hint Button',
    detail:
      'Reveals the next missing or incorrect letter inside your currently active word.',
  },
  {
    num: '6',
    title: 'Reset Button',
    detail:
      'Clears every letter on the current grid so you can replay that puzzle from scratch.',
  },
  {
    num: '7',
    title: 'Progress Bar (0 / 6)',
    detail:
      'Tracks how many of the six clues are completely solved and saves automatically in your browser.',
  },
];

const FEATURES = [
  'Ten numbered 5×5 puzzle grids (60 unique words across the full set)',
  'Compact Across and Down clue lists with live completion strikethrough',
  'Interactive grid with typing, Backspace, arrow-key navigation, and intersection toggling',
  'Built-in Check control that highlights wrong filled letters in terracotta',
  'Per-letter Hint button that reveals the next missing or wrong letter in the active word',
  'Reset button that clears the current grid without wiping other puzzles',
  'Automatic browser-based progress saving via local storage (no account needed)',
  'Clue collections drawn from vocabulary, geography, nature, and everyday objects',
];

export default function MiniCrosswordsArticle() {
  return (
    <article className="mt-12 space-y-10">
      {/* Editorial intro banner with desk illustration */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Are Mini Crosswords?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            Mini crosswords are smaller versions of traditional crossword puzzles.
            Instead of completing a large grid with dozens of clues, players solve a
            compact arrangement of words using Across and Down hints. Each answer
            connects with other words through shared letters, making every correct
            entry useful for solving the remaining clues. This format offers a quick
            and enjoyable way to practise vocabulary, spelling and general knowledge.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Because every puzzle on this page fits on a crisp 5×5 board with six
            intersecting five-letter answers, you can finish a complete grid during a
            short break—whether on a phone or a desktop keyboard.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/mini-crosswords-desk.jpg"
            alt="Minimalist puzzle desk illustration with a blank 5x5 mini crossword grid, fountain pen, sticky note, and teacup"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      {/* H2: How to Play Mini Crosswords + Annotated UI Walkthrough */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play Mini Crosswords
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Every control sits directly inside the board above. Here is a visual
            walkthrough of how each button, highlight, and panel works.
          </p>
        </div>

        {/* Annotated screenshot-faithful UI walkthrough */}
        <figure className="mt-6 rounded-2xl border border-[#D4D1C4] bg-[#F6F5F0] p-4 sm:p-6">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#DFDDD2] p-4 sm:p-5 space-y-4">
            {/* Mock top selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-[#DFDDD2]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[11px] font-bold shrink-0">
                  1
                </span>
                <Grid3X3 className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                <span className="text-[12px] font-bold text-[#14201A]">
                  Select a Grid:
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
                  <span className="px-1.5 font-mono text-[11px] text-[#515F57]">… 10</span>
                </div>
              </div>
              <span className="text-[11px] text-[#515F57] font-medium">
                Nature, Stage &amp; Landforms
              </span>
            </div>

            {/* Mock board row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-[210px] bg-[#14201A] p-2 rounded-xl">
                  <span className="absolute -top-2.5 -left-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] border-2 border-[#FFFDF7] font-mono text-[11px] font-bold z-10">
                    2
                  </span>
                  <div className="grid grid-cols-5 gap-1" aria-hidden="true">
                    {DIAGRAM_GRID.flatMap((row, r) =>
                      row.map((ch, c) => {
                        const key = `${r},${c}`;
                        if (!ch) {
                          return (
                            <div
                              key={key}
                              className="aspect-square rounded bg-[#0D3326]"
                            />
                          );
                        }
                        const isFocus = r === 0 && c === 0;
                        const isWord = r === 0;
                        const isWrong = r === 2 && c === 2;
                        return (
                          <div
                            key={key}
                            className={`relative aspect-square rounded flex items-center justify-center font-mono text-[13px] font-bold border ${
                              isFocus
                                ? 'bg-[#F4C44E] border-[#103F2E] text-[#14201A]'
                                : isWrong
                                ? 'bg-[#FEF3E8] border-[#C2410C] text-[#9A3412]'
                                : isWord
                                ? 'bg-[#E6F4EC] border-[#176B4D] text-[#14201A]'
                                : 'bg-[#FFFDF7] border-[#D4D1C4] text-[#14201A]'
                            }`}
                          >
                            {DIAGRAM_NUMBERS[key] && (
                              <span className="absolute top-0 left-0.5 text-[7px] text-[#515F57] leading-none">
                                {DIAGRAM_NUMBERS[key]}
                              </span>
                            )}
                            {isWrong ? 'X' : ch}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Mock action buttons */}
                <div className="mt-3 w-full max-w-[230px] grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
                  <div className="relative h-8 rounded-lg bg-[#103F2E] text-white inline-flex items-center justify-center gap-1">
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                      4
                    </span>
                    <Check className="w-3 h-3" aria-hidden="true" />
                    Check
                  </div>
                  <div className="relative h-8 rounded-lg bg-white border border-[#D4D1C4] text-[#14201A] inline-flex items-center justify-center gap-1">
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                      5
                    </span>
                    <Lightbulb className="w-3 h-3 text-[#C48B14]" aria-hidden="true" />
                    Hint
                  </div>
                  <div className="relative h-8 rounded-lg bg-white border border-[#D4D1C4] text-[#14201A] inline-flex items-center justify-center gap-1">
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[10px] font-bold border border-[#103F2E]">
                      6
                    </span>
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-3">
                <div className="relative rounded-xl border border-[#D7D9CF] bg-white overflow-hidden">
                  <span className="absolute top-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold">
                    3
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE7DC]">
                    <div>
                      <div className="px-3 py-1.5 bg-[#103F2E] text-[#F4C44E] font-editorial text-[13px] font-bold">
                        Across
                      </div>
                      <ul className="divide-y divide-[#EAE7DC] text-[11px]">
                        <li className="px-3 py-2 bg-[#FCF3D4]/70 border-l-4 border-l-[#F4C44E] text-[#14201A] font-medium">
                          1. Narrow ocean inlet between cliffs
                        </li>
                        <li className="px-3 py-2 bg-[#E9F5EE]/70 text-[#516359] line-through">
                          4. Dramatic musical stage work
                        </li>
                        <li className="px-3 py-2 text-[#14201A]">
                          5. Enclosed sports or concert venue
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="px-3 py-1.5 bg-[#103F2E] text-[#F4C44E] font-editorial text-[13px] font-bold">
                        Down
                      </div>
                      <ul className="divide-y divide-[#EAE7DC] text-[11px]">
                        <li className="px-3 py-2 text-[#14201A]">
                          1. Plant life of a region
                        </li>
                        <li className="px-3 py-2 text-[#14201A]">
                          2. Very overweight
                        </li>
                        <li className="px-3 py-2 text-[#14201A]">
                          3. Serious play or tense story
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Color legend */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#515F57] px-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-[#F4C44E] border border-[#103F2E]" aria-hidden="true" />
                    Active square
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-[#E6F4EC] border border-[#176B4D]" aria-hidden="true" />
                    Active word
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-[#FEF3E8] border border-[#C2410C]" aria-hidden="true" />
                    Needs revision (Check)
                  </span>
                </div>

                {/* Mock progress bar */}
                <div className="relative px-3.5 py-2.5 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#103F2E]">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[10px] font-bold shrink-0">
                      7
                    </span>
                    <Trophy className="w-4 h-4 text-[#D9A426]" aria-hidden="true" />
                    Solve all 6 intersecting clues
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#103F2E] tabular-nums">
                    1 / 6
                  </span>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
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
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Select a Puzzle Grid
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Choose any numbered tab from 1 to 10 in the <strong>Select a Grid</strong>{' '}
              bar at the top of the board. Each selection loads a distinct 5×5
              collection of vocabulary, nature, and everyday-knowledge clues, and your
              entries are saved separately for each grid.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Read the Across and Down Clues
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Across clues correspond to horizontal five-letter answers running left to
              right. Down clues correspond to vertical five-letter answers running top to
              bottom. Click any clue in either list to jump straight to its starting
              square.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Enter Your Answers
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Select a cell in the crossword grid and type a letter. The cursor advances
              automatically through the active word. Use <strong>Backspace</strong> to
              step backward, arrow keys to move between squares, or click an
              intersecting square a second time to toggle between Across and Down.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Check Your Answers
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Check</strong> to verify every letter you have typed so far.
              Any incorrect filled square is outlined in terracotta so you can fix just
              those letters without disturbing your correct entries.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Use Hints When Needed
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Hint</strong> while a word is highlighted. The hint reveals
              one exact letter—specifically the first empty or incorrect square inside
              your currently active word—and moves focus there so you can keep solving.
            </p>
          </div>

          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Reset a Puzzle
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Reset</strong> whenever you want a clean slate on the current
              grid. It clears all entered letters for that specific puzzle only; progress
              saved on the other nine grids remains intact in your browser.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Understanding Across and Down Clues */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Understanding Across and Down Clues
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Every mini crossword grid on this page uses a classic waffle layout where
              three horizontal words cross three vertical words at nine shared squares.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4">
                <p className="inline-flex items-center gap-1.5 font-editorial text-[18px] font-bold text-[#103F2E]">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  Across clues
                </p>
                <ul className="mt-2 space-y-1.5 text-[14px] text-[#2B4337] list-disc pl-5">
                  <li>Answers run horizontally on rows 1, 3, and 5.</li>
                  <li>They are read and solved from left to right.</li>
                  <li>Shared letters confirm intersecting Down answers.</li>
                </ul>
              </div>

              <div className="rounded-xl bg-[#FCF3D4] border border-[#E9D79B] p-4">
                <p className="inline-flex items-center gap-1.5 font-editorial text-[18px] font-bold text-[#6E4900]">
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  Down clues
                </p>
                <ul className="mt-2 space-y-1.5 text-[14px] text-[#543A06] list-disc pl-5">
                  <li>Answers run vertically on columns 1, 3, and 5.</li>
                  <li>They intersect cleanly with all three Across words.</li>
                  <li>Crossing letters narrow down uncertain choices quickly.</li>
                </ul>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[260px] bg-[#14201A] p-2.5 rounded-2xl shadow-[0_6px_0_0_#0A2A1E]">
              <div
                className="grid grid-cols-5 gap-1.5"
                role="img"
                aria-label="Example 5x5 mini crossword diagram showing Across words FJORD, OPERA, ARENA intersecting with Down words FLORA, OBESE, DRAMA"
              >
                {DIAGRAM_GRID.flatMap((row, r) =>
                  row.map((ch, c) => {
                    const key = `${r},${c}`;
                    if (!ch) {
                      return (
                        <div
                          key={key}
                          className="aspect-square rounded-lg bg-[#0D3326]"
                        />
                      );
                    }
                    const isIntersection = r % 2 === 0 && c % 2 === 0;
                    const isAcrossOnly = r % 2 === 0 && c % 2 === 1;
                    return (
                      <div
                        key={key}
                        className={`relative aspect-square rounded-lg flex items-center justify-center font-mono text-[18px] font-bold border-2 ${
                          isIntersection
                            ? 'bg-[#F4C44E] border-[#B48312] text-[#14201A]'
                            : isAcrossOnly
                            ? 'bg-[#E6F4EC] border-[#176B4D] text-[#103F2E]'
                            : 'bg-[#FFFDF7] border-[#D4D1C4] text-[#14201A]'
                        }`}
                      >
                        {DIAGRAM_NUMBERS[key] && (
                          <span className="absolute top-0.5 left-1 font-mono text-[9px] font-bold text-[#515F57] leading-none">
                            {DIAGRAM_NUMBERS[key]}
                          </span>
                        )}
                        {ch}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            <figcaption className="mt-3 text-center text-[12px] text-[#515F57] max-w-[260px]">
              <strong>Grid 1 example:</strong> Amber squares mark the nine shared
              intersections where Across and Down words meet.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* H2: Tips for Solving Mini Crossword Puzzles */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving Mini Crossword Puzzles
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Start With the Easiest Clues
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Answer familiar words first. Straightforward clues immediately fill in
              useful crossing letters for the rest of the 5×5 grid.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Use Intersecting Letters
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Look closely at the three letters shared by every Across and Down word.
              Even a single confirmed vowel or rare consonant removes dozens of guesses.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Think About Different Word Meanings
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A clue might point to a place, object, action, or descriptive word. Check
              the clue&rsquo;s phrasing—plural nouns and verbs match the answer&rsquo;s
              form.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Pay Attention to Answer Length
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Counting available squares instantly rules out synonyms that are too short
              or too long. Every word in these 5×5 mini grids fits five letters cleanly.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5 md:col-span-2 lg:col-span-2">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Revisit Difficult Clues
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              If a clue feels tricky on your first pass, skip to a crossing entry and
              come back once one or two letters are locked in. Returning with partial
              letters often makes the answer jump straight off the board.
            </p>
          </div>
        </div>
      </section>

      {/* H2: What Makes These Mini Crosswords Different? + H2: Vocabulary Practice */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            What Makes These Mini Crosswords Different?
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57]">
            Built specifically for calm, distraction-free browser play, each feature
            matches what is live inside the grid above:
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
              Mini Crosswords and Vocabulary Practice
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Because mini crosswords pack varied subjects into just six clues per
              round, solving them regularly exposes players to a wide mix of everyday
              language in a manageable format:
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#515F57] list-disc pl-5">
              <li>New vocabulary words and concise definitions</li>
              <li>Word meanings, near-synonyms, and parts of speech</li>
              <li>Geography, landforms, and natural-world terminology</li>
              <li>Everyday objects, music, and literary terms</li>
              <li>Spelling accuracy reinforced through crossing letters</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <BookOpen className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[13px] text-[#1E3B2E] leading-snug">
                Looking for a printable-style reference?
              </p>
            </div>
            <Link
              href="/blog/how-to-play-mini-crosswords"
              className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
            >
              Learn how to play mini crosswords
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>

      {/* H2: Explore More Word Puzzles */}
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

      {/* H2: Frequently Asked Questions (all 14 Q&As synced with FAQPage JSON-LD; 8 shown initially) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About Mini Crosswords
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Quick answers covering Across and Down clues, keyboard navigation, Check,
            Hint, Reset, progress saving, and more puzzles on the site.
          </p>
        </div>
        <ExpandableFaqAccordion items={MINI_CROSSWORDS_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
