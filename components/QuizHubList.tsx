import Link from 'next/link';
import { Play } from 'lucide-react';
import type { QuizRecord } from '@/lib/quizzes';
import { quizPath } from '@/lib/quizzes';

export default function QuizHubList({ quizzes }: { quizzes: QuizRecord[] }) {
  return (
    <ul className="space-y-4">
      {quizzes.map((quiz) => (
        <li key={quiz.slug}>
          <article className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-5 sheet-shadow sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                  {quiz.kicker} · 3 levels · 7 questions
                </p>
                <h2 className="mt-1 font-editorial text-[24px] font-bold tracking-tight text-[#14201A]">
                  <Link href={quizPath(quiz.slug)} className="hover:text-[#176B4D]">
                    {quiz.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                  {quiz.description}
                </p>
              </div>
              <Link
                href={quizPath(quiz.slug)}
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F4C44E] px-5 text-[14px] font-bold text-[#14201A] hover:bg-[#f7d06b] transition-colors"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Play
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
