import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Lightbulb,
  MapPin,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface DistrictQuizFaqItem {
  question: string;
  answer: string;
}

export const DISTRICT_QUIZ_FAQS: DistrictQuizFaqItem[] = [
  {
    question: 'What is District Quiz?',
    answer:
      'District Quiz is an interactive geography game where you match famous districts, neighborhoods, wards, and historic quarters to the cities they belong to across four themed rounds.',
  },
  {
    question: 'How many rounds are available?',
    answer:
      'There are four rounds: Famous City Districts, Civic & Business Districts, Historic Quarters, and Arts, Markets & Waterfronts.',
  },
  {
    question: 'How many questions are in each round?',
    answer:
      'Each round includes seven multiple-choice questions. Every question names a district and asks you to choose its home city from four options.',
  },
  {
    question: 'How do you play District Quiz?',
    answer:
      'Select a round, read the district prompt, optionally open the hint, then choose one of the four city answers. After you pick, the board shows whether you were right and shares a short fact about the place.',
  },
  {
    question: 'What kinds of places appear in the quiz?',
    answer:
      'Prompts cover iconic neighborhoods, government and finance districts, medieval old towns, arts quarters, shopping streets, and waterfront precincts from cities around the world.',
  },
  {
    question: 'Can I use a hint before answering?',
    answer:
      'Yes. Press Hint to reveal a short clue about the district without naming the city outright. You can hide the hint again if you want a cleaner screen.',
  },
  {
    question: 'Does District Quiz save my progress?',
    answer:
      'Yes. Your answers for each round save automatically in your browser’s local storage on the same device, so you can pause mid-round and return later.',
  },
  {
    question: 'Can I jump between questions in a round?',
    answer:
      'Yes. Use the numbered question pills to move freely. If you reach the end of a round with unanswered questions still open, Continue sends you back to the next unanswered prompt.',
  },
  {
    question: 'What happens after I answer a question?',
    answer:
      'The correct city is highlighted, wrong choices fade, and a short place fact appears. Then you can move to the next unanswered question or another incomplete round.',
  },
  {
    question: 'How is the score calculated?',
    answer:
      'Each round tracks how many answers are correct out of seven. Completing a round shows your score and fills the progress bar for that round.',
  },
  {
    question: 'Can I reset a round?',
    answer:
      'Yes. Reset clears every answer in the current round so you can replay it from question one. Other rounds keep their saved answers.',
  },
  {
    question: 'Is District Quiz free to play online?',
    answer:
      'Yes. You can play all four rounds directly in your browser with no download and no account.',
  },
  {
    question: 'Is this quiz suitable for beginners?',
    answer:
      'Yes. Multiple-choice options and optional hints make the rounds approachable even if you only recognize a few famous neighborhoods at first.',
  },
  {
    question: 'Does District Quiz help with geography knowledge?',
    answer:
      'Matching districts to cities builds mental maps of world cities and introduces place names you may later meet in travel reading, news, or other word puzzles.',
  },
  {
    question: 'How is District Quiz different from Mini Crosswords?',
    answer:
      'Mini Crosswords fill intersecting letter grids. District Quiz is a multiple-choice geography match with facts after each answer—no letter tiles required.',
  },
  {
    question: 'Are the facts after each answer important?',
    answer:
      'They are short editorial notes that explain why a district is memorable—useful for learning even when your first guess was wrong.',
  },
  {
    question: 'Where can I read a written guide?',
    answer:
      'Open How to Play District Quiz for a control walkthrough, or District Quiz Solving Tips for strategies that improve city matching.',
  },
  {
    question: 'What other puzzles can I play next?',
    answer:
      'From the Word Puzzles Hub you can continue with 7 Little Words, Mini Crosswords, Classroom packs, Vocabulary Builder, and more.',
  },
];

const CONTROL_CALLOUTS = [
  {
    num: '1',
    title: 'Select a Round (1–4)',
    detail:
      'Jump between four themed geography rounds. Completed rounds show a check mark and keep their saved answers.',
  },
  {
    num: '2',
    title: 'Question Pills & Prompt Card',
    detail:
      'Use the numbered pills to jump around the round. The amber district chip and large prompt tell you exactly what to match.',
  },
  {
    num: '3',
    title: 'Four City Options',
    detail:
      'Pick one answer. After you choose, the correct city stays highlighted and incorrect choices fade so the feedback is easy to read.',
  },
  {
    num: '4',
    title: 'Hint, Fact Strip & Continue',
    detail:
      'Hint offers a nudge, the fact strip explains the place, and Continue moves to the next unanswered question or incomplete round.',
  },
];

const ROUND_THEMES = [
  {
    title: 'Famous City Districts',
    text: 'High-recognition neighborhoods such as Shibuya, Montmartre, and Beacon Hill—great for warming up your city instincts.',
  },
  {
    title: 'Civic & Business Districts',
    text: 'Seats of government and skyline hubs like Westminster, Manhattan, Gangnam, and Pudong.',
  },
  {
    title: 'Historic Quarters',
    text: 'Old towns and heritage streets—French Quarter, Gamla Stan, Plaka, Jordaan, and more.',
  },
  {
    title: 'Arts, Markets & Waterfronts',
    text: 'Creative and commercial strips from Wynwood and Orchard Road to Gion and Gràcia.',
  },
];

