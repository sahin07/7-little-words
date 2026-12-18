import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  ChevronRight,
  Flame,
  LayoutGrid,
  Leaf,
  Compass,
  Feather,
  Landmark,
  Lightbulb,
  BookOpen,
  FlaskConical,
  Play,
  Star,
  Utensils,
  Type,
  Film,
  MessageSquareQuote,
} from 'lucide-react';
import HeroSearch from '@/components/HeroSearch';
import HeroWordTiles from '@/components/HeroWordTiles';
import HeroTilePuzzle from '@/components/HeroTilePuzzle';
import QuickClueBox from '@/components/QuickClueBox';
import BrainPuzzleCards from '@/components/BrainPuzzleCards';
import PuzzleModeCards from '@/components/PuzzleModeCards';
import TodayPuzzlePreview from '@/components/TodayPuzzlePreview';
import ExtrasGameCards from '@/components/ExtrasGameCards';
import ClueFinderWidget from '@/components/ClueFinderWidget';
import PopularClueCard from '@/components/PopularClueCard';
import ArchiveMiniCalendar from '@/components/ArchiveMiniCalendar';
import ArchiveDateLookup from '@/components/ArchiveDateLookup';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  getAllBlogPosts,
  getAllCategories,
  getAllClues,
  getAllDailyPuzzles,
  getAllFaqs,
  getAdjacentPuzzles,
  getArchiveMonths,
  getCluesForPuzzle,
  getDistinctLetterCounts,
  getFeaturedClues,
  getTodayPuzzle,
} from '@/lib/data';
import { EXTRAS_HUB_PATH, getLatestExtrasByGame } from '@/lib/extras';
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  clueItemListJsonLd,
  faqJsonLd,
  siteNavItemListJsonLd,
  webPageJsonLd,
} from '@/lib/seo';

const HOME_TITLE =
  '7 Little Words Answers Today, Clue Finder & Puzzle Help';
const HOME_DESCRIPTION =
  'Find 7 Little Words answers today by date and edition, search clues, browse the archive, play practice modes, and read solving tips on the 7LittleWord hub.';
const HOME_OG_IMAGE = '/images/7-little-words-social.jpg';

export const metadata = {
  ...buildPageMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    pathname: '/',
    absoluteTitle: true,
    image: {
      url: HOME_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: '7 Little Words answers and clue help on 7LittleWord',
    },
    ogTitle: HOME_TITLE,
    ogDescription: HOME_DESCRIPTION,
  }),
  keywords: [
    '7 Little Words answers today',
    '7 Little Words clues',
    '7 Little Words answers',
    'seven little words',
    'clue finder',
    'word helper',
    'puzzle archive',
  ],
};

const CATEGORY_ICONS: Record<string, typeof Leaf> = {
  'plants-nature': Leaf,
  geography: Compass,
  'animals-wildlife': Feather,
  objects: Landmark,
  literature: BookOpen,
  'science-knowledge': FlaskConical,
  'food-cooking': Utensils,
  vocabulary: Type,
  'culture-entertainment': Film,
  expressions: MessageSquareQuote,
};

