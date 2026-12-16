import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Delete,
  Feather,
  FlaskConical,
  Languages,
  Lightbulb,
  ListChecks,
  MessageSquareQuote,
  Puzzle,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface VocabularyFaqItem {
  question: string;
  answer: string;
}

export const VOCABULARY_FAQS: VocabularyFaqItem[] = [
  {
    question: 'What is Vocabulary Builder?',
    answer:
      'Vocabulary Builder is an interactive word puzzle game where you solve clues using vocabulary knowledge, word meanings, and language concepts by combining scrambled multi-letter chunk tiles.',
  },
  {
    question: 'How many clues are in each puzzle?',
    answer:
      'Each puzzle contains seven clues that you need to solve to complete the round.',
  },
  {
    question: 'How many puzzle sets are available?',
    answer:
      'The game currently offers four labelled practice packs: Meanings, Idioms, Literature, and Roots.',
  },
  {
    question: 'How do you play Vocabulary Builder?',
    answer:
      'Read a clue, check its exact letter count, and tap multi-letter chunk tiles in order to form the answer inside the word tray. As soon as your chunks match any remaining unsolved clue, the game automatically marks it solved.',
  },
  {
    question: 'What types of vocabulary clues are included?',
    answer:
      'Across the four practice sets, clues cover word meanings, opposite meanings, literature, poetry, idioms, expressions, and scientific or language terminology.',
  },
  {
    question: 'Does Vocabulary Builder include Latin root words?',
    answer:
      'Yes. The puzzles feature vocabulary built around Latin and Greek roots, prefixes, and suffixes—such as REFRACT-, BARO-, DIS-, and -TION—to help you recognize word-building elements.',
  },
  {
    question: 'Can I practise synonyms and antonyms?',
    answer:
      'Yes. The game includes clues about word meanings and opposite meanings (such as antonyms), helping you practise related vocabulary relationships.',
  },
  {
    question: 'Are literature and poetry questions included?',
    answer:
      'Yes. Some clues refer to authors, literary works, poetry forms, and storytelling concepts—for example, classic storytellers, brief moral tales, and humorous five-line poems.',
  },
  {
    question: 'What does the letter length beside a clue mean?',
    answer:
      'It tells you the exact number of letters required to complete that answer, helping you narrow down possible words before selecting chunk tiles.',
  },
  {
    question: 'Does the game automatically check answers?',
    answer:
      'Yes. As soon as your selected chunk tiles spell an exact match for any remaining unsolved clue, the game automatically accepts the answer and locks those tiles.',
  },
  {
    question: 'What does the Check button do?',
    answer:
      'The Check button tests the word currently assembled in your word tray against the remaining unsolved clues and displays immediate feedback.',
  },
  {
    question: 'What is the Hint button for?',
    answer:
      'The Hint button focuses your active clue and highlights the next missing letter-chunk tile needed for that word with an amber ring and a helpful feedback message.',
  },
  {
    question: 'Can I shuffle the letter tiles?',
    answer:
      'Yes. Use the Shuffle button to rearrange the available letter-chunk tiles into a fresh visual order without clearing any solved clues.',
  },
  {
    question: 'Can I reset a puzzle?',
    answer:
      'Yes. If no clues are solved yet, Reset clears your word tray right away. Once one or more clues are solved, click Reset twice to confirm and restart only the current pack.',
  },
  {
    question: 'Does Vocabulary Builder save my progress?',
    answer:
      'Yes. Solved clues and pack completion save automatically in your browser’s local storage on the same device and browser.',
  },
  {
    question: 'Can beginners play Vocabulary Builder?',
    answer:
      'Yes. You can work through the clues at your own pace, start with familiar definitions, and use Shuffle or Hint whenever you need assistance.',
  },
  {
    question: 'Can Vocabulary Builder help improve vocabulary?',
    answer:
      'Practising word meanings, definitions, idioms, roots, and language concepts in an active puzzle format helps strengthen vocabulary knowledge and word recognition.',
  },
  {
    question: 'Is Vocabulary Builder a daily puzzle?',
    answer:
      'No. This page offers four selectable self-paced practice sets rather than a scheduled daily puzzle.',
  },
  {
    question: 'What happens when I solve all seven clues?',
    answer:
      'Completing all seven clues finishes the current practice pack, fills the progress strip to 7 / 7, and saves your completed status automatically so you can move on to the next pack.',
  },
  {
    question: 'Where can I find more word games?',
    answer:
      'Visit the Word Puzzles Hub to explore other games, including 7 Little Words, 5 Little Words, 4 Little Words, Mini Crosswords, Classroom, and District Quiz.',
  },
];

