import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    title: 'Puzzles',
    links: [
      { label: 'Word Puzzles Hub', href: '/play' },
      { label: '7 Little Words', href: '/play/7-little-words' },
      { label: '5 Little Words', href: '/play/5-little-words' },
      { label: '4 Little Words', href: '/play/4-little-words' },
      { label: 'Mini Crosswords', href: '/play/mini-crosswords' },
      { label: 'Vocabulary Builder', href: '/play/vocabulary-builder' },
      { label: 'Classroom', href: '/play/classroom-word-puzzles' },
      { label: 'District Quiz', href: '/play/district-quiz' },
      { label: 'Hunger Games District Quiz', href: '/hunger-games-district-quiz' },
      { label: 'Math Riddles', href: '/play/math-riddles' },
      { label: 'Number Puzzles', href: '/play/number-puzzles' },
      { label: 'Sudoku', href: '/play/sudoku' },
      { label: 'Matchstick Puzzles', href: '/play/matchstick-puzzles' },
      { label: 'Logic Challenges', href: '/play/logic-challenges' },
      { label: '7 Question Quizzes', href: '/7-questions-quizzes' },
      { label: 'Math Quizzes', href: '/math-quizzes' },
      { label: 'Everyday Math', href: '/everyday-math-quizzes' },
      { label: 'Brain Challenges', href: '/brain-challenges' },
      { label: 'STEM Quizzes', href: '/stem-quizzes' },
      { label: "Today's Answers", href: '/7-little-words-answers-today' },
      { label: 'Bonus Answers', href: '/7-little-words-bonus-answers' },
      { label: 'Previous Answers', href: '/answers' },
    ],
  },
  {
    title: 'Find Answers',
    links: [
      { label: 'Clue Finder', href: '/clue-finder' },
      { label: 'Monkey Wrench', href: '/7-little-words-monkey-wrench-answers' },
      { label: 'Hootle', href: '/7-little-words-hootle-answers' },
      { label: 'Red Herring', href: '/7-little-words-red-herring-answers' },
      {
        label: 'Tiny Little Crosswords',
        href: '/7-little-words-tiny-little-crosswords-answers',
      },
      { label: 'Popular Clues', href: '/#popular-clues' },
      { label: 'Categories', href: '/categories' },
      { label: 'Word Helper', href: '/word-helper' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'How to Play', href: '/blog/how-to-play-7-little-words' },
      { label: 'Solving Tips', href: '/blog/how-to-solve-7-little-words' },
      { label: 'Vocabulary Patterns', href: '/blog/understanding-vocabulary-patterns' },
      { label: 'Classroom Puzzles', href: '/blog/classroom-word-puzzles' },
      { label: 'District Quiz Tips', href: '/blog/how-to-play-district-quiz' },
      { label: 'All Blog Posts', href: '/blog' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Disclaimer', href: '/disclaimer' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#0D3326] text-[#E6F4EC] border-t-4 border-[#F4C44E] mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-editorial text-[22px] font-bold tracking-tight text-white"
            >
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F4C44E] text-[#14201A] font-mono text-[15px] font-bold leading-none"
                aria-hidden="true"
              >
                7
              </span>
              LittleWord
            </Link>
            <p className="mt-3 text-[13px] leading-relaxed text-[#BBD7C8] max-w-[24ch]">
              An independent word-puzzle desk built for curious daily solvers.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-[13px] font-semibold tracking-wide text-[#F4C44E]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D7EAE0]">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[#F4C44E] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#A9C9B8]">
          <p>
            Independent informational resource. 7LittleWord.com is not affiliated with,
            sponsored by, or endorsed by the official publisher of 7 Little Words.
          </p>
          <p className="whitespace-nowrap shrink-0">
            &copy; 2026 7LittleWord.com
          </p>
        </div>
      </div>
    </footer>
  );
}
