import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HungerGamesDistrictQuiz from '@/components/HungerGamesDistrictQuiz';
import JsonLd from '@/components/JsonLd';
import {
  DISTRICT_RESULTS,
  HUNGER_GAMES_DISTRICT_QUIZ_PATH,
} from '@/lib/hunger-games-district-quiz';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'What Hunger Games District Am I? Take the Personality Quiz',
  description:
    'Take the Hunger Games district quiz to discover which Panem district matches your personality, skills, interests, and survival style.',
  pathname: HUNGER_GAMES_DISTRICT_QUIZ_PATH,
  absoluteTitle: true,
});

export default function HungerGamesDistrictQuizPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: 'What Hunger Games District Am I?',
          description:
            'Take the Hunger Games district quiz to discover which Panem district matches your personality, skills, interests, and survival style.',
          pathname: HUNGER_GAMES_DISTRICT_QUIZ_PATH,
        })}
      />

      <Breadcrumbs
        items={[{ name: 'Hunger Games District Quiz', path: HUNGER_GAMES_DISTRICT_QUIZ_PATH }]}
      />

      <header className="mb-6 rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] px-6 py-7 sheet-shadow sm:px-8">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">
          Personality quiz
        </p>
        <h1 className="mt-2 font-editorial text-[32px] sm:text-[44px] font-bold tracking-tight text-[#14201A] leading-tight">
          What Hunger Games District Am I?
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
          Discover which Panem district matches your personality, skills, interests,
          and survival instincts. Answer 12 questions. The result uses how you think
          and what you prefer, not only the work each district is known for.
        </p>
      </header>

      <HungerGamesDistrictQuiz />

      <article className="mt-10 space-y-6">
        <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            How this district quiz works
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Each answer adds weight to the district that best matches that choice.
            The result is the district with the strongest match across all 12
            questions. A forest answer can point toward District 7, a technical
            answer can point toward District 3, and a caretaking answer can point
            toward District 10. The winning district is a personality match for this quiz.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            This is an unofficial fan quiz. It is not affiliated with the Hunger Games
            rights holders, and it does not use official posters, logos, or character art.
          </p>
        </section>

        <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            The 12 district results
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DISTRICT_RESULTS.map((district) => (
              <div
                key={district.id}
                className="rounded-xl border border-[#E4E1D6] bg-white px-4 py-4"
              >
                <p className="font-mono text-[12px] font-bold text-[#176B4D]">
                  District {district.id}
                </p>
                <h3 className="mt-1 font-editorial text-[18px] font-bold text-[#14201A]">
                  {district.industry}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <p className="text-[14px] leading-relaxed text-[#515F57]">
          Looking for timed trivia instead? Play the{' '}
          <Link
            href="/quizzes/hunger-games-quiz-7-questions"
            className="font-semibold text-[#103F2E] hover:underline"
          >
            Hunger Games quiz
          </Link>
          . The city geography game is the separate{' '}
          <Link href="/play/district-quiz" className="font-semibold text-[#103F2E] hover:underline">
            District Quiz
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
