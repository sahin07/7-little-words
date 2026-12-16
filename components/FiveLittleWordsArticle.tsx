import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Delete,
  Globe,
  Leaf,
  Lightbulb,
  ListChecks,
  Package,
  PawPrint,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  Type,
  X,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface FiveWordsFaqItem {
  question: string;
  answer: string;
}

export const FIVE_WORDS_FAQS: FiveWordsFaqItem[] = [
  {
    question: 'What is 5 Little Words?',
    answer:
      '5 Little Words is an interactive word puzzle game that challenges you to solve five clues using a bank of scrambled multi-letter chunk tiles. Each clue describes a word, and your goal is to identify the correct answer by selecting the required chunks in order. It combines vocabulary knowledge, word recognition, and straightforward puzzle-solving in a compact format.',
  },
  {
    question: 'How do you play 5 Little Words online?',
    answer:
      'To play, select one of the five numbered practice rounds and read the clues displayed on the screen. Choose a clue, check its required letter count, and tap the letter-chunk tiles that build the correct word inside the word tray. As soon as your chunks match any remaining unsolved clue, the game solves it automatically. Continue until all five clues are complete.',
  },
  {
    question: 'How many clues are included in each puzzle?',
    answer:
      'Every 5 Little Words round contains five separate clues. Each clue has its own answer and specified letter count, and you need to solve all five words to complete the round.',
  },
  {
    question: 'How many puzzles can I play?',
    answer:
      'The 5 Little Words page currently provides five selectable practice puzzles numbered 1 through 5. Each round offers a different set of clues, giving you multiple opportunities to practise your word-solving skills.',
  },
  {
    question: 'Do I need to enter answers using my keyboard?',
    answer:
      'No. You do not need to type complete answers. The game uses an interactive letter-chunk tile system: tap the available tiles in order to build the word inside the tray, and tap a selected chunk, Backspace, or X anytime to undo.',
  },
  {
    question: 'How do I know how many letters an answer needs?',
    answer:
      'Each clue displays its exact required letter count right beside the description. For example, if a clue shows 8 letters, your combined chunks must form an 8-letter word. Use that count to narrow down possible answers before selecting tiles.',
  },
  {
    question: 'Are answers checked automatically?',
    answer:
      'Yes. As soon as your selected letter chunks spell an exact match for any remaining unsolved clue, the game automatically marks that clue solved and locks its tiles so you can focus smoothly on the remaining words.',
  },
  {
    question: 'What is the Check button used for?',
    answer:
      'The Check button tests the word currently assembled in your word tray against the remaining unsolved clues and displays immediate feedback. Completed exact matches are also checked and accepted automatically while you build.',
  },
  {
    question: 'What does the Shuffle button do?',
    answer:
      'The Shuffle button rearranges the available letter-chunk tiles into a fresh visual order without changing the clues or clearing any solved words. Seeing tiles in a new layout makes it easier to notice syllable pairs and familiar word patterns.',
  },
  {
    question: 'How does the Hint button help?',
    answer:
      'The Hint button focuses your active clue and highlights the next missing letter-chunk tile needed for that word with an amber ring and a helpful feedback message, guiding you forward without spoiling the entire puzzle at once.',
  },
  {
    question: 'Can I reset a puzzle and start again?',
    answer:
      'Yes. If no clues are solved yet, Reset clears your word tray immediately. Once one or more clues are solved, click Reset twice to confirm and restart only the current puzzle—your progress on the other four rounds stays saved.',
  },
  {
    question: 'What is the best strategy for solving 5 Little Words?',
    answer:
      'Start by reading all five clues and solving the ones you recognize immediately. Check each required letter count, think of synonyms, and look for familiar prefixes or endings. Locking easier clues first shrinks the remaining tile bank and makes the rest of the round much easier.',
  },
  {
    question: 'What should I do if I cannot solve a clue?',
    answer:
      'Read the clue again and consider alternative meanings or synonyms. Think about related animals, plants, places, everyday objects, or descriptive words matching the required letter count. Try Shuffle to view the tiles differently, and tap Hint if you want the next missing chunk highlighted.',
  },
  {
    question: 'Is 5 Little Words suitable for beginners?',
    answer:
      'Yes. The clean five-clue layout and selectable letter-chunk tiles make it easy to pick up right away. Beginners can start with familiar clues, rely on exact letter counts, and use Shuffle or Hint whenever needed.',
  },
  {
    question: 'Does 5 Little Words help improve vocabulary?',
    answer:
      'Word puzzles offer an enjoyable way to practise vocabulary, spelling, and word recognition. Interpreting clues and matching definitions with multi-letter chunks reinforces how familiar and unfamiliar words are constructed.',
  },
  {
    question: 'Is 5 Little Words a daily puzzle game?',
    answer:
      'No. This page offers five selectable self-paced practice puzzles rather than daily puzzle releases, so you can play any round in any order whenever you like.',
  },
  {
    question: 'Does my puzzle progress save automatically?',
    answer:
      'Yes. Solved clues and round completion save automatically in your browser’s local storage on the same device and browser. You can switch between 5 Little Words, Mini Crosswords, and other supported formats without losing your progress.',
  },
  {
    question: 'Can I play 5 Little Words on my mobile phone?',
    answer:
      'Yes. The page uses a responsive layout with clearly visible clues and touch-friendly letter tiles, so you can play 5 Little Words directly in a mobile or tablet web browser as well as on desktop.',
  },
  {
    question: 'What is the difference between 5 Little Words and 4 Little Words?',
    answer:
      'The main difference is the number of clues per round. 5 Little Words contains five clues across five practice rounds, while 4 Little Words contains four clues across five compact practice rounds. Both use selectable multi-letter chunk tiles.',
  },
  {
    question: 'What is the difference between 5 Little Words and 7 Little Words?',
    answer:
      '5 Little Words features five clues per round across five practice puzzles, while 7 Little Words features seven clues per sheet across eleven larger puzzles. Both use the same interactive letter-chunk tile system, with 5 Little Words offering a shorter middle-ground session.',
  },
  {
    question: 'Can I play other word puzzles on this website?',
    answer:
      'Yes. The Word Puzzles Hub includes 7 Little Words, 4 Little Words, Mini Crosswords, Vocabulary, Classroom, and District Quiz—all accessible directly from the hub and the puzzle switcher above the board.',
  },
  {
    question: 'Is 5 Little Words free to play?',
    answer:
      'Yes. All five 5 Little Words practice rounds are free to play directly in your browser with no account, sign-up, or subscription required.',
  },
  {
    question: 'Do I need to download an application to play?',
    answer:
      'No separate app or download is needed. Open the 5 Little Words page in any modern web browser on desktop, tablet, or mobile to start solving right away.',
  },
  {
    question: 'Where can I find more help with 5 Little Words?',
    answer:
      'Visit the dedicated How to Play 5 Little Words guide for a walkthrough of puzzle selection, clues, and controls, or read the How to Solve 5 Little Words guide for practical strategies and tips.',
  },
];