const FEATURES = [
  'Four themed rounds with seven multiple-choice geography questions each',
  'District badge, city options, optional hint, and a short fact after every answer',
  'Question pills that let you skip ahead or return to unfinished prompts',
  'Continue logic that finishes unanswered questions before changing rounds',
  'Per-round Reset that leaves other rounds untouched',
  'Automatic browser progress saving with no account required',
];

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    anchor: 'Play 7 Little Words',
    description: 'Solve seven clues with scrambled letter chunks.',
  },
  {
    href: '/play/mini-crosswords',
    title: 'Mini Crosswords',
    anchor: 'Play Mini Crosswords',
    description: 'Fill ten compact 5×5 Across and Down grids.',
  },
  {
    href: '/play/classroom-word-puzzles',
    title: 'Classroom',
    anchor: 'Classroom word activities',
    description: 'Subject packs for plants, geography, wildlife, and literature.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary',
    anchor: 'Explore vocabulary puzzles',
    description: 'Practice meanings, idioms, roots, and literary terms.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    anchor: 'Play 5 Little Words',
    description: 'Five-clue tile rounds for a shorter solve.',
  },
  {
    href: '/play/4-little-words',
    title: '4 Little Words',
    anchor: 'Play 4 Little Words',
    description: 'Bite-sized four-clue warm-up puzzles.',
  },
];