const SAMPLE_CHUNKS = ['DIS', 'HON', 'EST', 'LIM', 'ER', 'ICK'];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Practice Pack',
    detail:
      'Switch between Meanings, Idioms, Literature, and Roots. Each pack saves solved clues independently.',
  },
  {
    num: '2',
    title: 'Seven-Clue Ledger & Length',
    detail:
      'Click any row to focus it. Each clue lists its exact required letter count and strikes off when solved.',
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
      'Tests the word assembled in your tray against remaining unsolved clues and shows feedback.',
  },
  {
    num: '5',
    title: 'Letter-Chunk Tile Bank',
    detail:
      'Tap multi-letter tiles to build each term. Solved clues lock and dim their chunks automatically.',
  },
  {
    num: '6',
    title: 'Shuffle Button',
    detail:
      'Rearranges remaining chunks into a fresh visual order without losing solved clues.',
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
      'Clears your tray right away, or uses a two-click confirm when solved clues exist.',
  },
];

const CLUE_CATEGORIES = [
  {
    icon: Languages,
    title: 'Word Meanings & Definitions',
    text: 'Prompts describing what a word means without naming it—for example, “Untruthful” (DISHONEST).',
  },
  {
    icon: Compass,
    title: 'Synonyms & Antonyms',
    text: 'Clues testing similar or opposite meanings, such as “Word with opposite meaning” (ANTONYM).',
  },
  {
    icon: BookOpen,
    title: 'Literature & Authors',
    text: 'Classic books, storytellers, and narrative forms—like “Little Mermaid author” (ANDERSEN).',
  },
  {
    icon: Feather,
    title: 'Poetry & Literary Forms',
    text: 'Terms for verse and structure, such as “Humorous five-line poem” (LIMERICK) or “Brief moral story” (PARABLE).',
  },
  {
    icon: MessageSquareQuote,
    title: 'Idioms & Expressions',
    text: 'Everyday English phrases whose meaning extends beyond individual words—like “Sudden change in life” (UPHEAVAL).',
  },
  {
    icon: FlaskConical,
    title: 'Language & Science Terms',
    text: 'Focused subject vocabulary such as “Bending of light rays” (REFRACTION) or “Atmospheric pressure gauge” (BAROMETER).',
  },
];

const WORD_PARTS = [
  {
    label: 'Latin Roots',
    examples: 'REFRACT · BARO · CHRON',
    text: 'A root anchors a word’s core meaning. Many English terms preserve roots from Latin or Greek—making related families easier to spot across unfamiliar clues.',
  },
  {
    label: 'Prefixes',
    examples: 'UN- · DIS- · RE- · ANTI-',
    text: 'Placed at the start of a word to flip or shift its sense—like “un-” in unhappy or “dis-” in dishonest, signaling negation before you even scan the rest of the bank.',
  },
  {
    label: 'Suffixes',
    examples: '-FUL · -TION · -MENT · -OUS',
    text: 'Added at the end to mark grammatical role. Seeing “-ful” (helpful) or “-tion” (refraction) helps you match part of speech and lock down the ending chunk first.',
  },
];

const FEATURES = [
  'Four selectable practice packs focused on vocabulary, language, and subject terminology',
  'Seven descriptive clues per pack with exact letter-count guides beside every prompt',
  'Multi-letter chunk tiles with instant auto-check on any exact unsolved match',
  'Manual Check control to verify the chunks currently sitting inside your word tray',
  'Shuffle button to rearrange leftover tiles visually without clearing solved clues',
  'Hint button highlighting the next missing chunk tile with an amber ring and message',
  'Two-step Reset confirmation protecting solved progress on active packs',
  'Automatic browser-based progress saving via local storage (no account needed)',
];

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    anchor: 'Play 7 Little Words',
    description: 'Solve eleven classic seven-clue sheets using scrambled letter chunks.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    anchor: 'Play 5 Little Words',
    description: 'Tackle five clues across five balanced coffee-break practice rounds.',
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
    href: '/play/classroom-word-puzzles',
    title: 'Classroom',
    anchor: 'Classroom word activities',
    description: 'Explore subject-themed educational puzzle packs for study or class.',
  },
  {
    href: '/play/district-quiz',
    title: 'District Quiz',
    anchor: 'Try the District Quiz',
    description: 'Match iconic global districts and quarters to their home cities.',
  },
];

