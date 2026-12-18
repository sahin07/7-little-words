import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface NumberPuzzlesFaqItem {
  question: string;
  answer: string;
}

export const NUMBER_PUZZLES_FAQS: NumberPuzzlesFaqItem[] = [
  {
    question: 'What number puzzles are on this page?',
    answer:
      'The board has four grids: two magic squares and two number pyramids. Magic squares use a 3 by 3 grid. Pyramids stack three rows of bricks.',
  },
  {
    question: 'What is a magic square here?',
    answer:
      'A 3 by 3 magic square uses each number from 1 to 9 once. Every row, every column, and both main diagonals add to 15.',
  },
  {
    question: 'How does a number pyramid work?',
    answer:
      'Each brick equals the sum of the two bricks directly below it. You can add upward when the lower bricks are known, or subtract when the upper brick and one lower brick are known.',
  },
  {
    question: 'How do I enter a missing number?',
    answer:
      'Given numbers are locked in green cells. Empty cells are input boxes. Type the missing number, then press Check.',
  },
  {
    question: 'What does Check look at?',
    answer:
      'Check compares every cell with the finished grid. If one blank is wrong, the board says some blanks are still wrong and you can edit them.',
  },
  {
    question: 'Can I reset one puzzle?',
    answer:
      'Yes. Reset restores the starting blanks for the puzzle you are on. The other puzzles are unchanged.',
  },
  {
    question: 'Does Hint give the full grid?',
    answer:
      'No. Hint points at the first useful deduction, such as a row that is missing only one number.',
  },
  {
    question: 'Why start with a nearly full row?',
    answer:
      'A row, column, or pair of bricks with one gap has only one legal number. Filling those gaps first shrinks the rest of the grid.',
  },
];

export default function NumberPuzzlesArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">Grid type A</p>
          <h2 className="mt-2 font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
            Magic square
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Think of eight lines that must all total 15: three rows, three columns, and
            two diagonals. A blank is easy when its line already shows two numbers.
          </p>
          <div className="mt-5 mx-auto grid w-[168px] grid-cols-3 gap-1.5" aria-hidden="true">
            {['2', '7', '6', '9', '5', '1', '4', '3', '8'].map((n) => (
              <span
                key={n}
                className="aspect-square rounded-lg bg-[#FFFDF7] border border-[#176B4D] flex items-center justify-center font-mono text-[18px] font-bold text-[#103F2E]"
              >
                {n}
              </span>
            ))}
          </div>
          <p className="mt-3 text-center text-[12px] text-[#515F57]">A finished square. Every line is 15.</p>
        </div>

        <div className="rounded-2xl border border-[#C9A227] bg-[#FCF3D4] p-6 sm:p-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#8A5A12]">Grid type B</p>
          <h2 className="mt-2 font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
            Number pyramid
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Read the pyramid from the bottom up. The top brick is the sum of the whole
            base only after the middle row is filled.
          </p>
          <div className="mt-5 flex flex-col items-center gap-1.5" aria-hidden="true">
            <span className="w-14 h-14 rounded-lg bg-[#FFFDF7] border border-[#C9A227] flex items-center justify-center font-mono text-[18px] font-bold">12</span>
            <div className="flex gap-1.5">
              <span className="w-14 h-14 rounded-lg bg-[#FFFDF7] border border-[#C9A227] flex items-center justify-center font-mono text-[18px] font-bold">5</span>
              <span className="w-14 h-14 rounded-lg bg-[#FFFDF7] border border-[#C9A227] flex items-center justify-center font-mono text-[18px] font-bold">7</span>
            </div>
            <div className="flex gap-1.5">
              {['2', '3', '4'].map((n) => (
                <span
                  key={n}
                  className="w-14 h-14 rounded-lg bg-[#FFFDF7] border border-[#C9A227] flex items-center justify-center font-mono text-[18px] font-bold"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] text-[#515F57]">2 + 3 = 5, 3 + 4 = 7, and 5 + 7 = 12.</p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Which blank to fill first
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#D4D1C4] text-[12px] uppercase tracking-[0.08em] text-[#176B4D]">
                <th className="py-2 pr-4 font-bold">You can see</th>
                <th className="py-2 pr-4 font-bold">Fill this next</th>
                <th className="py-2 font-bold">Why</th>
              </tr>
            </thead>
            <tbody className="text-[#324039]">
              <tr className="border-b border-[#EAE7DC]">
                <td className="py-3 pr-4">Two numbers in a magic-square line</td>
                <td className="py-3 pr-4">The third cell on that line</td>
                <td className="py-3">15 minus the two known numbers leaves one value.</td>
              </tr>
              <tr className="border-b border-[#EAE7DC]">
                <td className="py-3 pr-4">Two lower pyramid bricks</td>
                <td className="py-3 pr-4">The brick sitting on both of them</td>
                <td className="py-3">The upper brick is just their sum.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4">An upper brick and one brick below it</td>
                <td className="py-3 pr-4">The missing sibling brick</td>
                <td className="py-3">Subtract the known lower brick from the upper brick.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          The four puzzles above hide different cells, so the first safe blank changes
          from grid to grid. Use Hint if no line or brick pair is down to one gap.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Number puzzle questions
        </h2>
        <div className="mt-5">
          <ExpandableFaqAccordion items={NUMBER_PUZZLES_FAQS} />
        </div>
      </section>
    </article>
  );
}
