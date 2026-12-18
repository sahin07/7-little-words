import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import QuizPlayBoard from '@/components/QuizPlayBoard';
import RelatedPuzzleStrip from '@/components/RelatedPuzzleStrip';
import RelatedQuizRail from '@/components/RelatedQuizRail';
import {
  getAllQuizzes,
  getQuizBySlug,
  getRelatedQuizzes,
  QUIZ_HUB_PATH,
  quizHubCrumbFor,
  quizHubLabelFor,
  quizHubPathFor,
  quizPath,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return getAllQuizzes().map((quiz) => ({ slug: quiz.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const quiz = getQuizBySlug(slug);
  if (!quiz) {
    return buildPageMetadata({
      title: 'Quiz Not Found',
      description: 'Browse the 7-question quiz hub.',
      pathname: quizPath(slug),
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: quiz.title,
    description: quiz.description,
    pathname: quizPath(quiz.slug),
    absoluteTitle: true,
  });
}

export default async function QuizPlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const quiz = getQuizBySlug(slug);
  if (!quiz) notFound();

  const related = getRelatedQuizzes(quiz);
  const hubCrumb = quizHubCrumbFor(quiz);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: quiz.title,
          description: quiz.description,
          pathname: quizPath(quiz.slug),
        })}
      />

      <Breadcrumbs
        items={[
          { name: '7 Questions Quizzes', path: QUIZ_HUB_PATH },
          ...(hubCrumb ? [hubCrumb] : []),
          { name: quiz.shortTitle, path: quizPath(quiz.slug) },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <header className="rounded-2xl overflow-hidden bg-[#103F2E] text-white border border-[#0B2E21] border-b-4 border-b-[#F4C44E] sheet-shadow px-6 sm:px-8 py-7">
            <p className="text-[13px] text-[#CFE6DA]">
              {quiz.kicker} · 3 levels · 7 questions · 30s each
            </p>
            <h1 className="mt-2 font-editorial text-[30px] sm:text-[40px] font-bold tracking-tight leading-tight">
              {quiz.title}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#D8EAE0] max-w-[62ch]">
              {quiz.description}
            </p>
          </header>

          <QuizPlayBoard quiz={quiz} />

          {quiz.category === 'Brain Challenges' && (
            <RelatedPuzzleStrip heading="Related puzzles" />
          )}

          <p className="text-[13px] leading-relaxed text-[#6A776F]">
            Unofficial trivia for practice and fun. 7LittleWord is not affiliated
            with the rights holders of these topics or the publisher of 7 Little
            Words.
          </p>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <RelatedQuizRail
            quizzes={related}
            currentSlug={quiz.slug}
            hubHref={quizHubPathFor(quiz)}
            hubLabel={quizHubLabelFor(quiz)}
          />
        </div>
      </div>
    </div>
  );
}
