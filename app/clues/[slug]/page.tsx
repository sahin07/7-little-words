import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import ClueWordDefinition from '@/components/ClueWordDefinition';
import PopularClueCard from '@/components/PopularClueCard';
import JsonLd from '@/components/JsonLd';
import {
  getAllClues,
  getClueBySlug,
  getWordTranslations,
  getCluesForPuzzle,
  getPuzzleAppearancesForClue,
  getRelatedClues,
  getSiblingCluesInPuzzle,
} from '@/lib/data';
import { getAnswersRailData } from '@/lib/answers-hub';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return getAllClues().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const clue = getClueBySlug(slug);
  if (!clue) {
    return buildPageMetadata({
      title: 'Clue Not Found',
      description: 'Search the 7LittleWord clue database for definitions and answers.',
      pathname: `/clues/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${clue.clue} 7 Little Words`,
    description: `${clue.clue} 7 Little Words answer is ${clue.answer} (${clue.letterCount} letters). See tile groups, definition, synonyms, and related clue links.`,
    pathname: `/clues/${clue.slug}`,
    absoluteTitle: true,
    noIndex: !clue.indexable,
    ogTitle: `${clue.clue} 7 Little Words Answer — ${clue.answer}`,
    ogDescription: `Possible solution: ${clue.answer}. ${clue.explanation.slice(0, 140)}`,
  });
}

function slashDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return `${m}/${d}/${y}`;
}

