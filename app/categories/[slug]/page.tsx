import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Search } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import DayAnswerOpenList from '@/components/DayAnswerOpenList';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import PopularClueCard from '@/components/PopularClueCard';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  getAllCategories,
  getCategoryBySlug,
  getCluesByCategory,
} from '@/lib/data';
import {
  buildPageMetadata,
  clueItemListJsonLd,
  webPageJsonLd,
} from '@/lib/seo';

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return buildPageMetadata({
      title: 'Category Not Found',
      description: 'Browse clue categories on 7LittleWord.',
      pathname: `/categories/${slug}`,
      noIndex: true,
    });
  }
  const clues = getCluesByCategory(category.slug);
  return buildPageMetadata({
    title: `${category.name} 7 Little Words Answers & Clues`,
    description: `${clues.length} ${category.name.toLowerCase()} clues with tile groups and answers. ${category.description}`,
    pathname: `/categories/${category.slug}`,
    absoluteTitle: true,
  });
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const clues = getCluesByCategory(category.slug).sort((a, b) =>
    a.clue.localeCompare(b.clue)
  );
  const otherCategories = getAllCategories().filter(
    (c) => c.slug !== category.slug
  );
  const rail = getAnswersRailData();
  const pathname = `/categories/${category.slug}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: `${category.name} 7 Little Words Answers & Clues`,
          description: category.longDescription,
          pathname,
        })}
      />
      <JsonLd
        data={clueItemListJsonLd({
          name: `${category.name} clue answers`,
          pathname,
          clues,
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: pathname },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold tabular-nums">
            Category pack · {clues.length}{' '}
            {clues.length === 1 ? 'clue' : 'clues'}
          </span>
        }
        title={category.name}
        description={category.longDescription}
        className="mb-8"
        action={
          <Link
            href={`/clue-finder?category=${category.slug}`}
            className="inline-flex items-center gap-1.5 h-11 px-5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Search this topic
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8 order-2 lg:order-1">
          {clues.length > 0 ? (
            <DayAnswerOpenList
              clues={clues}
              title={`${category.shortName} answers (${clues.length})`}
              showCategory={false}
              id="category-answers"
            />
          ) : (
            <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow px-5 py-8 text-center">
              <p className="text-[15px] text-[#515F57]">
                No clues published in this category yet.
              </p>
              <Link
                href="/categories"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#176B4D] hover:underline"
              >
                Browse other categories
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          {clues.length > 0 && (
            <section>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">
                    Reveal cards
                  </h2>
                  <p className="mt-1 text-[13px] text-[#515F57]">
                    Tap tiles when you want a spoiler-friendly peek.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clues.map((clue) => (
                  <PopularClueCard key={clue.slug} clue={clue} />
                ))}
              </div>
            </section>
          )}

          <section className="pt-2 border-t border-[#DCE5DF]">
            <h2 className="font-editorial text-[22px] font-bold text-[#14201A] mb-3">
              Other category packs
            </h2>
            <ul className="flex flex-wrap gap-2">
              {otherCategories.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/categories/${other.slug}`}
                    className="inline-flex h-9 items-center px-3 rounded-lg bg-[#F6F5F0] border border-[#DCE5DF] text-[13px] font-medium text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <AnswersInterlinkStrip currentPath={pathname} />
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