// Varied tactile color treatments so categories feel like distinct game tiles, not white box clones
const CATEGORY_STYLES: Record<string, { card: string; iconWrap: string; count: string; title: string; desc: string }> = {
  vocabulary: {
    card: 'bg-[#103F2E] border-[#0A2A1E] text-white shadow-[0_4px_0_0_#0A2A1E]',
    iconWrap: 'bg-[#F4C44E] text-[#14201A]',
    count: 'text-[#F4C44E]',
    title: 'text-white',
    desc: 'text-[#CFE6DA]',
  },
  objects: {
    card: 'bg-[#F4C44E] border-[#C9961C] text-[#14201A] shadow-[0_4px_0_0_#B98818]',
    iconWrap: 'bg-[#14201A] text-[#F4C44E]',
    count: 'text-[#14201A]/75',
    title: 'text-[#14201A]',
    desc: 'text-[#3A3010]',
  },
  'animals-wildlife': {
    card: 'bg-[#FFFDF7] border-[#D4D1C4] text-[#14201A] shadow-[0_4px_0_0_#CFCCBE]',
    iconWrap: 'bg-[#E6F4EC] text-[#103F2E]',
    count: 'text-[#176B4D]',
    title: 'text-[#14201A]',
    desc: 'text-[#515F57]',
  },
  'food-cooking': {
    card: 'bg-[#E6F4EC] border-[#BBDAC8] text-[#14201A] shadow-[0_4px_0_0_#A6CCB7]',
    iconWrap: 'bg-[#176B4D] text-white',
    count: 'text-[#103F2E]',
    title: 'text-[#14201A]',
    desc: 'text-[#365445]',
  },
  literature: {
    card: 'bg-[#1D4E3B] border-[#103225] text-white shadow-[0_4px_0_0_#0C271C]',
    iconWrap: 'bg-white/15 text-[#F4C44E]',
    count: 'text-[#F4C44E]',
    title: 'text-white',
    desc: 'text-[#D0E6DA]',
  },
  'culture-entertainment': {
    card: 'bg-[#FFFDF7] border-[#D4D1C4] text-[#14201A] shadow-[0_4px_0_0_#CFCCBE]',
    iconWrap: 'bg-[#FCF3D4] text-[#8A5A00]',
    count: 'text-[#176B4D]',
    title: 'text-[#14201A]',
    desc: 'text-[#515F57]',
  },
  expressions: {
    card: 'bg-[#E6F4EC] border-[#BBDAC8] text-[#14201A] shadow-[0_4px_0_0_#A6CCB7]',
    iconWrap: 'bg-[#103F2E] text-[#F4C44E]',
    count: 'text-[#103F2E]',
    title: 'text-[#14201A]',
    desc: 'text-[#365445]',
  },
  'science-knowledge': {
    card: 'bg-[#FFFDF7] border-[#D4D1C4] text-[#14201A] shadow-[0_4px_0_0_#CFCCBE]',
    iconWrap: 'bg-[#E6F4EC] text-[#176B4D]',
    count: 'text-[#176B4D]',
    title: 'text-[#14201A]',
    desc: 'text-[#515F57]',
  },
};

const HOW_TO_PLAY_STEPS = [
  {
    num: '1',
    title: 'Read all seven clues together',
    body: 'Scan every definition first so familiar words and subjects jump out immediately.',
  },
  {
    num: '2',
    title: 'Spot distinctive letter groups',
    body: 'Look for rare consonants (J, Q, Z), common prefixes (DIS-, UN-), and endings (-TION, -ENT).',
  },
  {
    num: '3',
    title: 'Snap chunks into words',
    body: 'Combine two-, three-, and four-letter tiles to match the exact meaning and letter count.',
  },
  {
    num: '4',
    title: 'Check plural & tense cues',
    body: 'Match grammatical form—plural clues take plural answers—to avoid near misses.',
  },
  {
    num: '5',
    title: 'Eliminate as the bank shrinks',
    body: 'Every word you lock in removes its tiles, leaving the trickiest clues easy to finish.',
  },
];

