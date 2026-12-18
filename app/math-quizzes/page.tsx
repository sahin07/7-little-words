import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import QuizHubNav from '@/components/QuizHubNav';
import QuizHubSections from '@/components/QuizHubSections';
import {
  getQuizzesByCategory,
  getQuizHubGroups,
  MATH_QUIZ_HUB_PATH,
  QUIZ_HUB_PATH,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Math Quizzes – Grade 1 to Calculus, 7 Questions',
  description:
    'Play timed math quizzes with 3 levels of 7 questions. Topics are grouped by grade, high school, precalculus, calculus, and math subjects.',
  pathname: MATH_QUIZ_HUB_PATH,
  absoluteTitle: true,
});

export default function MathQuizzesPage() {
  const quizzes = getQuizzesByCategory('Math');
  const groups = getQuizHubGroups('Math');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: 'Math Quizzes',
          description:
            'A hub of timed math quizzes with 3 levels of 7 questions, grouped by grade and subject.',
          pathname: MATH_QUIZ_HUB_PATH,
        })}
      />

      <Breadcrumbs
        items={[
          { name: '7 Questions Quizzes', path: QUIZ_HUB_PATH },
          { name: 'Math Quizzes', path: MATH_QUIZ_HUB_PATH },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {quizzes.length} quizzes · 3 levels each topic
          </span>
        }
        title="Math Quizzes"
        description="Pick a math quiz and press Play. Topics are grouped by Grade 1 through Grade 8, high school, precalculus, calculus, and math subjects. Each quiz has 3 levels of 7 questions and a 30-second timer."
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
