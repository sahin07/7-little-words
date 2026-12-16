import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import { getAllCategories, getAllClues } from '@/lib/data';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '7 Little Words Clue Categories & Topics',
  description:
    'Browse 7 Little Words answers by topic: Plants & Nature, Geography, Vocabulary, Objects, Animals, Food, Literature, Culture, Expressions, and Science.',
  pathname: '/categories',
  absoluteTitle: true,
});

export default function CategoriesIndexPage() {
  const categories = getAllCategories();
  const clues = getAllClues();
  const rail = getAnswersRailData();
  const counts = new Map<string, number>();
  for (const c of clues) {
    counts.set(c.category, (counts.get(c.category) ?? 0) + 1);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Little Words Clue Categories & Topics',
          description:
            'Browse 7 Little Words answers by topic across ten subject packs.',
          pathname: '/categories',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Categories', path: '/categories' },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold tabular-nums">
            {categories.length} topics · {clues.length} indexed clues
          </span>
        }
        title="7 Little Words Categories"
        description="Pack-style topic browse — open a subject for tile groups, full answers, and links into every clue page."
        className="mb-8"
        action={
          <Link
            href="/clue-finder"
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            Clue Finder
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6 order-2 lg:order-1">
          <div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
              Browse by topic
            </h2>
            <p className="mt-1 text-[14px] text-[#515F57]">
              Each category opens an answer list with tiles = word links into
              clue pages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((cat) => {
              const count = counts.get(cat.slug) ?? 0;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="group bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden flex flex-col hover:border-[#176B4D] transition-colors"
                >
                  {cat.image && (
                    <div className="relative h-36 w-full overflow-hidden bg-[#E9F5EF]">
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 40vw"
                        referrerPolicy="no-referrer"
                        className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                          cat.slug === 'geography'
                            ? 'scale-110 group-hover:scale-115'
                            : ''
                        }`}
                      />
                    </div>
                  )}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-[12px] text-[#515F57] tabular-nums font-mono font-semibold">
                        {count} {count === 1 ? 'clue' : 'clues'}
                      </p>
                      <h3 className="mt-1 font-editorial text-[22px] font-bold text-[#14201A] group-hover:text-[#176B4D] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#515F57] line-clamp-3">
                        {cat.description || cat.longDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#176B4D]">
                      Open {cat.shortName.toLowerCase()} answers
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <AnswersInterlinkStrip currentPath="/categories" />
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
