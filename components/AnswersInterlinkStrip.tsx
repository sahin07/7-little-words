import Link from 'next/link';

const LINKS = [
  { href: '/7-little-words-answers-today', label: 'Answers today' },
  { href: '/7-little-words-bonus-answers', label: 'Bonus answers' },
  { href: '/answers', label: 'Archive' },
  { href: '/clue-finder', label: 'Clue Finder' },
  { href: '/categories', label: 'Categories' },
  { href: '/word-helper', label: 'Word Helper' },
  { href: '/blog', label: 'Blog' },
  { href: '/blog/how-to-play-7-little-words', label: 'How to play' },
  { href: '/play/7-little-words', label: 'Play' },
  { href: '/7-questions-quizzes', label: 'Quizzes' },
] as const;

/** Compact deep-link strip so every answers surface routes back into the graph. */
export default function AnswersInterlinkStrip({
  currentPath,
}: {
  currentPath?: string;
}) {
  return (
    <nav
      aria-label="Answers hub links"
      className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-4 py-3.5 sm:px-5"
    >
      <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#176B4D] mb-2">
        Explore answers
      </p>
      <ul className="flex flex-wrap gap-2">
        {LINKS.map((link) => {
          const active =
            currentPath === link.href ||
            Boolean(currentPath?.startsWith(`${link.href}/`));
          return (
            <li key={link.href}>
              {active ? (
                <span className="inline-flex h-8 items-center px-3 rounded-full bg-[#176B4D] text-white text-[12px] font-semibold">
                  {link.label}
                </span>
              ) : (
                <Link
                  href={link.href}
                  className="inline-flex h-8 items-center px-3 rounded-full bg-white border border-[#D4D1C4] text-[12px] font-semibold text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors"
                >
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