export default async function ClueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const clue = getClueBySlug(slug);
  if (!clue) notFound();

  const related = getRelatedClues(clue, 4);
  const appearingIn = getPuzzleAppearancesForClue(clue.slug);
  const primaryAppearance = appearingIn[0];
  const siblingBundle = getSiblingCluesInPuzzle(
    clue.slug,
    primaryAppearance?.puzzleSlug
  );
  const puzzleClues = siblingBundle
    ? getCluesForPuzzle(siblingBundle.puzzle)
    : [];
  const clueIndex = siblingBundle?.index ?? -1;
  const prevClue = clueIndex > 0 ? puzzleClues[clueIndex - 1] : null;
  const nextClue =
    clueIndex >= 0 && clueIndex < puzzleClues.length - 1
      ? puzzleClues[clueIndex + 1]
      : null;

  const rail = getAnswersRailData();
  const translations = getWordTranslations(clue.answer);

  const breadcrumbItems = primaryAppearance
    ? [
        { name: 'Answers Today', path: '/7-little-words-answers-today' },
        { name: 'Archive', path: '/answers' },
        {
          name: `Answers for ${slashDate(primaryAppearance.date)}`,
          path: `/answers/${primaryAppearance.puzzleSlug}`,
        },
        { name: clue.clue, path: `/clues/${clue.slug}` },
      ]
    : [
        { name: 'Clue Finder', path: '/clue-finder' },
        { name: clue.categoryLabel, path: `/categories/${clue.category}` },
        { name: clue.clue, path: `/clues/${clue.slug}` },
      ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: `${clue.clue} 7 Little Words Answer`,
          description: clue.explanation,
          pathname: `/clues/${clue.slug}`,
        })}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6 order-2 lg:order-1">
          <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
            <div className="px-6 sm:px-10 py-8 bg-[#103F2E] text-white border-b-4 border-[#F4C44E]">
              <p className="text-[13px] text-[#CFE6DA]">
                <Link
                  href={`/categories/${clue.category}`}
                  className="text-[#F4C44E] font-semibold hover:underline"
                >
                  {clue.categoryLabel}
                </Link>
                <span className="mx-2 text-white/40" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums text-white font-semibold">
                  {clue.letterCount} letters
                </span>
                {siblingBundle && (
                  <>
                    <span className="mx-2 text-white/40" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      Puzzle {siblingBundle.puzzle.setIndex ?? 1} of edition #
                      {siblingBundle.puzzle.puzzleNumber}
                    </span>
                  </>
                )}
              </p>

              <h1 className="mt-2 font-editorial text-[30px] sm:text-[40px] font-bold tracking-tight text-white leading-tight">
                7 Little Words {clue.clue} Answer
              </h1>

              <p className="mt-3 text-[15px] leading-relaxed text-[#D8EAE0] max-w-[62ch]">
                Below is the answer to 7 Little Words{' '}
                <strong className="text-white font-semibold">{clue.clue}</strong>{' '}
                which contains{' '}
                <span className="font-mono font-semibold text-[#F4C44E] tabular-nums">
                  {clue.letterCount}
                </span>{' '}
                letters.
                {primaryAppearance && (
                  <>
                    {' '}
                    This clue appears in{' '}
                    <Link
                      href={`/answers/${primaryAppearance.puzzleSlug}`}
                      className="text-[#F4C44E] font-semibold hover:underline"
                    >
                      answers for {slashDate(primaryAppearance.date)}
                    </Link>
                    {primaryAppearance.puzzleNumber != null && (
                      <>
                        {' '}
                        (edition #{primaryAppearance.puzzleNumber})
                      </>
                    )}
                    .
                  </>
                )}
              </p>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              {/* Site B style solution box */}
              <div className="rounded-2xl border-2 border-dashed border-[#176B4D] bg-[#E6F4EC] px-5 py-5 sm:px-6 sm:py-6">
                <h2 className="font-editorial text-[20px] sm:text-[22px] font-bold text-[#103F2E]">
                  {clue.clue} 7 Little Words
                </h2>
                <p className="mt-3 text-[15px] text-[#365445]">
                  Possible solution:{' '}
                  <span className="font-mono text-[22px] sm:text-[28px] font-bold tracking-[0.12em] text-[#14201A]">
                    {clue.answer}
                  </span>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[12px] font-medium text-[#365445]">
                    Tile groups:
                  </span>
                  {clue.tileGroups.map((group, i) => (
                    <span
                      key={`${group}-${i}`}
                      className="px-3.5 py-2 rounded-xl tile-ivory font-mono text-[15px] font-bold tracking-[0.12em]"
                    >
                      {group}
                    </span>
                  ))}
                </div>
                {!clue.indexable && (
                  <p className="mt-3 text-[12px] text-[#8A5A00]">
                    Pending exact puzzle verification — labeled for editorial
                    reference.
                  </p>
                )}
              </div>

              {/* Prev / next within puzzle + all answers for day */}
              <div className="flex flex-wrap gap-2">
                {prevClue && (
                  <Link
                    href={`/clues/${prevClue.slug}`}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#D4D1C4] bg-white text-[13px] font-semibold text-[#14201A] hover:border-[#176B4D]"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Previous clue
                  </Link>
                )}
                {siblingBundle && (
                  <Link
                    href={`/answers/${siblingBundle.puzzle.slug}`}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold"
                  >
                    All answers for {slashDate(siblingBundle.puzzle.date)}
                  </Link>
                )}
                {nextClue && (
                  <Link
                    href={`/clues/${nextClue.slug}`}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#D4D1C4] bg-white text-[13px] font-semibold text-[#14201A] hover:border-[#176B4D]"
                  >
                    Next clue
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <ClueWordDefinition clue={clue} translations={translations} />

              {clue.alternateAnswers.length > 0 && (
                <section className="p-5 sm:p-6 rounded-2xl bg-[#FAFBF9] border border-[#DCE5DF]">
                  <h2 className="font-editorial text-[19px] font-semibold text-[#17231D]">
                    Other possible answers for this clue
                  </h2>
                  <p className="mt-1 text-[13px] text-[#56635B]">
                    Depending on letter count and remaining tiles, one of these
                    may fit instead:
                  </p>
                  <ul className="mt-4 divide-y divide-[#E4EBE6]">
                    {clue.alternateAnswers.map((alt) => (
                      <li
                        key={alt.answer}
                        className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[15px] font-medium tracking-[0.12em] text-[#176B4D]">
                            {alt.answer}
                          </span>
                          <span className="font-mono text-[12px] text-[#56635B] tabular-nums whitespace-nowrap">
                            {alt.letterCount} letters
                          </span>
                        </div>
                        <p className="text-[13px] text-[#56635B] sm:text-right max-w-[46ch]">
                          {alt.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <aside className="rounded-2xl border border-[#DCE5DF] bg-[#FAFBF9] p-5 sm:p-6">
                <h2 className="font-editorial text-[18px] font-semibold text-[#17231D]">
                  Quick facts
                </h2>
                <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
                  <div>
                    <dt className="text-[12px] text-[#56635B]">Letter count</dt>
                    <dd className="mt-0.5 font-mono font-medium text-[#17231D] tabular-nums">
                      {clue.letterCount} letters ({clue.tileGroups.length} groups)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#56635B]">Category</dt>
                    <dd className="mt-0.5">
                      <Link
                        href={`/categories/${clue.category}`}
                        className="font-medium text-[#176B4D] hover:underline"
                      >
                        {clue.categoryLabel}
                      </Link>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#56635B]">
                      Source puzzle date
                    </dt>
                    <dd className="mt-0.5 text-[#17231D]">
                      {clue.sourcePuzzleDate ?? 'Evergreen editorial reference'}
                    </dd>
                  </div>
                  {appearingIn.length > 0 && (
                    <div>
                      <dt className="text-[12px] text-[#56635B]">
                        Appears in archive
                      </dt>
                      <dd className="mt-0.5 space-y-1 text-[13px]">
                        {appearingIn.map((p) => (
                          <div key={p.puzzleSlug}>
                            <Link
                              href={`/answers/${p.puzzleSlug}`}
                              className="text-[#176B4D] hover:underline"
                            >
                              {p.displayDate}
                              {p.puzzleNumber != null && (
                                <span className="ml-1 font-mono tabular-nums">
                                  #{p.puzzleNumber}
                                </span>
                              )}
                            </Link>
                          </div>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </aside>
            </div>
          </article>

          {/* Other clues in the same puzzle — site B */}
          {siblingBundle && siblingBundle.siblings.length > 0 && (
            <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
              <div className="px-5 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8]">
                <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
                  Other answers in this puzzle
                </h2>
                <p className="mt-0.5 text-[13px] text-[#515F57]">
                  Edition #{siblingBundle.puzzle.puzzleNumber} ·{' '}
                  {siblingBundle.puzzle.displayDate}
                </p>
              </div>
              <ul className="divide-y divide-[#EAE7DC]">
                {siblingBundle.siblings.map((sib) => (
                  <li key={sib.slug}>
                    <Link
                      href={`/clues/${sib.slug}`}
                      className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 hover:bg-[#FAF8F2] transition-colors"
                    >
                      <span className="font-medium text-[#14201A]">
                        {sib.clue}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-[#515F57] tabular-nums">
                        {sib.letterCount} letters
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section>
              <h2 className="font-editorial text-[26px] font-bold tracking-tight text-[#17231D] mb-5">
                Related clues to explore
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {related.map((item) => (
                  <PopularClueCard key={item.slug} clue={item} />
                ))}
              </div>
            </section>
          )}

          <AnswersInterlinkStrip currentPath={`/clues/${clue.slug}`} />
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