export default function VocabularyBuilderArticle() {
  return (
    <article className="mt-12 space-y-10">
      {/* 1. Intro Card — What Is Vocabulary Builder? + preview image */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Is Vocabulary Builder?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            Vocabulary Builder is an interactive word puzzle designed to explore English
            vocabulary through meanings, context, and language concepts. Across four
            selectable practice packs, each round presents seven clues drawn from topics
            such as definitions, expressions and idioms, literature, poetry, and
            scientific terminology.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Unlike general word-tile games, every pack here puts education and language
            discovery front and center—pairing crisp descriptions with exact letter
            counts and scrambled multi-letter chunk tiles so you can actively connect
            meanings, word roots, and spellings at your own pace.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/vocabulary-builder-game-preview.jpg"
            alt="Vocabulary Builder online game showing seven vocabulary clues and selectable letter tiles."
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      {/* 2. How to Play Vocabulary Builder + Annotated 7-Clue Board Walkthrough */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play Vocabulary Builder
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Every control lives directly inside the seven-clue board above. Follow this
            annotated walkthrough to see how pack selection, vocabulary clues, the word
            tray, and helper buttons work together.
          </p>
        </div>

        {/* Annotated board diagram grounded in real Pack 1 vocabulary clues */}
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
                  Select a Pack:
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {['Meanings', 'Idioms', 'Literature', 'Roots'].map((label, i) => (
                    <span
                      key={label}
                      className={`px-2 h-7 rounded-lg font-sans text-[10px] font-bold inline-flex items-center justify-center ${
                        i === 0
                          ? 'bg-[#103F2E] text-white'
                          : 'bg-[#F3F1E9] text-[#515F57] border border-[#DDDAD0]'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
              <span className="text-[11px] text-[#515F57] font-medium">
                4 vocabulary packs
              </span>
            </div>

            {/* Mock 2-col board */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: 7-Clue Ledger */}
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#D7D9CF] bg-white">
                <span className="absolute top-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold z-10">
                  2
                </span>
                <div className="px-3.5 py-2.5 bg-[#103F2E] text-white flex items-center gap-2">
                  <ListChecks className="w-4 h-4 text-[#F4C44E]" aria-hidden="true" />
                  <span className="font-editorial text-[14px] font-bold">Pack 1</span>
                </div>
                <ul className="divide-y divide-[#EAE7DC] text-[12px]" aria-hidden="true">
                  <li className="px-3.5 py-1.5 bg-[#FCF3D4]/70 border-l-4 border-l-[#F4C44E] flex justify-between gap-2">
                    <span className="font-medium text-[#14201A]">1. Untruthful</span>
                    <span className="font-mono text-[11px] text-[#515F57]">9 letters</span>
                  </li>
                  <li className="px-3.5 py-1.5 bg-[#E9F5EE]/70 flex justify-between gap-2 text-[#516359]">
                    <span className="line-through">2. Sudden change in life</span>
                    <span className="font-mono text-[11px]">Solved</span>
                  </li>
                  <li className="px-3.5 py-1.5 flex justify-between gap-2 text-[#14201A]">
                    <span>3. Little Mermaid author</span>
                    <span className="font-mono text-[11px] text-[#515F57]">8 letters</span>
                  </li>
                  <li className="px-3.5 py-1.5 flex justify-between gap-2 text-[#14201A]">
                    <span>4. Word with opposite meaning</span>
                    <span className="font-mono text-[11px] text-[#515F57]">7 letters</span>
                  </li>
                  <li className="px-3.5 py-1.5 flex justify-between gap-2 text-[#14201A]">
                    <span>5. Humorous five-line poem</span>
                    <span className="font-mono text-[11px] text-[#515F57]">8 letters</span>
                  </li>
                  <li className="px-3.5 py-1.5 flex justify-between gap-2 text-[#14201A]">
                    <span>6. Brief moral story</span>
                    <span className="font-mono text-[11px] text-[#515F57]">7 letters</span>
                  </li>
                  <li className="px-3.5 py-1.5 flex justify-between gap-2 text-[#14201A]">
                    <span>7. Bending of light rays</span>
                    <span className="font-mono text-[11px] text-[#515F57]">10 letters</span>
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
                Complete all 7 clues to finish the puzzle!
              </span>
              <span className="font-mono text-[11px] font-bold tabular-nums">1 / 7</span>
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
              Select a Practice Pack
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Pick any of the four numbered practice packs at the top of the board. Each
              pack loads seven curated language clues and its matching bank of scrambled
              letter chunks.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Read All Seven Clues &amp; Lengths
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Scan every definition, literary prompt, or science cue alongside its exact
              required letter count. Starting with the terms you know best locks their
              chunks right away.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Tap Multi-Letter Chunk Tiles
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Assemble each word inside the tray by tapping letter-chunk tiles in order.
              Tap any selected chunk, press Backspace, or click X anytime to revise your
              answer.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Auto-Check &amp; Manual Check
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Matches auto-check as soon as your tiles spell any remaining unsolved clue,
              locking those chunks permanently. Press <strong>Check</strong> anytime for
              feedback on the word currently in your tray.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Use Shuffle &amp; Hint
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Press <strong>Shuffle</strong> to rearrange the remaining chunks into a
              fresh visual layout without wiping progress, or tap <strong>Hint</strong>{' '}
              to spotlight the next missing chunk tile with an amber ring.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Reset Only the Active Pack
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              With zero clues solved, <strong>Reset</strong> clears the tray immediately.
              Once clues are solved, click Reset twice to confirm and restart just the
              active pack while keeping the other three saved.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full-width Educational Explainer — Clue Types & Latin Roots / Prefixes / Suffixes */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Types of Vocabulary Clues &amp; Latin Roots, Prefixes and Suffixes
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#515F57]">
              Across the four packs, clues pull from several complementary language
              areas—individual packs highlight different combinations rather than forcing
              every topic into every round.
            </p>
          </div>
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

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CLUE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-xl border border-[#E4E1D6] bg-white p-4 flex flex-col gap-2"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E6F4EC] text-[#103F2E]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
                  {cat.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#515F57]">{cat.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {WORD_PARTS.map((part) => (
            <div
              key={part.label}
              className="rounded-xl border border-[#D7D9CF] bg-[#F8F6EE] p-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                {part.examples}
              </p>
              <h3 className="mt-1.5 font-editorial text-[19px] font-bold text-[#14201A]">
                {part.label}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                {part.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Full-width Tips for Solving Vocabulary Builder Puzzles */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving Vocabulary Builder Puzzles
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Read the complete clue',
              text: 'Every word in a concise definition matters. Small qualifiers often separate a noun, verb, author name, or poetic form.',
            },
            {
              title: 'Identify the clue category',
              text: 'Ask whether the prompt calls for a meaning, antonym, idiom, literary term, or scientific concept before scanning the bank.',
            },
            {
              title: 'Check the exact letter count',
              text: 'Pair the letter count right beside each clue with candidate synonyms to eliminate words that are too short or too long.',
            },
            {
              title: 'Spot prefixes, roots & suffixes',
              text: 'Prefixes like DIS- or UN- and endings like -TION or -MENT reveal seams between multi-letter chunk tiles quickly.',
            },
            {
              title: 'Solve familiar terms first',
              text: 'Locking confident answers early removes their chunks permanently—turning the remaining unfamiliar clues into smaller puzzles.',
            },
            {
              title: 'Use Shuffle and Hint wisely',
              text: 'Shuffle rearranges leftover chunks for a fresh eye, while Hint spotlights the next missing tile with an amber ring when you are stuck.',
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

      {/* 5. 2-column Features & Benefits of Vocabulary Practice + Dedicated Guide Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            What Makes Vocabulary Builder Different?
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57]">
            Built around focused English language practice, every feature below matches
            the live board above:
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
              Why Practise Vocabulary With Word Puzzles?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Instead of passively skimming flashcards, active puzzle solving asks you to
              weigh definitions, spot opposites, and assemble unfamiliar words piece by
              piece—making new terminology far easier to remember.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#515F57] list-disc pl-5">
              <li>Connect word meanings, spellings, and grammatical roles actively</li>
              <li>Build intuition for Latin roots, prefixes, and common suffixes</li>
              <li>Explore idioms, classic literature, poetry forms, and science terms</li>
              <li>Play straight in your browser across four self-paced practice packs</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <BookOpen
                className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[13px] text-[#1E3B2E] leading-snug">
                Read the dedicated Vocabulary Builder guides:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/blog/how-to-play-vocabulary-builder"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                Read Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/vocabulary-puzzle-solving-tips"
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

      {/* 7. Frequently Asked Questions (20 Q&As synced 1:1 with FAQPage JSON-LD; 8 shown initially) */}
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About Vocabulary Builder
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Answers covering the four vocabulary packs, clue topics, Latin roots,
            multi-letter chunk tiles, controls, and saved progress. Explore the{' '}
            <Link
              href="/blog/how-to-play-vocabulary-builder"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              How to Play guide
            </Link>
            ,{' '}
            <Link
              href="/blog/vocabulary-puzzle-solving-tips"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              Vocabulary Solving Tips
            </Link>
            ,{' '}
            <Link
              href="/play/7-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              7 Little Words
            </Link>
            ,{' '}
            <Link
              href="/play/5-little-words"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              5 Little Words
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
              href="/play/mini-crosswords"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              Mini Crosswords
            </Link>
            , or the{' '}
            <Link href="/play" className="font-semibold text-[#103F2E] hover:underline">
              Word Puzzles Hub
            </Link>
            .
          </p>
        </div>
        <ExpandableFaqAccordion items={VOCABULARY_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
