import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import BrainPuzzleBoard from '@/components/BrainPuzzleBoard';
import JsonLd from '@/components/JsonLd';
import LogicChallengesArticle, {
  LOGIC_CHALLENGES_FAQS,
} from '@/components/LogicChallengesArticle';
import MatchstickPuzzlesArticle, {
  MATCHSTICK_FAQS,
} from '@/components/MatchstickPuzzlesArticle';
import MathRiddlesArticle, { MATH_RIDDLES_FAQS } from '@/components/MathRiddlesArticle';
import NumberPuzzlesArticle, {
  NUMBER_PUZZLES_FAQS,
} from '@/components/NumberPuzzlesArticle';
import RelatedPuzzleStrip from '@/components/RelatedPuzzleStrip';
import SudokuArticle, { SUDOKU_FAQS } from '@/components/SudokuArticle';
import {
  BRAIN_PUZZLE_MODES,
  brainPuzzlePath,
  type BrainPuzzleKind,
  type BrainPuzzleMode,
} from '@/lib/brain-puzzles';
import { faqJsonLd, webPageJsonLd } from '@/lib/seo';

const BRAIN_FAQS: Record<BrainPuzzleKind, Array<{ question: string; answer: string }>> = {
  'math-riddles': MATH_RIDDLES_FAQS,
  'number-puzzles': NUMBER_PUZZLES_FAQS,
  sudoku: SUDOKU_FAQS,
  'matchstick-puzzles': MATCHSTICK_FAQS,
  'logic-challenges': LOGIC_CHALLENGES_FAQS,
};

function BrainArticle({ kind }: { kind: BrainPuzzleKind }) {
  if (kind === 'math-riddles') return <MathRiddlesArticle />;
  if (kind === 'number-puzzles') return <NumberPuzzlesArticle />;
  if (kind === 'sudoku') return <SudokuArticle />;
  if (kind === 'matchstick-puzzles') return <MatchstickPuzzlesArticle />;
  return <LogicChallengesArticle />;
}

export default function BrainPlayView({ mode }: { mode: BrainPuzzleMode }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <JsonLd
        data={webPageJsonLd({
          name: `${mode.title} – Play Free`,
          description: mode.description,
          pathname: brainPuzzlePath(mode.slug),
        })}
      />
      <JsonLd data={faqJsonLd(BRAIN_FAQS[mode.slug])} />

      <Breadcrumbs
        items={[
          { name: 'Word Puzzles Hub', path: '/play' },
          { name: mode.title, path: brainPuzzlePath(mode.slug) },
        ]}
      />

      <header className="puzzle-hero-warm border border-[#DFDDD2] rounded-2xl px-6 sm:px-10 py-7 sm:py-8 mb-5 sheet-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#F4C44E] text-[#14201A] font-sans text-[11px] font-bold tracking-[0.08em] uppercase">
              {mode.countLabel}
            </span>
            <h1 className="mt-2.5 font-editorial text-[30px] sm:text-[42px] font-bold tracking-tight text-[#14201A] leading-tight">
              <span className="amber-underline">{mode.title}</span>
            </h1>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#435249] leading-relaxed">
              {mode.description}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 shrink-0" aria-hidden="true">
            {mode.previewTiles.map((chunk, index) => (
              <span
                key={`${chunk}-${index}`}
                className={`tile-wood min-w-[52px] px-3 h-14 rounded-2xl flex items-center justify-center font-editorial text-[22px] font-bold ${
                  index === 0 ? '-rotate-6' : index === 1 ? 'rotate-3' : '-rotate-2'
                }`}
              >
                {chunk}
              </span>
            ))}
          </div>
        </div>
      </header>

      <nav aria-label="Switch brain puzzle" className="mb-6 flex flex-wrap items-center gap-2">
        <Link
          href="/play"
          className="px-3.5 py-2 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-semibold text-[#515F57] hover:text-[#103F2E] hover:border-[#103F2E] transition-colors"
        >
          &larr; All Puzzles
        </Link>
        {BRAIN_PUZZLE_MODES.map((item) => {
          const active = item.slug === mode.slug;
          return (
            <Link
              key={item.slug}
              href={brainPuzzlePath(item.slug)}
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

      <BrainPuzzleBoard kind={mode.slug} />

      <BrainArticle kind={mode.slug} />

      <RelatedPuzzleStrip currentSlug={mode.slug} />
    </div>
  );
}