export default function DistrictQuizArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            What Is District Quiz?
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            District Quiz is a geography matching game built around real city
            neighborhoods. Each prompt names a district, ward, quarter, or waterfront
            strip, then asks you to choose the city it belongs to from four options. Get
            one right and you earn the point; miss it and you still leave with a short
            place fact that makes the name stick.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Across four rounds you move from famous tourist districts to civic hubs,
            historic quarters, and arts or market streets. It is a calm, browser-based
            way to practice world cities without memorizing long capital lists.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/district-quiz.jpg"
            alt="District Quiz geography game matching city districts and neighborhoods to world cities"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How to Play District Quiz
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Everything you need sits in the interactive board above. This walkthrough
            mirrors the live controls so first-time players know where to click.
          </p>
        </div>

        <figure className="mt-6 rounded-2xl border border-[#D4D1C4] bg-[#F6F5F0] p-4 sm:p-6">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#DFDDD2] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-[#DFDDD2]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[11px] font-bold shrink-0">
                  1
                </span>
                <MapPin className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                <span className="text-[12px] font-bold text-[#14201A]">
                  Select a Round:
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className={`w-8 h-8 rounded-lg font-mono text-[11px] font-bold inline-flex items-center justify-center ${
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
                4 geography rounds
              </span>
            </div>

            <div className="rounded-xl border border-[#D7D9CF] overflow-hidden bg-white">
              <div className="px-4 py-3 bg-[#103F2E] text-white flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#CFE6DA]">Round 1 · Match the city</p>
                  <p className="font-editorial text-[16px] font-bold">Famous City Districts</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold">
                  7 Questions
                </span>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                      <span
                        key={n}
                        className={`w-7 h-7 rounded-md font-mono text-[11px] font-bold inline-flex items-center justify-center ${
                          n === 1
                            ? 'bg-[#103F2E] text-[#F4C44E] ring-2 ring-[#F4C44E]'
                            : 'bg-[#F3F1E9] text-[#515F57] border border-[#DDDAD0]'
                        }`}
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14201A]">
                    <Lightbulb className="w-3.5 h-3.5 text-[#C48B14]" aria-hidden="true" />
                    Hint
                    <RotateCcw className="w-3.5 h-3.5 ml-2" aria-hidden="true" />
                    Reset
                  </span>
                </div>

                <div className="relative rounded-xl bg-[#F4F2EA] border border-[#DDDAD0] p-4">
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold">
                    2
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md tile-amber font-mono text-[11px] font-bold uppercase">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    Shibuya
                  </span>
                  <p className="mt-2 font-editorial text-[18px] font-bold text-[#14201A] leading-snug">
                    Which major city is home to the bustling Shibuya district?
                  </p>
                </div>

                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold z-10">
                    3
                  </span>
                  {['Tokyo', 'Seoul', 'Osaka', 'Bangkok'].map((city, idx) => (
                    <span
                      key={city}
                      className={`min-h-[48px] px-3 py-2 rounded-xl border-2 flex items-center gap-2 font-editorial text-[15px] font-bold ${
                        city === 'Tokyo'
                          ? 'bg-[#E6F4EC] border-[#176B4D] text-[#103F2E]'
                          : 'bg-white border-[#D4D1C4] text-[#14201A]'
                      }`}
                      aria-hidden="true"
                    >
                      <span className="w-7 h-7 rounded-md bg-[#F3F1E9] font-mono text-[12px] inline-flex items-center justify-center">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      {city}
                      {city === 'Tokyo' && (
                        <Check className="w-4 h-4 text-[#176B4D] ml-auto" />
                      )}
                    </span>
                  ))}
                </div>

                <div className="relative rounded-xl border border-[#BBDAC8] bg-[#E6F4EC] p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#F4C44E] text-[#14201A] font-mono text-[11px] font-bold">
                    4
                  </span>
                  <p className="text-[13px] text-[#103F2E] max-w-xl">
                    <strong>Correct!</strong> Shibuya is one of Tokyo’s special wards and a
                    global hub for fashion and transit.
                  </p>
                  <span className="inline-flex items-center gap-1 h-9 px-3.5 rounded-xl tile-forest text-[12px] font-semibold">
                    Next Question
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-[12px] text-[#515F57]">
            Annotated District Quiz board: round tabs, question pills, city options, and
            fact feedback.
          </figcaption>
        </figure>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CONTROL_CALLOUTS.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-[#E4E1D6] bg-white p-5 flex gap-3"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[12px] font-bold shrink-0">
                {item.num}
              </span>
              <div>
                <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#515F57]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            The Four District Quiz Rounds
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#515F57]">
            Each round keeps a clear theme so you can practice one slice of city
            geography at a time instead of facing a random jumble of place names.
          </p>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ROUND_THEMES.map((round, idx) => (
            <div
              key={round.title}
              className="rounded-xl border border-[#E4E1D6] bg-white p-5"
            >
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                Round {idx + 1}
              </p>
              <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">
                {round.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                {round.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Matching Districts to Cities
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Listen to language clues',
              text: 'Names ending in -machi, -gu, or words like “arrondissement” often point toward a language family or country before you guess the city.',
            },
            {
              title: 'Use the hint early on hard ones',
              text: 'Hints mention landmarks or rivers without spoiling the answer. Opening them before you click keeps wrong guesses from stacking up.',
            },
            {
              title: 'Eliminate impossible options',
              text: 'If a district is famously European, drop the Asian or American cities first. Multiple choice rewards calm elimination.',
            },
            {
              title: 'Read the fact after every miss',
              text: 'The short explanation is the learning payoff. Even wrong answers leave you with a place story you can reuse later.',
            },
            {
              title: 'Finish unanswered pills first',
              text: 'If you skipped ahead, Continue will send you back through open questions in the same round before changing rounds.',
            },
            {
              title: 'Replay weak rounds',
              text: 'Reset only clears the active round, so you can practice Historic Quarters again without losing a finished Arts round.',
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            What Makes District Quiz Different?
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#515F57]">
            Features below match the live quiz board on this page:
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
              Why Practice Cities Through Districts?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
              Capitals alone rarely stick. Neighborhood names—paired with a landmark hint
              and a short fact—give geography a street-level feel that is easier to
              remember and more useful for travel reading or other word puzzles.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#515F57] list-disc pl-5">
              <li>Build a mental map of world cities beyond capital trivia</li>
              <li>Learn from misses through the fact strip after each answer</li>
              <li>Practice at your own pace across four themed rounds</li>
              <li>Play free online with progress saved in your browser</li>
            </ul>
          </div>

          <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <BookOpen
                className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-[13px] text-[#1E3B2E] leading-snug">
                Prefer a written walkthrough before you play?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/blog/how-to-play-district-quiz"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                Read Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/blog/district-quiz-solving-tips"
                className="text-[13px] font-bold text-[#103F2E] hover:underline whitespace-nowrap inline-flex items-center gap-1"
              >
                Need Help?
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-[#176B4D]">
            <Trophy className="w-5 h-5" aria-hidden="true" />
            <p className="font-mono text-[12px] font-bold tracking-[0.08em] uppercase">
              Score as you learn
            </p>
          </div>
          <h2 className="mt-2 font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Progress You Can See Without an Account
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
            Each round keeps its own score strip and saved answers. Finish all seven
            questions and the round tab earns a check. Come back later on the same browser
            and your earlier guesses are still there—ready for a replay or a fresh Reset.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[200px] bg-[#E6F4EC]">
          <Image
            src="/images/editorial-puzzle-desk.jpg"
            alt="Editorial desk setup for studying geography puzzles and district quizzes"
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Explore More Word Puzzles
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Finished a geography round? Switch formats without leaving 7LittleWord.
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

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions About District Quiz
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Answers about rounds, hints, scoring, and saved progress. Continue with{' '}
            <Link
              href="/blog/how-to-play-district-quiz"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              How to Play District Quiz
            </Link>
            ,{' '}
            <Link
              href="/blog/district-quiz-solving-tips"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              District Quiz Solving Tips
            </Link>
            ,{' '}
            <Link
              href="/play/classroom-word-puzzles"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              Classroom packs
            </Link>
            , or the{' '}
            <Link href="/play" className="font-semibold text-[#103F2E] hover:underline">
              Word Puzzles Hub
            </Link>
            .
          </p>
        </div>
        <ExpandableFaqAccordion items={DISTRICT_QUIZ_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
