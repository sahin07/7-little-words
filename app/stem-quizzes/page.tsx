import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import QuizHubNav from '@/components/QuizHubNav';
import QuizHubSections from '@/components/QuizHubSections';
import {
  getQuizHubGroupsForCategories,
  getQuizzesByCategories,
  QUIZ_HUB_PATH,
  STEM_CATEGORIES,
  STEM_HUB_PATH,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'STEM Quizzes – Physics, Chemistry, Biology & More',
  description:
    'Play timed STEM quizzes with 3 levels of 7 questions in physics, chemistry, biology, computer science, engineering, and astronomy.',
  pathname: STEM_HUB_PATH,
  absoluteTitle: true,
});

export default function StemQuizzesPage() {
  const quizzes = getQuizzesByCategories(STEM_CATEGORIES);
  const groups = getQuizHubGroupsForCategories(STEM_CATEGORIES);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: 'STEM Quizzes',
          description:
            'Science and engineering quizzes with 3 levels of 7 questions, grouped by subject.',
          pathname: STEM_HUB_PATH,
        })}
      />

      <Breadcrumbs
        items={[
          { name: '7 Questions Quizzes', path: QUIZ_HUB_PATH },
          { name: 'STEM Quizzes', path: STEM_HUB_PATH },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {quizzes.length} quizzes · 3 levels each topic
          </span>
        }
        title="STEM Quizzes"
        description="Pick a science or engineering quiz and press Play. Topics cover physics, chemistry, biology, computer science, engineering, and astronomy."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <QuizHubSections groups={groups} />
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <QuizHubNav groups={groups} />
        </div>
      </div>
    </div>
  );
}
