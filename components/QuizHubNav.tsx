import Link from 'next/link';
import type { QuizHubGroup } from '@/lib/quizzes';
import { quizGroupId } from '@/lib/quizzes';

export default function QuizHubNav({
  groups,
  extraLinks = [],
}: {
  groups: QuizHubGroup[];
  extraLinks?: Array<{ href: string; label: string }>;
}) {
  const categories = [...new Set(groups.map((group) => group.category))];

  return (
    <aside className="space-y-4" aria-label="Quiz categories">
      <section className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden">
        <div className="px-5 py-3.5 bg-[#103F2E] text-white border-b-2 border-[#F4C44E]">
          <h2 className="font-editorial text-[18px] font-bold tracking-tight">
            Categories
          </h2>
        </div>
        <div className="px-5 py-4 space-y-4">
          {extraLinks.length > 0 && (
            <ul className="space-y-1.5">
              {extraLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-semibold text-[#14201A] hover:text-[#176B4D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {categories.map((category) => (
            <div key={category}>
              <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-[#176B4D]">
                {category}
              </p>
              <ul className="mt-2 space-y-1.5">
                {groups
                  .filter((group) => group.category === category)
                  .map((group) => (
                    <li key={`${group.category}-${group.group}`}>
                      <Link
                        href={`#${quizGroupId(group.group)}`}
                        className="text-[14px] font-semibold text-[#14201A] hover:text-[#176B4D]"
                      >
                        {group.group}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
