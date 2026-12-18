import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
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
    question: 'How do you play Sudoku on this page?',
    answer:
      'Choose a grid, tap an empty cell so it turns gold, then tap a digit from 1 to 9. Check looks at the whole grid. Clear cell empties the selected cell. Hint fills one correct digit.',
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
    question: 'Does this board keep pencil marks?',
    answer:
      'No. The board stores one digit per cell. If you are unsure, leave the cell empty and scan the row, column, and box again before you place a digit.',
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
  {
    question: 'Who invented Sudoku?',
    answer:
      'The modern 9 by 9 puzzle was published in 1979 by Dell Magazines as Number Place. Puzzle historians credit Howard Garns, a retired architect from Indiana. Similar number grids had appeared in French newspapers in the nineteenth century, and the idea is related to Latin squares studied by Leonhard Euler.',
  },
  {
    question: 'Why is it called Sudoku?',
    answer:
      'The Japanese puzzle company Nikoli introduced the puzzle in 1984 and later shortened its Japanese title to Sudoku. Su means number, and doku means single. The name means the digits must stay single, or appear once.',
  },
  {
    question: 'Which country plays Sudoku the most?',
    answer:
      'Japan is the country most closely tied to large-scale regular play. Nikoli built a lasting magazine audience there, and a 2006 report cited an industry estimate of about 8 million regular Japanese players. The United Kingdom is where newspaper Sudoku spread fastest after 2004. No current worldwide census ranks every country.',
  },
  {
    question: 'Does Sudoku help brain health?',
    answer:
      'Sudoku asks for sustained attention, working memory, and rule checking. Imaging studies show that solving it recruits brain networks used for those skills. Regular play is linked with better scores on some memory and reasoning tests. It is useful practice, and it works best alongside sleep, movement, and ordinary care.',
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

const RELATED = [
  {
    href: '/play/number-puzzles',
    title: 'Number Puzzles',
    text: 'Fill magic squares and pyramids with the same forced-cell habit.',
  },
  {
    href: '/play/logic-challenges',
    title: 'Logic Challenges',
    text: 'Match people to items by crossing out what the clues rule out.',
  },
  {
    href: '/play/math-riddles',
    title: 'Math Riddles',
    text: 'Read a short prompt and type the number that fits every condition.',
  },
  {
    href: '/play/matchstick-puzzles',
    title: 'Matchstick Puzzles',
    text: 'Move one stick and make a false equation true.',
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
          its row, its column, and its box at the same time. The four grids on this
          page use that one rule. They differ in how many digits are already given.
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

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          What Sudoku asks you to do
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          A Sudoku grid is a 9 by 9 square divided into nine boxes. Some cells already
          hold a digit. Those are the givens. Your job is to fill every empty cell so
          the finished grid obeys the row, column, and box rules at once. A proper
          puzzle has one solution. Guessing can fill the grid and still break a line
          you have not checked yet.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          You do not need advanced arithmetic. Each cell holds a digit from 1 to 9,
          and the work is elimination. If eight digits already appear in a unit, the
          missing digit is forced. If a cell’s row, column, and box together rule out
          eight digits, the remaining digit is forced. Harder grids simply offer fewer
          of those obvious cells at the start.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">One digit per cell</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              This board stores a single digit. Place a number only when the three
              units around that cell leave one legal choice.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">Givens stay locked</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Green cells are part of the printed puzzle. They are the anchors for
              every later deduction.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">The grid must agree everywhere</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A digit that fits its row can still break its column or its box. Check
              all three before you move on.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to play Sudoku on this page
        </h2>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              n: '1',
              title: 'Select a grid',
              text: 'Buttons 1 to 4 load the four puzzles. The label beside them names the grid, from Warm-up grid to Open grid. Switching grids restores that puzzle’s starting givens.',
            },
            {
              n: '2',
              title: 'Select a cell',
              text: 'Tap an empty cell. It turns gold. A given cell can be selected, but the digit pad will not change it.',
            },
            {
              n: '3',
              title: 'Tap a digit',
              text: 'Use the 1 to 9 pad under the grid. The digit lands in the selected cell. You can replace it by selecting the cell and tapping another digit.',
            },
            {
              n: '4',
              title: 'Clear a cell',
              text: 'Clear cell empties the selected cell if it is not a given. Use it when a later scan shows the digit cannot stay.',
            },
            {
              n: '5',
              title: 'Press Check',
              text: 'Check compares filled cells with the solution. A wrong entry turns pale red. A complete correct grid is confirmed. Empty cells are allowed while you are still solving.',
            },
            {
              n: '6',
              title: 'Use Hint or Reset',
              text: 'Hint writes one correct digit into a cell that is empty or wrong, and names that row and column. Reset returns the current grid to its starting givens.',
            },
          ].map((step) => (
            <li key={step.n} className="rounded-xl border border-[#E4E1D6] bg-white p-5 flex gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[13px] font-bold shrink-0">
                {step.n}
              </span>
              <div>
                <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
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
          <p className="mt-4 text-[14px] leading-relaxed text-[#515F57]">
            Repeat the scan after every placement. One new digit often opens a cell
            that looked crowded a moment earlier.
          </p>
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

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Two beginner techniques
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Last free cell in a unit</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Count the empty cells in a row, a column, or a box. If only one cell is
              empty, list the digits already present. The missing digit from 1 to 9
              belongs in that cell. Place it, then scan the units that cell touches.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Last candidate in a cell</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Pick an empty cell and cross off every digit already in its row, its
              column, and its box. If one digit remains, that cell is solved even when
              the rest of the unit is still open. This is the usual next step after the
              easy last-cell fills are gone.
            </p>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] p-5">
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            A small practice, not one of the four grids
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
            Suppose a row already shows 1, 2, 3, 4, 5, 6, 7, and 8, with one empty
            cell. The empty cell must be 9, because 9 is the only digit missing from
            that row. Before you place it, glance at the column and the box. If 9 is
            already there, the grid has a conflict and an earlier digit needs to be
            cleared. If 9 is free in all three units, the cell is finished.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-[#C9A227] bg-[#FCF3D4] px-6 py-6 sm:px-8">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#14201A]">
          Mistakes that stall a grid
        </h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#324039]">
          <li>Placing a digit because it fits the row, without checking the column and the box.</li>
          <li>Filling several cells by guess and hoping Check will sort them out later.</li>
          <li>Skipping a rescan after a placement. The new digit changes three units.</li>
          <li>Changing a given cell in your notes. On this board those cells stay fixed for a reason.</li>
          <li>Using Hint as the first move. Try the scan order once, then ask for one digit.</li>
          <li>Leaving a wrong red cell in place and building new deductions on top of it.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Puzzle history
        </p>
        <h2 className="mt-2 font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Where Sudoku comes from
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The modern Sudoku grid is recent, but the idea behind it is older. In the
          eighteenth century Leonhard Euler studied Latin squares: grids in which each
          symbol appears once in every row and every column. Nineteenth-century French
          newspapers printed number puzzles that asked readers to complete a square
          under similar constraints. Those papers did not yet use the nine boxes that
          define today’s puzzle.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The familiar 9 by 9 form, with rows, columns, and 3 by 3 boxes, appeared in
          1979 in Dell puzzle magazines in the United States under the name Number
          Place. For several years it stayed a quiet magazine puzzle. It became a
          worldwide habit only after later publishers in Japan and then in British
          newspapers put a grid in front of daily readers.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How Sudoku was invented
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Dell’s archives show Number Place from 1979. In 2005, New York Times puzzle
          editor Will Shortz matched the puzzle to Howard Garns, a retired architect
          from Connersville, Indiana. Garns’s name appeared on contributor lists in
          the issues that carried Number Place. He died in 1989, before the puzzle
          became famous. Whether he knew the older French grids is not settled.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#103F2E] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">1979</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Number Place</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              Dell Magazines published the modern grid. Garns is the constructor
              historians now credit.
            </p>
          </div>
          <div className="rounded-xl bg-[#176B4D] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">1984</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Nikoli names it</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              Maki Kaji brought the puzzle to Japan. The long title was later shortened
              to Sudoku, and symmetrical givens became a Nikoli style.
            </p>
          </div>
          <div className="rounded-xl bg-[#FCF3D4] border border-[#E4D7A4] p-5">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">2004</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Newspapers take it up</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              Wayne Gould, after finding a puzzle book in Tokyo, supplied grids to
              newspapers. The Times in London began running them in November 2004.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          Nikoli’s own history page says the puzzle was not their original invention.
          They found Number Place in an American magazine, introduced it to Japanese
          readers in 1984, and gave it the short name that the rest of the world now
          uses. The four grids on this page follow that modern rule set.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Which country plays Sudoku the most?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Japan is the country most closely tied to regular Sudoku play. Nikoli
            reports that several publishers issue monthly Sudoku magazines, with a
            combined circulation of about 660,000. A 2006 report in The Times cited an
            industry estimate of about 8 million regular players in Japan, including
            about a million people who treated the puzzle as a serious hobby. Japanese
            newspapers and commuter devices kept the grid in daily view.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            The United Kingdom is the country where newspaper Sudoku spread fastest
            after late 2004. Within months, major papers carried a daily grid, and the
            puzzle became a lunch-break habit. The United States printed the original
            Number Place, and India, China, and much of Europe later built large
            audiences. No current census ranks every country by player count. Japan
            remains the clearest answer for sustained, large-scale play.
          </p>
        </div>
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            How Sudoku supports brain health
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Solving a grid asks you to hold several candidate digits in mind, scan a
            row and a box, and notice when a placement breaks a rule. Brain-imaging
            studies of Sudoku find activity in networks used for attention, working
            memory, and performance monitoring, including prefrontal and parietal
            regions. That shows the puzzle recruits those systems while you play.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            A large study of more than 65,000 adults found that people who often did
            Sudoku or similar puzzles scored better on grammatical reasoning, spatial
            working memory, and episodic memory. A smaller four-month study also
            reported working-memory gains after regular play. Those findings support
            Sudoku as mental practice. They do not make the puzzle a medical
            treatment. Sleep, movement, social contact, and care from a clinician
            still carry more weight for overall brain health.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              More brain puzzles
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              After a grid, try a shorter number pattern or a clue sheet.
            </p>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            All puzzles
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {RELATED.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-[#E4E1D6] bg-white p-5 hover:border-[#176B4D] transition-colors"
            >
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">{item.title}</h3>
              <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">{item.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] group-hover:underline">
                Play {item.title}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Sudoku questions
        </h2>
        <p className="mt-2 text-[15px] text-[#515F57]">
          Rules, board controls, the history of the puzzle, and what regular play can practice.
        </p>
        <div className="mt-5">
          <ExpandableFaqAccordion items={SUDOKU_FAQS} />
        </div>
      </section>
    </article>
  );
}