export default function HomePage() {
  const allClues = getAllClues();
  const categories = getAllCategories();
  const letterCounts = getDistinctLetterCounts();
  const featuredClues = getFeaturedClues(8);
  const allPuzzles = getAllDailyPuzzles();
  const todayPuzzle = getTodayPuzzle();
  const todayClues = getCluesForPuzzle(todayPuzzle);
  const extraRows = getLatestExtrasByGame();
  const { previous: prevPuzzle, next: nextPuzzle } = getAdjacentPuzzles(todayPuzzle.slug);
  const archiveMonths = getArchiveMonths();
  const faqs = getAllFaqs();
  const answersRail = getAnswersRailData();
  const latestBlogPosts = getAllBlogPosts().slice(0, 3);

  const quickSearchClues = allClues.map((c) => ({
    slug: c.slug,
    clue: c.clue,
    answer: c.answer,
    letterCount: c.letterCount,
    categoryLabel: c.categoryLabel,
    explanation: c.explanation,
    synonyms: c.synonyms,
    alternateAnswers: c.alternateAnswers.map((alt) => ({ answer: alt.answer })),
  }));

  const clueCountsByCategory = new Map<string, number>();
  for (const clue of allClues) {
    clueCountsByCategory.set(
      clue.category,
      (clueCountsByCategory.get(clue.category) ?? 0) + 1
    );
  }

  const featuredCategories = categories.slice(0, 2);
  const secondaryCategories = categories.slice(2);
  const hubCategories = categories.slice(0, 6);
  const extraHubCategories = categories.slice(6);
  const todayCleanDate = todayPuzzle.displayDate.replace(/^[A-Za-z]+,\s*/, '');

  const homeBreadcrumbs = [{ name: 'Home', path: '/' }];
  const hubLinks = [
    { name: 'Answers Today', path: '/7-little-words-answers-today' },
    { name: 'Bonus Answers', path: EXTRAS_HUB_PATH },
    { name: 'Answers Archive', path: '/answers' },
    { name: 'Clue Finder', path: '/clue-finder' },
    { name: 'Word Helper', path: '/word-helper' },
    { name: 'Categories', path: '/categories' },
    { name: 'Blog', path: '/blog' },
    { name: 'Play 7 Little Words', path: '/play/7-little-words' },
    { name: 'Quizzes', path: '/7-questions-quizzes' },
  ];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: HOME_TITLE,
          description: HOME_DESCRIPTION,
          pathname: '/',
          image: HOME_OG_IMAGE,
          dateModified: todayPuzzle.lastVerifiedAt ?? undefined,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(homeBreadcrumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={clueItemListJsonLd({
          name: 'Popular 7 Little Words clues',
          pathname: '/',
          clues: featuredClues.slice(0, 8).map((c) => ({
            clue: c.clue,
            slug: c.slug,
          })),
        })}
      />
      <JsonLd
        data={siteNavItemListJsonLd({
          name: '7LittleWord hub links',
          pathname: '/',
          links: hubLinks,
        })}
      />

      {/* 01. Warm Cream-to-Mint Paper Hero matching mockup */}
      <section className="puzzle-hero-warm border-b border-[#E3DFD3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F4C44E] text-[#14201A] font-sans text-[11px] font-bold tracking-[0.08em] uppercase shadow-[0_2px_0_0_#C9961C]">
                Your Daily Word Hub
              </span>

              <h1 className="mt-4 font-editorial text-[clamp(2.45rem,4.7vw,3.95rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[#14201A]">
                Every Clue Has a{' '}
                <span className="text-[#176B4D] amber-underline">Word</span>{' '}
                Waiting.
              </h1>

              <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[#435249] max-w-[52ch]">
                Find 7 Little Words answers, explore {allClues.length} tricky clues, play
                practice rounds, and discover helpful solving guides.
              </p>

              <HeroSearch clues={quickSearchClues} />

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-semibold text-[#103F2E]">
                <Link
                  href="/7-little-words-answers-today"
                  className="inline-flex items-center gap-1.5 hover:text-[#176B4D] underline decoration-[#BBDAC8] underline-offset-4 whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  Today&apos;s Answers
                </Link>
                <Link
                  href="/clue-finder"
                  className="inline-flex items-center gap-1.5 hover:text-[#176B4D] underline decoration-[#BBDAC8] underline-offset-4 whitespace-nowrap"
                >
                  <LayoutGrid className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  Browse Clues
                </Link>
                <Link
                  href="/answers"
                  className="inline-flex items-center gap-1.5 hover:text-[#176B4D] underline decoration-[#BBDAC8] underline-offset-4 whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  Puzzle Archive
                </Link>
                <Link
                  href={EXTRAS_HUB_PATH}
                  className="inline-flex items-center gap-1.5 hover:text-[#176B4D] underline decoration-[#BBDAC8] underline-offset-4 whitespace-nowrap"
                >
                  <LayoutGrid className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  Bonus Answers
                </Link>
                <Link
                  href="/play"
                  className="inline-flex items-center gap-1.5 hover:text-[#176B4D] underline decoration-[#F4C44E] underline-offset-4 whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-[#D9A426]" aria-hidden="true" />
                  Play Puzzle
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroWordTiles />
            </div>
          </div>
        </div>
      </section>

      {/* 01b. Deep Forest Daily Puzzle Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-4 sm:-mt-5 relative z-10">
        <div className="puzzle-grid-forest rounded-2xl border border-[#0B2E21] shadow-[0_6px_0_0_#0A2A1E,0_18px_36px_-18px_rgba(16,63,46,0.45)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center px-6 sm:px-9 py-6 sm:py-7">
            <div className="md:col-span-7 flex items-start gap-4 text-white">
              <span className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#F4C44E]/15 border border-[#F4C44E]/40 text-[#F4C44E] shrink-0 mt-0.5">
                <Calendar className="w-6 h-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-[0.09em] uppercase text-[#F4C44E]">
                  Daily Puzzle
                </p>
                <h2 className="mt-1 font-editorial text-[24px] sm:text-[30px] font-bold text-white leading-tight">
                  Ready for Today&apos;s Challenge?
                </h2>
                <p className="mt-1 text-[14px] sm:text-[15px] text-[#CFE6DA]">
                  Play a 7-clue practice board or check the latest reference answers.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/7-little-words-answers-today"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full tile-amber text-[13px] font-bold whitespace-nowrap"
                  >
                    See Today&apos;s Answers
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/play"
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white/10 border border-white/25 text-white text-[13px] font-semibold hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#F4C44E]" aria-hidden="true" />
                    Play Puzzle
                  </Link>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex md:justify-end">
              <div className="w-full max-w-[290px] bg-[#FFFDF7] text-[#14201A] rounded-2xl border border-[#DFDDD2] p-5 rotate-1 sm:rotate-2 shadow-[0_6px_0_0_#C9C6B8,0_16px_28px_-14px_rgba(0,0,0,0.4)]">
                <p className="font-editorial text-[17px] font-bold text-[#14201A] pb-2.5 border-b border-[#EAE7DC]">
                  {todayCleanDate}
                </p>
                <ul className="mt-3 space-y-2 text-[14px] font-medium text-[#2F3D35]">
                  <li className="flex items-center gap-2.5">
                    <CheckSquare className="w-4.5 h-4.5 text-[#176B4D] shrink-0" aria-hidden="true" />
                    <span>{todayClues.length} Clues</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckSquare className="w-4.5 h-4.5 text-[#176B4D] shrink-0" aria-hidden="true" />
                    <span>
                      {allPuzzles.length} {allPuzzles.length === 1 ? 'Puzzle' : 'Puzzles'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckSquare className="w-4.5 h-4.5 text-[#176B4D] shrink-0" aria-hidden="true" />
                    <span>1 Great Challenge!</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01b1. Daily bonus games: Monkey Wrench, Hootle, Red Herring, Tiny Crosswords */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
              Today&apos;s Bonus Answers
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Monkey Wrench, Hootle, Red Herring, and Tiny Little Crosswords —
              the extra daily games beside the main 7 Little Words sheet.
            </p>
          </div>
          <Link
            href={EXTRAS_HUB_PATH}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            All bonus answers
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <ExtrasGameCards rows={extraRows} />
      </section>

      {/* 01b2. Today's Word Puzzles Hub Preview (multi-mode category launcher) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
              Today&apos;s Word Puzzles
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Play classic 7 Little Words, quick 5- and 4-word sprints, Mini Crosswords,
              Vocabulary Builder, or Classroom packs.
            </p>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            Open Puzzle Hub
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <PuzzleModeCards />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
              Brain Puzzles
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Play math riddles, number puzzles, Sudoku, matchstick puzzles, and logic challenges.
            </p>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            Open Puzzle Hub
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <BrainPuzzleCards />
      </section>

      {/* 01c. Compact Daily Hub: Search + Popular List (Left) & Explore by Category 3x2 (Right) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-5">
            <QuickClueBox categories={categories} letterCounts={letterCounts} />

            <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sheet-shadow">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="inline-flex items-center gap-2 font-editorial text-[20px] font-bold text-[#14201A]">
                  <Flame className="w-4.5 h-4.5 text-[#D9A426]" aria-hidden="true" />
                  Popular Clues
                </h2>
                <Link
                  href="/clue-finder"
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] hover:underline"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="space-y-2">
                {featuredClues.slice(0, 4).map((clue) => (
                  <li key={clue.slug}>
                    <Link
                      href={`/clues/${clue.slug}`}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border border-[#E5E2D7] hover:border-[#176B4D] hover:bg-[#F8FBF9] transition-colors text-[14px] font-medium text-[#14201A]"
                    >
                      <span className="truncate">{clue.clue}</span>
                      <ChevronRight className="w-4 h-4 text-[#176B4D] shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Soft mint Explore by Category 3x2 grid */}
          <div className="lg:col-span-7 bg-[#EBF5EE] border border-[#CFE4D6] rounded-2xl p-5 sm:p-6 sheet-shadow">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="inline-flex items-center gap-2 font-editorial text-[22px] sm:text-[24px] font-bold text-[#14201A]">
                <Star className="w-5 h-5 text-[#D9A426] fill-[#F4C44E]" aria-hidden="true" />
                Explore by Category
              </h2>
              <Link
                href="/categories"
                className="text-[13px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap"
              >
                All {categories.length} &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {hubCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.slug] ?? Type;
                const count = clueCountsByCategory.get(cat.slug) ?? 0;
                return (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="group bg-[#FFFDF7] border border-[#DCE6DF] rounded-2xl overflow-hidden hover:border-[#176B4D] transition-all flex flex-col justify-between shadow-[0_3px_0_0_#D2DFD6]"
                  >
                    <div className="relative h-24 w-full bg-[#DCEFE3] flex items-center justify-center overflow-hidden">
                      {cat.image ? (
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes="(max-width: 640px) 45vw, 180px"
                          referrerPolicy="no-referrer"
                          className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                            cat.slug === 'geography' ? 'scale-110' : ''
                          }`}
                        />
                      ) : (
                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/90 text-[#103F2E] border border-[#C6E1D2] shadow-sm group-hover:scale-105 transition-transform">
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-editorial text-[15px] font-bold text-[#14201A] leading-tight truncate">
                          {cat.shortName}
                        </p>
                        <p className="text-[11px] font-mono text-[#515F57] tabular-nums">
                          {count} clues
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#176B4D] shrink-0" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {extraHubCategories.length > 0 && (
              <div className="mt-4 pt-3.5 border-t border-[#CFE4D6] flex flex-wrap items-center gap-2">
                <span className="text-[12px] font-semibold text-[#365445] mr-1">
                  More topics:
                </span>
                {extraHubCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="px-3 py-1 rounded-full bg-white border border-[#CFE4D6] text-[12px] font-semibold text-[#103F2E] hover:border-[#176B4D] transition-colors"
                  >
                    {cat.shortName}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 01d. How to Play Teaser Strip with tilted SOLVE tiles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
        <div className="bg-[#FAF6EC] border border-[#E2DEC9] rounded-2xl px-6 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-6 sheet-shadow">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#E6F4EC] text-[#103F2E] shrink-0 mt-0.5">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-editorial text-[21px] sm:text-[24px] font-bold text-[#14201A]">
                How to Play 7 Little Words?
              </h2>
              <p className="text-[14px] text-[#515F57] mt-0.5">
                Combine the letter groups to solve all 7 clues—or practice live right now.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Link
                  href="/blog/how-to-play-7-little-words"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full tile-forest text-[13px] font-semibold"
                >
                  Read the blog post
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/play"
                  className="text-[13px] font-semibold text-[#103F2E] hover:underline"
                >
                  Open Game Board &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 self-center md:self-auto" aria-hidden="true">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FCF3D4] border border-[#EED382] text-[#C48B14] mr-1">
              <Lightbulb className="w-6 h-6" />
            </span>
            {[
              { ch: 'S', rot: '-rotate-6' },
              { ch: 'O', rot: 'rotate-3' },
              { ch: 'L', rot: '-rotate-2' },
              { ch: 'V', rot: 'rotate-6' },
              { ch: 'E', rot: '-rotate-3' },
            ].map((t) => (
              <span
                key={t.ch}
                className={`tile-wood w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-editorial text-[20px] sm:text-[22px] font-bold ${t.rot}`}
              >
                {t.ch}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 01e. Interactive Quick 3-Tile Demo (preserved existing element) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
              Try a Quick 3-Tile Warm-Up
            </h2>
            <p className="text-[14px] text-[#515F57]">
              Tap scrambled chunks below—or launch a full 7-clue board on our Play page.
            </p>
          </div>
          <Link
            href="/play"
            className="text-[13px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            Play full 7-clue puzzle &rarr;
          </Link>
        </div>
        <HeroTilePuzzle />
      </section>

      {/* 02. Flagship Today's Puzzle Sheet + stickiness rail */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-18">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
              Today&apos;s 7 Little Words Answers
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Tap any mystery tile row to reveal its letter groups spoiler-free.
              Keep browsing via the answers rail.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <TodayPuzzlePreview
              puzzle={todayPuzzle}
              clues={todayClues}
              previousSlug={prevPuzzle?.slug ?? null}
              nextSlug={nextPuzzle?.slug ?? null}
            />
          </div>
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <AnswersStickyRail {...answersRail} />
          </div>
        </div>
      </section>

      {/* 03. Crossword-Key Clue Finder Console */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
              Find Any 7 Little Words Clue
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Filter our {allClues.length}-entry reference ledger by keyword, answer,
              letter count, or subject.
            </p>
          </div>
          <Link
            href="/word-helper"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            Match known letters
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ClueFinderWidget
          clues={allClues}
          categories={categories}
          letterCounts={letterCounts}
          compactLimit={8}
        />
      </section>

      {/* 03b. Word Helper — known-letter tool */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="rounded-2xl border border-[#D4D1C4] bg-[#103F2E] sheet-shadow overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 sm:p-8">
            <div className="md:col-span-8">
              <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#F4C44E]">
                Stuck on one word?
              </p>
              <h2 className="mt-2 font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-white leading-tight">
                Word Helper — search by known letters
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#CFE6DA] max-w-[54ch]">
                Enter the letters you already have, mark blanks, and match length to
                narrow candidates from our clue database—then jump into the full answer
                note.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                href="/word-helper"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
              >
                <Type className="w-4 h-4" aria-hidden="true" />
                Open Word Helper
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Popular Clue Flashcards */}
      <section
        id="popular-clues"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
              Popular Clue Answers
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[62ch]">
              Frequently searched definitions formatted as quick spoiler-safe puzzle
              flashcards. Tap any tile bar to flip.
            </p>
          </div>
          <Link
            href="/clue-finder"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            All {allClues.length} clues
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredClues.map((clue) => (
            <PopularClueCard key={clue.slug} clue={clue} />
          ))}
        </div>
      </section>

      {/* 05. Color-Blocked Bento Category Tiles */}
      <section className="puzzle-grid-paper border-y border-[#DFDDD2] mt-16 sm:mt-20 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
                Browse Clues by Category
              </h2>
              <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
                Jump straight into recurring puzzle themes across {categories.length}{' '}
                populated subject collections.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
            >
              All {categories.length} categories
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 2 Featured photographic bento tiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {featuredCategories.map((cat) => {
              const count = clueCountsByCategory.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="group relative h-60 rounded-2xl overflow-hidden border border-[#0A2A1E]/20 shadow-[0_4px_0_0_#C9C6B8]"
                >
                  {cat.image && (
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                        cat.slug === 'geography' ? 'scale-110 group-hover:scale-115' : ''
                      }`}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D3326]/90 via-[#0D3326]/40 to-transparent" />
                  <div className="relative h-full p-6 flex flex-col justify-end text-white">
                    <p className="font-mono text-[12px] font-bold text-[#F4C44E] tabular-nums">
                      {count} clues
                    </p>
                    <h3 className="mt-1 font-editorial text-[26px] font-bold text-white leading-tight">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#E6F4EC] max-w-[44ch]">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* 8 Varied tactile color-blocked category tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {secondaryCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.slug] ?? Type;
              const style =
                CATEGORY_STYLES[cat.slug] ?? CATEGORY_STYLES['animals-wildlife'];
              const count = clueCountsByCategory.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className={`group rounded-2xl border p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${style.card}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.iconWrap}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-[12px] font-bold tabular-nums ${style.count}`}
                      >
                        {count} clues
                      </span>
                    </div>
                    <h3
                      className={`mt-4 font-editorial text-[20px] font-bold leading-snug ${style.title}`}
                    >
                      {cat.name}
                    </h3>
                    <p className={`mt-1.5 text-[13px] leading-relaxed ${style.desc}`}>
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. Previous Puzzle Answers Archive */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
              Explore Previous 7 Little Words Answers
            </h2>
            <p className="mt-1 text-[15px] text-[#515F57] max-w-[60ch]">
              Browse past puzzle dates, monthly archives, and curated reference sets.
            </p>
          </div>
          <Link
            href="/answers"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline whitespace-nowrap shrink-0"
          >
            Open full archive
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <ArchiveMiniCalendar puzzles={allPuzzles} activeDate={todayPuzzle.date} />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <ArchiveDateLookup puzzles={allPuzzles} />

            <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
              <div className="px-5 py-3.5 bg-[#EDEBE2] border-b border-[#D7D4C7] flex items-center justify-between text-[13px]">
                <span className="font-bold text-[#14201A]">Recent dates</span>
                <div className="flex items-center gap-4">
                  {archiveMonths.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/answers/${m.slug}`}
                      className="text-[#103F2E] hover:underline font-semibold whitespace-nowrap"
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              </div>
              <ul className="divide-y divide-[#EAE7DC]">
                {allPuzzles.slice(0, 4).map((puzzle) => (
                  <li key={puzzle.slug}>
                    <Link
                      href={`/answers/${puzzle.slug}`}
                      className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#FAF8F2] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-editorial text-[18px] font-bold text-[#14201A]">
                          {puzzle.displayDate}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#515F57]">
                          <span>{puzzle.puzzleLabel}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="tabular-nums font-mono">
                            {puzzle.clueSlugs.length} clues
                          </span>
                        </p>
                      </div>
                      <ArrowRight
                        className="w-4 h-4 text-[#176B4D] shrink-0"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 07. How to Play with Visual Tile Formula */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-0 bg-[#E6F4EC]">
              <Image
                src="/images/how-to-play-tiles.jpg"
                alt="Minimalist arrangement of forest green, ivory, and warm yellow wooden letter tiles beside a brass pencil"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10">
              <h2 className="font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
                How Does 7 Little Words Work?
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#515F57] max-w-[60ch]">
                Every round gives you 7 clues and 20 letter chunks. Snap matching chunks
                together—each tile is used exactly once.
              </p>

              {/* Inline tactile visual example */}
              <div className="mt-5 p-4 rounded-xl bg-[#F2F0E8] border border-[#DEDCD2] flex flex-wrap items-center gap-2 text-[13px]">
                <span className="px-2.5 py-1.5 rounded-lg tile-ivory font-mono font-bold tracking-[0.1em]">
                  DIS
                </span>
                <span className="font-mono font-bold text-[#515F57]">+</span>
                <span className="px-2.5 py-1.5 rounded-lg tile-ivory font-mono font-bold tracking-[0.1em]">
                  HON
                </span>
                <span className="font-mono font-bold text-[#515F57]">+</span>
                <span className="px-2.5 py-1.5 rounded-lg tile-ivory font-mono font-bold tracking-[0.1em]">
                  EST
                </span>
                <span className="font-mono font-bold text-[#176B4D] mx-1">=</span>
                <span className="px-3 py-1.5 rounded-lg tile-forest font-mono font-bold tracking-[0.12em]">
                  DISHONEST
                </span>
                <span className="text-[12px] text-[#515F57] ml-auto hidden sm:inline">
                  &ldquo;Untruthful&rdquo;
                </span>
              </div>

              <ol className="mt-6 space-y-3.5">
                {HOW_TO_PLAY_STEPS.map((step) => (
                  <li key={step.num} className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#E6F4EC] font-mono text-[12px] font-bold text-[#103F2E] shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-sans text-[15px] font-bold text-[#14201A]">
                        {step.title}
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[#515F57]">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7">
                <Link
                  href="/blog/how-to-play-7-little-words"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-xl tile-forest text-[14px] font-semibold whitespace-nowrap"
                >
                  Read the full blog post
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08. Featured Editorial Article */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
          <div className="relative w-full aspect-[16/9] max-h-[360px] bg-[#E6F4EC]">
            <Image
              src="/images/editorial-puzzle-desk.jpg"
              alt="Morning study desk with open cream notebook, brass pen, green ceramic mug, and blank ivory tiles"
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              <p className="text-[12px] font-semibold text-[#176B4D]">
                Editorial Guide · Solving Fundamentals
              </p>
              <h2 className="mt-2 font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A] leading-tight">
                Your Guide to Solving 7 Little Words Puzzles
              </h2>

              <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-[#2F3D35]">
                <p>
                  7 Little Words (often searched as <em>seven little words</em>) rewards
                  calm pattern recognition over trivia speed. Because each round presents
                  seven definitions alongside twenty reusable groups of two to four letters,
                  every answer you confirm narrows down the remaining board and brings
                  tougher clues into sharper focus.
                </p>
                <p>
                  Start by reading what a clue is truly asking. Synonym clues such as{' '}
                  <em>&ldquo;Untruthful&rdquo;</em> or <em>&ldquo;Malodorous&rdquo;</em>{' '}
                  match exact parts of speech, while proper-noun clues like{' '}
                  <em>&ldquo;Asmara&apos;s country&rdquo;</em> or{' '}
                  <em>&ldquo;Little Mermaid author&rdquo;</em> anchor the tile bank fast.
                  Scanning rare consonants, prefixes like <strong>DIS-</strong>, and
                  endings such as <strong>-TION</strong> builds momentum without guessing.
                </p>
                <p>
                  Over time you&apos;ll spot recurring clusters—drought-tolerant plants,
                  mountain ranges, cycling equipment, classic Dickens characters, and
                  Greek or Latin roots. Using a clue finder to learn meanings and origins
                  turns a single stalled puzzle into lasting vocabulary recall.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EAE7DC] flex flex-wrap items-center gap-6 text-[14px] font-semibold">
                <Link
                  href="/blog/how-to-solve-7-little-words"
                  className="inline-flex items-center gap-1.5 text-[#176B4D] hover:underline"
                >
                  7 solving strategies
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/understanding-vocabulary-patterns"
                  className="text-[#14201A] hover:text-[#176B4D] transition-colors"
                >
                  Common vocabulary patterns
                </Link>
                <Link
                  href="/blog"
                  className="text-[#515F57] hover:text-[#176B4D] transition-colors"
                >
                  Browse the blog
                </Link>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 08b. Latest from the blog */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
              Latest from the blog
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Solving tips, mode guides, and vocabulary patterns—updated for longer reads.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#176B4D] hover:underline"
          >
            All posts
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {latestBlogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden flex flex-col hover:border-[#176B4D] transition-colors"
            >
              {post.image ? (
                <div className="relative h-40 w-full bg-[#E9F5EF]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-40 w-full bg-[#E6F4EC] flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-[#176B4D]" aria-hidden="true" />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <p className="text-[12px] text-[#515F57]">
                  <span className="font-semibold text-[#176B4D]">{post.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  {post.readTime}
                </p>
                <h3 className="mt-1.5 font-editorial text-[18px] font-bold text-[#14201A] leading-snug group-hover:text-[#176B4D] transition-colors">
                  {post.shortTitle || post.title}
                </h3>
                <p className="mt-2 text-[13px] text-[#515F57] line-clamp-2 flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#176B4D]">
                  Read post
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 09. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
        <div className="mb-6">
          <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Clear answers about daily verification, clue searching, archives, and our
            independent status.
          </p>
        </div>

        <FaqAccordion items={faqs} />
      </section>
    </>
  );
}
