import Link from 'next/link';
import { Play } from 'lucide-react';
import type { QuizRecord } from '@/lib/quizzes';
import { QUIZ_HUB_PATH, quizPath } from '@/lib/quizzes';

export default function RelatedQuizRail({
  quizzes,
  currentSlug,
  hubHref = QUIZ_HUB_PATH,
  hubLabel = 'All quizzes',
}: {
  quizzes: QuizRecord[];
  currentSlug?: string;
  hubHref?: string;
  hubLabel?: string;
}) {
  return (
    <aside className="space-y-4" aria-label="Related quizzes">
      <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
        <div className="px-5 py-3.5 bg-[#103F2E] text-white border-b-2 border-[#F4C44E]">
          <h2 className="font-editorial text-[18px] font-bold tracking-tight">
            Related quizzes
          </h2>
        </div>
        <ul className="max-h-[70vh] divide-y divide-[#EAE7DC] overflow-y-auto">
          {quizzes.map((quiz) => {
            const active = quiz.slug === currentSlug;
            return (
              <li key={quiz.slug}>
                <Link
                  href={quizPath(quiz.slug)}
                  className={`flex items-start justify-between gap-3 px-5 py-3.5 hover:bg-[#F6F5F0] transition-colors ${
                    active ? 'bg-[#F6F5F0]' : ''
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span>
                    <span className="block text-[14px] font-semibold text-[#14201A]">
                      {quiz.shortTitle}
                    </span>
                    <span className="mt-0.5 block text-[12px] text-[#515F57]">
                      3 levels · 7 questions
                    </span>
                  </span>
                  <Play
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-current text-[#176B4D]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-[#EAE7DC] px-5 py-3">
          <Link
            href={hubHref}
            className="text-[13px] font-semibold text-[#176B4D] hover:underline"
          >
            {hubLabel}
          </Link>
        </div>
      </section>
    </aside>
  );
}
