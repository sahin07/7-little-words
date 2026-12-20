import Link from 'next/link';
import { Play } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import QuizHubNav from '@/components/QuizHubNav';
import QuizHubSections from '@/components/QuizHubSections';
import {
  BRAIN_HUB_PATH,
  EVERYDAY_MATH_HUB_PATH,
  getAllQuizzes,
  getQuizHubGroups,
  getQuizzesByCategories,
  getQuizzesByCategory,
  MATH_QUIZ_HUB_PATH,
  QUIZ_HUB_PATH,
  STEM_CATEGORIES,
  STEM_HUB_PATH,
} from '@/lib/quizzes';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

function HubLinkCard({
  heading,
  kicker,
  title,
  description,
  href,
}: {
  heading: string;
  kicker: string;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <section className="space-y-3">
      <h2 className="font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
        {heading}
      </h2>
      <article className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-5 sheet-shadow sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
              {kicker}
            </p>
            <h3 className="mt-1 font-editorial text-[24px] font-bold tracking-tight text-[#14201A]">
              <Link href={href} className="hover:text-[#176B4D]">
                {title}
              </Link>
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{description}</p>
          </div>
          <Link
            href={href}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F4C44E] px-5 text-[14px] font-bold text-[#14201A] hover:bg-[#f7d06b] transition-colors"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            Open
          </Link>
        </div>
      </article>
    </section>
  );
}

export const metadata = buildPageMetadata({
  title: '7 Question Quizzes – Math, STEM, Doomsday & More',
  description:
    'Play timed quizzes with 3 levels of 7 questions, including math, everyday math, brain challenges, STEM, Doomsday, and Hunger Games.',
  pathname: QUIZ_HUB_PATH,
  absoluteTitle: true,
});

export default function QuizHubPage() {
  const quizzes = getAllQuizzes();
  const mathCount = getQuizzesByCategory('Math').length;
  const everydayCount = getQuizzesByCategory('Everyday Math').length;
  const brainCount = getQuizzesByCategory('Brain Challenges').length;
  const stemCount = getQuizzesByCategories(STEM_CATEGORIES).length;
  const groups = getQuizHubGroups().filter((group) => group.category === 'Trivia');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Question Quizzes',
          description:
            'A hub of timed quizzes with 3 levels of 7 questions, including trivia, math, everyday math, brain challenges, and STEM.',
          pathname: QUIZ_HUB_PATH,
        })}
      />

      <Breadcrumbs items={[{ name: '7 Questions Quizzes', path: QUIZ_HUB_PATH }]} />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {quizzes.length} quizzes · 3 levels each topic
          </span>
        }
        title="7 Question Quizzes"
        description="Pick a quiz and press Play. Math, everyday math, brain challenges, and STEM topics have their own hub pages. Each quiz has 3 levels of 7 questions and a 30-second timer."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          <HubLinkCard
            heading="Personality quiz"
            kicker="Hunger Games · 12 questions · district result"
            title="What Hunger Games District Am I?"
            description="A personality quiz that matches you with a Panem district from District 1 through District 12."
            href="/hunger-games-district-quiz"
          />

          <QuizHubSections groups={groups.filter((group) => group.category === 'Trivia')} />

          <section className="space-y-3">
            <h2 className="font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
              Math
            </h2>
            <article className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-5 sheet-shadow sm:px-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                    Math · {mathCount} quizzes · 3 levels each topic
                  </p>
                  <h3 className="mt-1 font-editorial text-[24px] font-bold tracking-tight text-[#14201A]">
                    <Link href={MATH_QUIZ_HUB_PATH} className="hover:text-[#176B4D]">
                      Math Quizzes
                    </Link>
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                    Grade-level, high school, precalculus, calculus, and math subject quizzes are listed on the Math Quizzes page.
                  </p>
                </div>
                <Link
                  href={MATH_QUIZ_HUB_PATH}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F4C44E] px-5 text-[14px] font-bold text-[#14201A] hover:bg-[#f7d06b] transition-colors"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  Open
                </Link>
              </div>
            </article>
          </section>

          <HubLinkCard
            heading="Everyday Math"
            kicker={`Everyday Math · ${everydayCount} quizzes · 3 levels each topic`}
            title="Everyday Math Quizzes"
            description="Mental math, shopping, travel, cooking, business, and personal finance quizzes."
            href={EVERYDAY_MATH_HUB_PATH}
          />

          <HubLinkCard
            heading="Brain Challenges"
            kicker={`Brain Challenges · ${brainCount} quizzes · 3 levels each topic`}
            title="Brain Challenges"
            description="Number sequences, math puzzles, riddles, Sudoku-style reasoning, and magic squares."
            href={BRAIN_HUB_PATH}
          />

          <HubLinkCard
            heading="STEM"
            kicker={`STEM · ${stemCount} quizzes · 3 levels each topic`}
            title="STEM Quizzes"
            description="Physics, chemistry, biology, computer science, engineering, and astronomy."
            href={STEM_HUB_PATH}
          />
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <QuizHubNav
            groups={groups}
            extraLinks={[
              { href: MATH_QUIZ_HUB_PATH, label: 'Math Quizzes' },
              { href: EVERYDAY_MATH_HUB_PATH, label: 'Everyday Math' },
              { href: BRAIN_HUB_PATH, label: 'Brain Challenges' },
              { href: STEM_HUB_PATH, label: 'STEM Quizzes' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
