import Link from 'next/link';
import { Play } from 'lucide-react';
import type { QuizHubGroup } from '@/lib/quizzes';
import { quizGroupId, quizPath } from '@/lib/quizzes';

export default function QuizHubSections({
  groups,
  hideCategoryHeading = false,
}: {
  groups: QuizHubGroup[];
  hideCategoryHeading?: boolean;
}) {
  const categories = [...new Set(groups.map((group) => group.category))];

  return (
    <div className="space-y-10">
      {categories.map((category) => {
        const categoryGroups = groups.filter((group) => group.category === category);
        return (
          <section key={category} className="space-y-6">
            {!hideCategoryHeading && (
              <h2 className="font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
                {category}
              </h2>
            )}
            {categoryGroups.map((group) => (
              <section
                key={`${group.category}-${group.group}`}
                id={quizGroupId(group.group)}
                className="scroll-mt-24 space-y-3"
              >
                {group.group !== category && (
                  <h3 className="font-editorial text-[22px] font-bold tracking-tight text-[#103F2E]">
                    {group.group}
                  </h3>
                )}
                <ul className="space-y-3">
                  {group.quizzes.map((quiz) => (
                    <li key={quiz.slug}>
                      <article className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-4 sheet-shadow sm:px-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                              {quiz.kicker} · 3 levels · 7 questions
                            </p>
                            <h4 className="mt-1 font-editorial text-[22px] font-bold tracking-tight text-[#14201A]">
                              <Link href={quizPath(quiz.slug)} className="hover:text-[#176B4D]">
                                {quiz.title}
                              </Link>
                            </h4>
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
              </section>
            ))}
          </section>
        );
      })}
    </div>
  );
}