const SAMPLE_CHUNKS = ['BOS', 'PO', 'RUS', 'MO', 'OR', 'HEN'];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Puzzle (1–5)',
    detail:
      'Switch between five self-paced practice puzzles. Each round keeps its own solved progress.',
  },
  {
    num: '2',
    title: 'Five-Clue Ledger & Length',
    detail:
      'Click any clue to focus it. Each row shows the exact required letter count and crosses off when solved.',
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
      'Tests the assembled word in your tray against remaining unsolved clues and displays feedback.',
  },
  {
    num: '5',
    title: 'Letter-Chunk Tile Bank',
    detail:
      'Tap multi-letter tiles to form each word. Once a clue is solved, its tiles lock and gray out.',
  },
  {
    num: '6',
    title: 'Shuffle Button',
    detail:
      'Rearranges the tile bank into a fresh layout without clearing any solved clues.',
  },
  {
    num: '7',
    title: 'Hint Button',
    detail:
      'Focuses your active clue and highlights the next missing chunk tile with an amber ring.',
  },
  {
    num: '8',
    title: 'Reset Button',
    detail:
      'Clears your tray immediately, or uses a two-click confirmation when solved clues exist.',
  },
];

const CLUE_SUBJECTS = [
  {
    icon: PawPrint,
    title: 'Animals',
    text: 'Birds, wildlife, and familiar species paired with compact descriptive cues.',
  },
  {
    icon: Leaf,
    title: 'Nature',
    text: 'Trees, houseplants, landforms, and outdoor terms drawn from everyday reading.',
  },
  {
    icon: Globe,
    title: 'Geography',
    text: 'Straits, waterways, regions, and notable places across the world.',
  },
  {
    icon: Package,
    title: 'Everyday Objects',
    text: 'Household items, tools, materials, and classic keepsakes you can visualize quickly.',
  },
  {
    icon: Type,
    title: 'Vocabulary',
    text: 'Descriptive adjectives, action words, and crisp synonym prompts.',
  },
];

