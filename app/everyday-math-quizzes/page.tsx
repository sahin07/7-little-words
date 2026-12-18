import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import QuizHubNav from '@/components/QuizHubNav';
import QuizHubSections from '@/components/QuizHubSections';
import {
  EVERYDAY_MATH_HUB_PATH,
  getQuizzesByCategory,
  getQuizHubGroups,
  QUIZ_HUB_PATH,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Everyday Math Quizzes – Mental Math, Shopping & More',
  description:
    'Play timed everyday math quizzes with 3 levels of 7 questions, including mental math, shopping, travel, cooking, and personal finance.',
  pathname: EVERYDAY_MATH_HUB_PATH,
  absoluteTitle: true,
});

export default function EverydayMathQuizzesPage() {
  const quizzes = getQuizzesByCategory('Everyday Math');
  const groups = getQuizHubGroups('Everyday Math');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: 'Everyday Math Quizzes',
          description:
            'Practical math quizzes with 3 levels of 7 questions, from mental math to shopping, travel, and finance.',
          pathname: EVERYDAY_MATH_HUB_PATH,
        })}
      />

      <Breadcrumbs
        items={[
          { name: '7 Questions Quizzes', path: QUIZ_HUB_PATH },
          { name: 'Everyday Math', path: EVERYDAY_MATH_HUB_PATH },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {quizzes.length} quizzes · 3 levels each topic
          </span>
        }
        title="Everyday Math Quizzes"
        description="Practice practical math with timed quizzes. Each quiz has 3 levels of 7 questions and a 30-second timer."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <QuizHubSections groups={groups} hideCategoryHeading />
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <QuizHubNav groups={groups} />
        </div>
      </div>
    </div>
  );
}
