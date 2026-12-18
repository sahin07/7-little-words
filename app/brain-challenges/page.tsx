import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import BrainPuzzleCards from '@/components/BrainPuzzleCards';
import QuizHubNav from '@/components/QuizHubNav';
import QuizHubSections from '@/components/QuizHubSections';
import {
  BRAIN_HUB_PATH,
  getQuizzesByCategory,
  getQuizHubGroups,
  QUIZ_HUB_PATH,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Brain Challenges – Math Puzzles, Sudoku & Riddles',
  description:
    'Play timed brain challenges with 3 levels of 7 questions, including number sequences, math puzzles, riddles, Sudoku, and magic squares.',
  pathname: BRAIN_HUB_PATH,
  absoluteTitle: true,
});

export default function BrainChallengesPage() {
  const quizzes = getQuizzesByCategory('Brain Challenges');
  const groups = getQuizHubGroups('Brain Challenges');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: 'Brain Challenges',
          description:
            'Math puzzle quizzes with 3 levels of 7 questions, including sequences, riddles, Sudoku, and magic squares.',
          pathname: BRAIN_HUB_PATH,
        })}
      />

      <Breadcrumbs
        items={[
          { name: '7 Questions Quizzes', path: QUIZ_HUB_PATH },
          { name: 'Brain Challenges', path: BRAIN_HUB_PATH },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {quizzes.length} quizzes · 3 levels each topic
          </span>
        }
        title="Brain Challenges"
        description="Try number puzzles, riddles, Sudoku-style reasoning, and magic squares. Each quiz has 3 levels of 7 questions and a 30-second timer."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          <QuizHubSections groups={groups} hideCategoryHeading />
          <section>
            <h2 className="font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
              Playable puzzles
            </h2>
            <p className="mt-1 mb-4 text-[15px] text-[#515F57]">
              Math riddles, number puzzles, Sudoku, matchstick puzzles, and logic challenges.
            </p>
            <BrainPuzzleCards />
          </section>
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <QuizHubNav groups={groups} />
        </div>
      </div>
    </div>
  );
}