const FEATURES = [
  'Five selectable 5-clue practice puzzles—ideal for a balanced coffee-break session',
  'Five clear clues per round with exact letter-count guides beside every prompt',
  'Multi-letter chunk tiles with instant auto-check on any exact unsolved match',
  'Manual Check button to verify the word currently built inside your tray',
  'Shuffle control to rearrange leftover tiles without disturbing solved clues',
  'Hint button highlighting the next missing chunk tile for your active clue',
  'Two-step Reset confirmation protecting solved progress on active rounds',
  'Automatic browser-based progress saving via local storage (no account needed)',
];

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    anchor: 'Play 7 Little Words',
    description: 'Step up to eleven classic seven-clue letter-chunk puzzle sheets.',
  },
  {
    href: '/play/4-little-words',
    title: '4 Little Words',
    anchor: 'Play 4 Little Words',
    description: 'Enjoy a faster four-clue sprint across five compact practice rounds.',
  },
  {
    href: '/play/mini-crosswords',
    title: 'Mini Crosswords',
    anchor: 'Play Mini Crosswords',
    description: 'Solve ten interactive 5×5 grids with Across and Down clues.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary',
    anchor: 'Explore vocabulary puzzles',
    description: 'Build word knowledge with definition, root, and synonym challenges.',
  },
  {
    href: '/play/classroom-word-puzzles',
    title: 'Classroom',
    anchor: 'Classroom word activities',
    description: 'Work through subject-themed educational puzzle packs.',
  },
  {
    href: '/play/district-quiz',
    title: 'District Quiz',
    anchor: 'Try the District Quiz',
    description: 'Match iconic global districts and quarters to their home cities.',
  },
];

