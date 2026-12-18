import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface SudokuFaqItem {
  question: string;
  answer: string;
}

export const SUDOKU_FAQS: SudokuFaqItem[] = [
  {
    question: 'What is the goal of Sudoku?',
    answer:
      'Fill the 9 by 9 grid so every row, every column, and every 3 by 3 box contains the digits 1 through 9 once. Given digits stay locked.',
  },
  {
    question: 'How many Sudoku grids are on this page?',
    answer:
      'There are four grids, from a warm-up with more givens to an open grid with fewer givens. Use the numbered buttons to switch.',
  },
  {
    question: 'How do I place a digit?',
    answer:
      'Tap an empty cell so it highlights, then tap a digit from 1 to 9 under the grid. Clear cell empties the selected cell if it is not a given.',
  },
  {
    question: 'Can I change a given digit?',
    answer:
      'No. Given digits use a green cell and stay fixed. Only the blank cells accept a new digit.',
  },
  {
    question: 'What does Check do?',
    answer:
      'Check looks at the whole grid. Wrong digits are marked, and a finished correct grid is confirmed. You can keep editing after a check.',
  },
  {
    question: 'What does Hint place?',
    answer:
      'Hint fills one correct digit in a cell that is still empty or wrong. It does not solve the rest of the grid.',
  },
  {
    question: 'Does Reset clear only my entries?',
    answer:
      'Yes. Reset restores the starting givens for the current grid and clears the digits you placed.',
  },
  {
    question: 'Where should a beginner start?',
    answer:
      'Scan for a row, column, or box that is missing only one digit. Then look for a cell that can accept only one digit because the others already appear in its row, column, or box.',
  },
];

const RULES = [
  {
    label: 'Row',
    text: 'A row is one horizontal line of nine cells. No digit repeats in that line.',
  },
  {
    label: 'Column',
    text: 'A column is one vertical line of nine cells. The same digit cannot appear twice there.',
  },
  {
    label: 'Box',
    text: 'A box is one of the nine 3 by 3 blocks. Thick lines on the board mark those blocks.',
  },
];

export default function SudokuArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">Grid rules</p>
        <h2 className="mt-2 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
          Three places a digit must stay unique
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Sudoku is a placement puzzle. A digit is legal only when it is missing from
          its row, its column, and its box at the same time.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          {RULES.map((rule) => (
            <div key={rule.label} className="rounded-2xl bg-[#103F2E] text-white px-5 py-5">
              <p className="font-mono text-[13px] font-bold text-[#F4C44E]">{rule.label}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">{rule.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-[#DFDDD2] bg-[#F6F5F0] p-6">
          <h2 className="font-editorial text-[24px] font-bold text-[#14201A]">Scan order</h2>
          <ol className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#324039]">
            <li><span className="font-bold text-[#103F2E]">1.</span> Find a unit with one empty cell.</li>
            <li><span className="font-bold text-[#103F2E]">2.</span> Find a cell with one remaining candidate.</li>
            <li><span className="font-bold text-[#103F2E]">3.</span> Recheck the row, column, and box you just changed.</li>
            <li><span className="font-bold text-[#103F2E]">4.</span> Use Hint only when no single candidate is obvious.</li>
          </ol>
        </div>
        <div className="lg:col-span-7 rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sheet-shadow">
          <h2 className="font-editorial text-[24px] font-bold text-[#14201A]">
            Board controls on this page
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Select a cell before you choose a digit. The selected cell turns gold. Given
            cells stay green and ignore the digit pad. After a Check, a wrong entry turns
            pale red so you can clear that cell and try another digit.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            The four grids get harder by removing givens, not by changing the rules. Grid
            1 is the place to practice the scan order. Grid 4 leaves more cells open, so
            a single missing digit is less common and candidate counting matters more.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Sudoku questions
        </h2>
        <div className="mt-5">
          <ExpandableFaqAccordion items={SUDOKU_FAQS} />
        </div>
      </section>
    </article>
  );
}
