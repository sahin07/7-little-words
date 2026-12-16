import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClueFinderWidget from '@/components/ClueFinderWidget';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  getAllCategories,
  getAllClues,
  getDistinctLetterCounts,
} from '@/lib/data';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; length?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const hasQuery = Boolean(sp.q || sp.category || sp.length);
  return buildPageMetadata({
    title: '7 Little Words Clue Finder & Answer Database',
    description:
      'Search 7 Little Words clues by keyword, answer word, letter count, or topical category to find clear explanations and tile breakdowns.',
    pathname: '/clue-finder',
    noIndex: hasQuery,
  });
}

export default async function ClueFinderPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; length?: string }>;
}) {
  const sp = await searchParams;
  const clues = getAllClues();
  const categories = getAllCategories();
  const letterCounts = getDistinctLetterCounts();
  const rail = getAnswersRailData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Little Words Clue Finder & Answer Database',
          description:
            'Search 7 Little Words clues by keyword, answer word, letter count, or category.',
          pathname: '/clue-finder',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Clue Finder', path: '/clue-finder' },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold tabular-nums">
            {clues.length} clues · {categories.length} categories
          </span>
        }
        title="7 Little Words Clue Finder"
        description="Search across our curated reference database by clue phrasing, answer word, synonym, category, or exact letter count."
        action={
          <Link
            href="/word-helper"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            Search by known letters
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 order-2 lg:order-1 space-y-6">
          <ClueFinderWidget
            clues={clues}
            categories={categories}
            letterCounts={letterCounts}
            initialQuery={sp.q ?? ''}
            initialCategory={sp.category ?? 'all'}
            initialLength={sp.length ?? 'all'}
          />
          <AnswersInterlinkStrip currentPath="/clue-finder" />
        </div>
        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