export default function FiveLittleWordsArticle() {
  return (
    <article className="mt-12 space-y-10">
      {/* 1. Intro Card — What Is 5 Little Words? + preview image */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Is 5 Little Words?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            5 Little Words is an interactive word-tile puzzle that sits right in the
            sweet spot between a quick warm-up and a full seven-clue sheet. Each round
            presents five short clues alongside a scrambled bank of multi-letter chunk
            tiles—and your task is to combine those chunks to reveal all five answers.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Because answers do not cross one another like a crossword grid, you can
            focus on whichever clue stands out first. As each word clicks into place,
            its tiles lock permanently, leaving a smaller, easier pool for the clues
            that remain across five self-paced practice puzzles.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/5-little-words-game-preview.jpg"
            alt="5 Little Words online puzzle showing five clues and selectable letter tiles."
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      {/* 2. How to Play 5 Little Words + Annotated 5-Clue Board Walkthrough */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play 5 Little Words
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Every control sits directly inside the five-clue board above. Follow this
            annotated walkthrough to see how the puzzle selector, clue list, word tray,
            and helper buttons work together.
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
                5 practice puzzles
              </span>
            </div>

            {/* Mock 2-col board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: 5-Clue Ledger */}
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#D7D9CF] bg-white">
                <span className="absolute top-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold z-10">
                  2
                </span>
                <div className="px-3.5 py-2.5 bg-[#103F2E] text-white flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-[#F4C44E]" aria-hidden="true" />
                  <span className="font-editorial text-[14px] font-bold">Puzzle 1</span>
                </div>
                <ul className="divide-y divide-[#EAE7DC] text-[12px]" aria-hidden="true">
                  <li className="px-3.5 py-2 bg-[#FCF3D4]/70 border-l-4 border-l-[#F4C44E] flex justify-between gap-2">
                    <span className="font-medium text-[#14201A]">1. Turkish strait</span>
                    <span className="font-mono text-[11px] text-[#515F57]">8 letters</span>
                  </li>
                  <li className="px-3.5 py-2 bg-[#E9F5EE]/70 flex justify-between gap-2 text-[#516359]">
                    <span className="line-through">2. Completed clue</span>
                    <span className="font-mono text-[11px]">Solved</span>
                  </li>
                  <li className="px-3.5 py-2 flex justify-between gap-2 text-[#14201A]">
                    <span>3. Chicken-sized rail</span>
                    <span className="font-mono text-[11px] text-[#515F57]">7 letters</span>
                  </li>
                  <li className="px-3.5 py-2 flex justify-between gap-2 text-[#14201A]">
                    <span>4. Swiss cheese plant</span>
                    <span className="font-mono text-[11px] text-[#515F57]">8 letters</span>
                  </li>
                  <li className="px-3.5 py-2 flex justify-between gap-2 text-[#14201A]">
                    <span>5. Fifth clue</span>
                    <span className="font-mono text-[11px] text-[#515F57]">6 letters</span>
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
                        BOS
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F4C44E] font-mono text-[11px] font-bold text-[#14201A]">
                        PO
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
                Complete all 5 clues to finish the puzzle!
              </span>
              <span className="font-mono text-[11px] font-bold tabular-nums">1 / 5</span>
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
              Pick a Practice Puzzle
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Select any number from 1 to 5 at the top of the board. Each choice loads a
              fresh five-clue sheet and its corresponding bank of scrambled letter
              chunks—no waiting for a daily timer.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Scan All Five Clues First
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Read through every description and letter count before placing tiles.
              Spotting one confident answer early narrows down the entire remaining bank.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Tap Letter-Chunk Tiles
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Build each answer inside the word tray by tapping multi-letter chunks in
              left-to-right order. Tap a selected tile, Backspace, or X anytime to step
              back and adjust.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Auto-Check or Press Check
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              As soon as your assembled chunks match any remaining unsolved clue, the
              board solves it automatically and locks those tiles. Use{' '}
              <strong>Check</strong> anytime for instant feedback on your current tray.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Rearrange with Shuffle or Hint
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Tap <strong>Shuffle</strong> to view leftover tiles in a fresh order
              without losing progress, or tap <strong>Hint</strong> to spotlight the next
              missing chunk tile for your active clue with an amber ring.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Reset Only the Active Round
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              When no clues are solved yet, <strong>Reset</strong> clears your tray on
              the first click. Once one or more clues are solved, click Reset twice to
              confirm and restart just the current puzzle.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full-width Mechanic & Subject Explainer */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How the Letter Tiles Work &amp; Understanding the Five Clues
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
              Multi-Letter Chunk Assembly
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Instead of typing single letters, you tap pre-grouped chunk tiles (such as{' '}
              <span className="font-mono font-semibold text-[#14201A]">BOS</span>,{' '}
              <span className="font-mono font-semibold text-[#14201A]">PO</span>, and{' '}
              <span className="font-mono font-semibold text-[#14201A]">RUS</span>) to
              snap words together quickly inside the tray.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              Locked Tiles Narrow the Board
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Every tile belongs to one unique answer in the five-clue sheet. Once you
              solve a word, its chunks lock and dim—making the remaining unsolved clues
              steadily faster to deduce.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {CLUE_SUBJECTS.map((subject) => {
            const Icon = subject.icon;
            return (
              <div
                key={subject.title}
                className="rounded-xl border border-[#E4E1D6] bg-white p-4 flex flex-col gap-2"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E6F4EC] text-[#103F2E]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-editorial text-[17px] font-bold text-[#14201A]">
                  {subject.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#515F57]">
                  {subject.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Full-width Tips for Solving 5 Little Words */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving 5 Little Words
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Solve confident anchors first',
              text: 'Pick the clue you recognize right away out of the five. Locking even one long word removes several chunks from play immediately.',
            },
            {
              title: 'Match exact letter counts',
              text: 'Check the letter count beside every clue to rule out shorter or longer synonyms before building in the tray.',
            },
            {
              title: 'Spot prefixes and suffixes',
              text: 'Familiar endings like -TION, -MENT, -OUS, or -ING and openings like UN- or RE- make multi-chunk seams jump off the screen.',
            },
            {
              title: 'Pay attention to word form',
              text: 'Plural clues require plural answers, and descriptive clues lean toward adjectives—match grammar to eliminate distracting chunks.',
            },
            {
              title: 'Shuffle to break tunnel vision',
              text: 'When tiles stop lining up visually, tap Shuffle to view the remaining chunks in a brand-new order without losing solved words.',
            },
            {
              title: 'Save Hint for the final clue',
              text: 'If one stubborn word stays hidden after four are solved, tap Hint to spotlight the next missing chunk tile instead of guessing blindly.',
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

      {/* 5. 2-column Features & Why Play 5 Little Words + Dedicated Guide Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            What Makes These 5 Little Words Puzzles Different?
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57]">
            Every feature described here matches the exact live controls inside the
            five-clue game board above:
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
              Why Play 5 Little Words?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Five clues hit a rewarding middle ground: more depth and tile deduction
              than a four-clue warm-up, yet quick enough to wrap up during a relaxed
              coffee break. Rotating clue subjects keep every practice round varied and
              engaging without feeling overwhelming.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#515F57] list-disc pl-5">
              <li>Five practice rounds you can play in any order at your own pace</li>
              <li>Balanced mix of animals, nature, geography, objects, and vocabulary</li>
              <li>Zero timers, no sign-ups, and clean browser-based saving</li>
              <li>Ideal bridge between 4 Little Words and 7 Little Words</li>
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
                href="/blog/how-to-play-5-little-words"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                Read Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/how-to-solve-5-little-words"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                Need Help?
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
              Ready for a different challenge? Switch to any of the other playable word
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

      {/* 7. Frequently Asked Questions (24 Q&As synced 1:1 with FAQPage JSON-LD; 8 shown initially) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About 5 Little Words
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Complete answers covering the five-clue rules, multi-letter chunk tiles,
            Check, Shuffle, Hint, Reset, mobile access, and saved progress. Looking for
            more detail? Explore the{' '}
            <Link
              href="/blog/how-to-play-5-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              How to Play guide
            </Link>
            ,{' '}
            <Link
              href="/blog/how-to-solve-5-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              How to Solve guide
            </Link>
            ,{' '}
            <Link
              href="/play/4-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              4 Little Words
            </Link>
            ,{' '}
            <Link
              href="/play/7-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              7 Little Words
            </Link>
            , or the{' '}
            <Link href="/play" className="font-semibold text-[#103F2E] hover:underline">
              Word Puzzles Hub
            </Link>
            .
          </p>
        </div>
        <ExpandableFaqAccordion items={FIVE_WORDS_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
