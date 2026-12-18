import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata, Viewport } from 'next';
import {
  Calendar,
  ChevronRight,
  Lightbulb,
  Star,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import BrainPlayView from '@/components/BrainPlayView';
import PlayGameBoard from '@/components/PlayGameBoard';
import RelatedPuzzleStrip from '@/components/RelatedPuzzleStrip';
import MiniCrosswordBoard from '@/components/MiniCrosswordBoard';
import DistrictQuizBoard from '@/components/DistrictQuizBoard';
import MiniCrosswordsArticle, {
  MINI_CROSSWORDS_FAQS,
} from '@/components/MiniCrosswordsArticle';
import SevenLittleWordsArticle, {
  SEVEN_WORDS_FAQS,
} from '@/components/SevenLittleWordsArticle';
import FourLittleWordsArticle, {
  FOUR_WORDS_FAQS,
} from '@/components/FourLittleWordsArticle';
import FiveLittleWordsArticle, {
  FIVE_WORDS_FAQS,
} from '@/components/FiveLittleWordsArticle';
import VocabularyBuilderArticle, {
  VOCABULARY_FAQS,
} from '@/components/VocabularyBuilderArticle';
import ClassroomArticle, {
  CLASSROOM_FAQS,
} from '@/components/ClassroomArticle';
import DistrictQuizArticle, {
  DISTRICT_QUIZ_FAQS,
} from '@/components/DistrictQuizArticle';
import JsonLd from '@/components/JsonLd';
import {
  DISTRICT_QUIZ_ROUNDS,
  MINI_CROSSWORDS,
  PLAY_MODES,
  getPlayModeBySlug,
  getPlayableSetsForMode,
} from '@/lib/play-modes';
import {
  BRAIN_PUZZLE_MODES,
  brainPuzzlePath,
  getBrainPuzzleMode,
} from '@/lib/brain-puzzles';
import {
  buildPageMetadata,
  faqJsonLd,
  webPageJsonLd,
} from '@/lib/seo';

export const viewport: Viewport = {
  themeColor: '#174C3C',
};

export function generateStaticParams() {
  return [
    ...PLAY_MODES.map((m) => ({ mode: m.slug })),
    ...BRAIN_PUZZLE_MODES.map((m) => ({ mode: m.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  const brain = getBrainPuzzleMode(mode);
  if (brain) {
    return buildPageMetadata({
      title: `${brain.title} Online – Play Free`,
      description: brain.description,
      pathname: brainPuzzlePath(brain.slug),
      absoluteTitle: true,
    });
  }
  const meta = getPlayModeBySlug(mode);
  if (!meta) {
    return buildPageMetadata({
      title: 'Puzzle Mode Not Found',
      description: 'Browse playable word puzzles on 7LittleWord.',
      pathname: `/play/${mode}`,
      noIndex: true,
    });
  }
  if (meta.slug === 'mini-crosswords') {
    return buildPageMetadata({
      title: 'Mini Crosswords Online – Play Free Interactive Crossword Puzzles',
      description:
        'Play free mini crosswords online with 10 interactive grids. Solve fun Across and Down clues about vocabulary, geography, everyday objects and more.',
      pathname: '/play/mini-crosswords',
      absoluteTitle: true,
      ogTitle: 'Mini Crosswords Online – Play Free Interactive Puzzles',
      ogDescription:
        'Solve compact crossword puzzles with interactive Across and Down clues. Choose a grid and start playing.',
      twitterDescription:
        'Choose a mini crossword grid, solve Across and Down clues, and complete interactive word puzzles.',
      image: {
        url: '/images/mini-crosswords-social.jpg',
        width: 1200,
        height: 630,
        alt: 'Interactive mini crossword puzzle with Across and Down clues',
      },
    });
  }
  if (meta.slug === '7-little-words') {
    return buildPageMetadata({
      title: '7 Little Words Online – Play Free Word Puzzles & Solve Clues',
      description:
        'Play 7 Little Words online with 11 puzzle sheets. Match scrambled letter chunks to seven clues, use hints and solve interactive word puzzles.',
      pathname: '/play/7-little-words',
      absoluteTitle: true,
      ogTitle: '7 Little Words Online – Play Free Word Puzzles',
      ogDescription:
        'Solve seven clues by combining scrambled letter chunks. Choose a puzzle sheet and start playing.',
      twitterDescription:
        'Match scrambled letter chunks to seven clues and complete interactive word puzzles.',
      image: {
        url: '/images/7-little-words-social.jpg',
        width: 1200,
        height: 630,
        alt: 'Interactive seven-clue letter chunk word puzzle',
      },
    });
  }
  if (meta.slug === '4-little-words') {
    return buildPageMetadata({
      title: '4 Little Words Online – Play Free Word Puzzles',
      description:
        'Play 4 Little Words online with five interactive puzzle rounds. Solve four clues by selecting letter tiles, use hints and shuffle tiles to complete each word.',
      pathname: '/play/4-little-words',
      absoluteTitle: true,
      ogTitle: '4 Little Words Online – Play Free Word Puzzles',
      ogDescription:
        'Solve four clues using letter tiles in this quick and interactive word puzzle game.',
      twitterDescription:
        'Play four-clue word puzzles, select letter tiles and solve each round.',
      image: {
        url: '/images/4-little-words-game-preview.jpg',
        width: 1200,
        height: 630,
        alt: '4 Little Words online puzzle showing four word clues and selectable letter tiles.',
      },
    });
  }
  if (meta.slug === '5-little-words') {
    return buildPageMetadata({
      title: '5 Little Words Online – Play Free Word Tile Puzzles',
      description:
        'Play 5 Little Words online with five practice puzzles. Solve five clues by selecting letter tiles, use hints and shuffle tiles to complete each word.',
      pathname: '/play/5-little-words',
      absoluteTitle: true,
      ogTitle: '5 Little Words Online – Play Free Word Tile Puzzles',
      ogDescription:
        'Solve five clues using letter tiles in this interactive word puzzle game.',
      twitterDescription:
        'Play five-clue word puzzles, select letter tiles and complete each round.',
      image: {
        url: '/images/5-little-words-game-preview.jpg',
        width: 1200,
        height: 630,
        alt: '5 Little Words online puzzle showing five clues and selectable letter tiles.',
      },
    });
  }
  if (meta.slug === 'vocabulary-builder') {
    return buildPageMetadata({
      title: 'Vocabulary Builder Online – Free Vocabulary Word Puzzles',
      description:
        'Play free vocabulary word puzzles across four packs: meanings, idioms, literature, and language roots. Solve seven interactive letter-tile clues per round.',
      pathname: '/play/vocabulary-builder',
      absoluteTitle: true,
      ogTitle: 'Vocabulary Builder Online – Free Vocabulary Word Puzzles',
      ogDescription:
        'Build vocabulary with interactive word-tile puzzles covering meanings, idioms, literature, and roots across four practice packs.',
      twitterDescription:
        'Practise word meanings, idioms, literature terms, and language roots with seven-clue vocabulary puzzles.',
      image: {
        url: '/images/vocabulary-builder-game-preview.jpg',
        width: 1200,
        height: 630,
        alt: 'Vocabulary Builder online game showing seven vocabulary clues and selectable letter tiles',
      },
    });
  }
  if (meta.slug === 'classroom-word-puzzles') {
    return buildPageMetadata({
      title: 'Classroom Word Puzzles Online – 4 Educational Subject Packs',
      description:
        'Explore classroom word puzzles across Botany, Geography, Wildlife and Literature. Solve interactive word-tile challenges with seven clues per round.',
      pathname: '/play/classroom-word-puzzles',
      absoluteTitle: true,
      ogTitle: 'Classroom Word Puzzles Online – 4 Educational Subject Packs',
      ogDescription:
        'Explore four educational subject packs and solve interactive word puzzles covering Botany, Geography, Wildlife and Literature.',
      twitterDescription:
        'Explore Botany, Geography, Wildlife and Literature through interactive classroom word puzzles.',
      image: {
        url: '/images/classroom-word-puzzles.jpg',
        width: 1200,
        height: 630,
        alt: 'Classroom word puzzles featuring educational vocabulary challenges across different subjects',
      },
    });
  }
  if (meta.slug === 'district-quiz') {
    return buildPageMetadata({
      title: 'District Quiz Online – Match City Districts to World Cities',
      description:
        'Play free District Quiz online. Match famous neighborhoods, historic quarters, and waterfront districts to their home cities across four geography rounds.',
      pathname: '/play/district-quiz',
      absoluteTitle: true,
      ogTitle: 'District Quiz Online – Match City Districts to World Cities',
      ogDescription:
        'Four themed geography rounds with seven questions each. Use hints, learn place facts, and save progress in your browser.',
      twitterDescription:
        'Match iconic city districts and quarters to their home cities in this free interactive geography quiz.',
      image: {
        url: '/images/district-quiz.jpg',
        width: 1200,
        height: 630,
        alt: 'District Quiz geography game matching city districts and neighborhoods to world cities',
      },
    });
  }
  return buildPageMetadata({
    title: `Play ${meta.title} Online — ${meta.tagline}`,
    description: meta.description,
    pathname: `/play/${meta.slug}`,
  });
}

export default async function PlayModePage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;
  const brain = getBrainPuzzleMode(mode);
  if (brain) return <BrainPlayView mode={brain} />;
  const meta = getPlayModeBySlug(mode);
  if (!meta) notFound();

  const isCrossword = meta.slug === 'mini-crosswords';
  const isSevenWords = meta.slug === '7-little-words';
  const isFourWords = meta.slug === '4-little-words';
  const isFiveWords = meta.slug === '5-little-words';
  const isVocabulary = meta.slug === 'vocabulary-builder';
  const isClassroom = meta.slug === 'classroom-word-puzzles';
  const isDistrictQuiz = meta.slug === 'district-quiz';
  const tileSets = isCrossword || isDistrictQuiz ? [] : getPlayableSetsForMode(meta.slug);
  const useLabeledSelector = isClassroom || isVocabulary;

  const breadcrumbs = [
    { name: 'Word Puzzles Hub', path: '/play' },
    { name: meta.title, path: `/play/${meta.slug}` },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {isCrossword && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: 'Mini Crosswords Online – Play Free Interactive Crossword Puzzles',
              description:
                'Play free mini crosswords online with 10 interactive grids. Solve Across and Down clues using vocabulary and general knowledge.',
              pathname: '/play/mini-crosswords',
            })}
          />
          <JsonLd data={faqJsonLd(MINI_CROSSWORDS_FAQS)} />
        </>
      )}
      {isSevenWords && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: '7 Little Words Online – Play Free Word Puzzles & Solve Clues',
              description:
                'Play an interactive seven-clue word puzzle by combining scrambled letter chunks to form answers.',
              pathname: '/play/7-little-words',
            })}
          />
          <JsonLd data={faqJsonLd(SEVEN_WORDS_FAQS)} />
        </>
      )}
      {isFourWords && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: '4 Little Words Online – Play Free Word Puzzles',
              description:
                'Play 4 Little Words online with five interactive puzzle rounds. Solve four clues by selecting letter tiles, use hints and shuffle tiles to complete each word.',
              pathname: '/play/4-little-words',
            })}
          />
          <JsonLd data={faqJsonLd(FOUR_WORDS_FAQS)} />
        </>
      )}
      {isFiveWords && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: '5 Little Words Online – Play Free Word Tile Puzzles',
              description:
                'Play 5 Little Words online with five practice puzzles. Solve five clues by selecting letter tiles, use hints and shuffle tiles to complete each word.',
              pathname: '/play/5-little-words',
            })}
          />
          <JsonLd data={faqJsonLd(FIVE_WORDS_FAQS)} />
        </>
      )}
      {isVocabulary && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: 'Vocabulary Builder',
              description:
                'Play free vocabulary word puzzles across four packs covering meanings, idioms, literature, and language roots.',
              pathname: '/play/vocabulary-builder',
            })}
          />
          <JsonLd data={faqJsonLd(VOCABULARY_FAQS)} />
        </>
      )}
      {isClassroom && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: 'Classroom Word Puzzles',
              description:
                'Explore interactive classroom word puzzles across Botany, Geography, Wildlife and Literature.',
              pathname: '/play/classroom-word-puzzles',
            })}
          />
          <JsonLd data={faqJsonLd(CLASSROOM_FAQS)} />
        </>
      )}
      {isDistrictQuiz && (
        <>
          <JsonLd
            data={webPageJsonLd({
              name: 'District Quiz',
              description:
                'Play free District Quiz online. Match famous neighborhoods, historic quarters, and waterfront districts to their home cities.',
              pathname: '/play/district-quiz',
            })}
          />
          <JsonLd data={faqJsonLd(DISTRICT_QUIZ_FAQS)} />
        </>
      )}

      <Breadcrumbs items={breadcrumbs} />

      {/* Warm paper play banner matching mockup */}
      <header className="puzzle-hero-warm border border-[#DFDDD2] rounded-2xl px-6 sm:px-10 py-7 sm:py-8 mb-5 sheet-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#F4C44E] text-[#14201A] font-sans text-[11px] font-bold tracking-[0.08em] uppercase">
              {meta.clueCountLabel}
            </span>
            <h1 className="mt-2.5 font-editorial text-[30px] sm:text-[42px] font-bold tracking-tight text-[#14201A] leading-tight">
              <span className="amber-underline">{meta.title}</span>
            </h1>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#435249] leading-relaxed">
              {meta.description}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2.5 shrink-0" aria-hidden="true">
            {meta.previewTiles.map((chunk, i) => (
              <span
                key={chunk}
                className={`tile-wood min-w-[52px] px-3 h-14 rounded-2xl flex items-center justify-center font-editorial text-[22px] font-bold ${
                  i === 0 ? '-rotate-6' : i === 1 ? 'rotate-3' : '-rotate-2'
                }`}
              >
                {chunk}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Quick switcher between all puzzle modes */}
      <nav
        aria-label="Switch puzzle category"
        className="mb-6 flex flex-wrap items-center gap-2"
      >
        <Link
          href="/play"
          className="px-3.5 py-2 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#515F57] hover:text-[#103F2E] hover:border-[#103F2E] transition-colors"
        >
          &larr; All Puzzles
        </Link>
        {PLAY_MODES.map((item) => {
          const active = item.slug === meta.slug;
          return (
            <Link
              key={item.slug}
              href={`/play/${item.slug}`}
              className={`px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#103F2E] text-[#F4C44E] border border-[#0B2E21]'
                  : 'bg-[#FFFDF7] border border-[#D4D1C4] text-[#14201A] hover:border-[#176B4D]'
              }`}
            >
              {item.shortTitle}
            </Link>
          );
        })}
      </nav>

      {/* Active interactive board */}
      {isCrossword ? (
        <MiniCrosswordBoard puzzles={MINI_CROSSWORDS} />
      ) : isDistrictQuiz ? (
        <DistrictQuizBoard rounds={DISTRICT_QUIZ_ROUNDS} />
      ) : (
        <PlayGameBoard
          puzzles={tileSets}
          selectorStyle={useLabeledSelector ? 'labeled' : 'numbered'}
        />
      )}

      {/* Full editorial articles for every play mode (rich content + FAQ schema) */}
      {isCrossword ? (
        <MiniCrosswordsArticle />
      ) : isSevenWords ? (
        <SevenLittleWordsArticle />
      ) : isFourWords ? (
        <FourLittleWordsArticle />
      ) : isFiveWords ? (
        <FiveLittleWordsArticle />
      ) : isVocabulary ? (
        <VocabularyBuilderArticle />
      ) : isClassroom ? (
        <ClassroomArticle />
      ) : isDistrictQuiz ? (
        <DistrictQuizArticle />
      ) : null}

      <RelatedPuzzleStrip currentSlug={meta.slug} includeWordPuzzles />

      {/* Bottom 3-column utility row */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href={
            isCrossword
              ? '/blog/how-to-play-mini-crosswords'
              : isFourWords
              ? '/blog/how-to-solve-4-little-words'
              : isFiveWords
              ? '/blog/how-to-solve-5-little-words'
              : isVocabulary
              ? '/blog/vocabulary-puzzle-solving-tips'
              : isClassroom
              ? '/blog/educational-word-puzzle-tips'
              : isDistrictQuiz
              ? '/blog/district-quiz-solving-tips'
              : '/blog/how-to-solve-7-little-words'
          }
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FCF3D4] text-[#9A6300] mb-3">
              <Lightbulb className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Need Help?
            </h3>
            <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
              Check out practical solving tips and suffix strategies.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#103F2E] group-hover:underline">
            View Tips <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </Link>

        <Link
          href="/answers"
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E6F4EC] text-[#103F2E] mb-3">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Explore Archives
            </h3>
            <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
              Browse past puzzle dates, monthly sheets, and explanations.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#103F2E] group-hover:underline">
            View Archive <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </Link>

        <Link
          href="/word-helper"
          className="group bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sheet-shadow hover:border-[#176B4D] transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FCF3D4] text-[#9A6300] mb-3">
              <Star className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Try Our Tools
            </h3>
            <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
              Match partial patterns, word lengths, and puzzle synonyms.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#103F2E] group-hover:underline">
            Open Tools <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </Link>
      </section>
    </div>
  );
}
