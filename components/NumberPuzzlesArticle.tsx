import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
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
    question: 'How do you play a number puzzle here?',
    answer:
      'Choose a puzzle with the numbered buttons, read the prompt, type each missing number in an empty cell, and press Check. Given numbers stay locked in green cells.',
  },
  {
    question: 'What is a magic square here?',
    answer:
      'A 3 by 3 magic square uses each number from 1 to 9 once. Every row, every column, and both main diagonals add to 15.',
  },
  {
    question: 'Why is the magic total 15?',
    answer:
      'The numbers 1 through 9 add to 45. A 3 by 3 square has three rows, so each row must add to 45 divided by 3, which is 15. The same total then has to hold for columns and both diagonals.',
  },
  {
    question: 'Does the center of a 3 by 3 magic square matter?',
    answer:
      'Yes. In the classic square that uses 1 through 9, the center is always 5. The two boards on this page already show that center, so you can use 5 as a fixed anchor.',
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
    question: 'Can I type a number larger than 9?',
    answer:
      'The box accepts up to two digits, because a pyramid brick can be larger than 9. A magic square still uses only 1 through 9, and Check will reject a value that does not belong in that cell.',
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
  {
    question: 'Can I play these puzzles on a phone?',
    answer:
      'Yes. The grids stay centered under the prompt, and the number boxes are large enough to tap. Check, Hint, and Reset sit under the grid.',
  },
  {
    question: 'What should I try after the four grids?',
    answer:
      'Sudoku uses the same habit of filling a forced cell first. Math Riddles, Matchstick Puzzles, and Logic Challenges are linked under this article.',
  },
  {
    question: 'Where does the magic square come from?',
    answer:
      'The 3 by 3 square of 1 through 9 is the Lo Shu, known from ancient China. A legend ties it to Yu the Great and markings on a tortoise shell. Written Chinese references appear by the first century. The pattern later traveled to India, the Islamic world, Europe, and Japan.',
  },
  {
    question: 'Who invented number pyramids?',
    answer:
      'Number pyramids are a school arithmetic form rather than one inventor’s puzzle. Each brick is the sum of the two bricks below it. They are a familiar addition and subtraction exercise in German primary schools, and they also appear in recreational math books.',
  },
  {
    question: 'Which country plays these number puzzles the most?',
    answer:
      'China is the historical home of the Lo Shu magic square, and Japan later studied magic squares closely. Number pyramids are especially well known in German primary classrooms. No current census ranks countries by how many people play these grids today.',
  },
  {
    question: 'Do magic squares and pyramids help brain health?',
    answer:
      'They practice holding a running total, scanning several lines, and checking a placement before moving on. That is useful work for attention and working memory. The benefit is the practice itself, alongside sleep, movement, and ordinary daily care.',
  },
];

const FILL_RULES = [
  ['Two numbers in a magic-square line', 'The third cell on that line', '15 minus the two known numbers leaves one value.'],
  ['A magic-square line with one blank and unused numbers left', 'The blank, after ruling out numbers already used', 'The line total and the no-repeat rule together leave one legal digit.'],
  ['Two lower pyramid bricks', 'The brick sitting on both of them', 'The upper brick is just their sum.'],
  ['An upper brick and one brick below it', 'The missing sibling brick', 'Subtract the known lower brick from the upper brick.'],
  ['A full pyramid base', 'The middle row, then the top', 'Add each neighboring pair. The top brick is the sum of the middle row.'],
];

const RELATED = [
  {
    href: '/play/sudoku',
    title: 'Sudoku',
    text: 'Fill a 9 by 9 grid where each digit appears once in its row, column, and box.',
  },
  {
    href: '/play/math-riddles',
    title: 'Math Riddles',
    text: 'Read a short prompt and type the number or phrase that fits.',
  },
  {
    href: '/play/matchstick-puzzles',
    title: 'Matchstick Puzzles',
    text: 'Move one stick so a drawn equation becomes true.',
  },
  {
    href: '/play/logic-challenges',
    title: 'Logic Challenges',
    text: 'Match people to items using a short list of clues.',
  },
];

export default function NumberPuzzlesArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Two grid families
        </p>
        <h2 className="mt-2 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
          What these number puzzles ask you to do
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          A number puzzle on this page is a partly filled pattern. Some cells are given.
          The empty cells have one number that keeps the pattern true. You are not
          inventing a new pattern. You are recovering the missing pieces of a pattern
          that already exists.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The four boards use two families. Puzzles 1 and 2 are 3 by 3 magic squares.
          Puzzles 3 and 4 are number pyramids. The rules change when you switch
          families, so read the prompt under the puzzle title before you type. A magic
          square cares about lines that total 15. A pyramid cares about each brick
          equaling the two bricks beneath it.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">Grid type A</p>
          <h2 className="mt-2 font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
            Magic square
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Think of eight lines that must all total 15: three rows, three columns, and
            two diagonals. A blank is easy when its line already shows two numbers.
            Every number from 1 to 9 appears once, so a number you place cannot be used
            again anywhere else in the square.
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
          <p className="mt-4 text-[14px] leading-relaxed text-[#324039]">
            Check a few lines on the sample: 2 + 7 + 6 = 15, 2 + 9 + 4 = 15, and
            2 + 5 + 8 = 15. The other rows, columns, and the second diagonal do the
            same. The play boards hide some of these cells. Your job is to put the
            missing numbers back without repeating a digit.
          </p>
        </div>

        <div className="rounded-2xl border border-[#C9A227] bg-[#FCF3D4] p-6 sm:p-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#8A5A12]">Grid type B</p>
          <h2 className="mt-2 font-editorial text-[28px] font-bold tracking-tight text-[#14201A]">
            Number pyramid
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Read the pyramid from the bottom up. Each brick is the sum of the two bricks
            it rests on. The top brick is the sum of the whole base only after the
            middle row is filled. Unlike a magic square, pyramid numbers may repeat, and
            a brick can be larger than 9.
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
          <p className="mt-4 text-[14px] leading-relaxed text-[#324039]">
            The sample is fully shown so the additions are visible. On the play boards
            some bricks are blank. If you know the two lower bricks, add them. If you
            know the upper brick and one lower brick, subtract. Those two moves solve
            every pyramid on this page.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to play Number Puzzles
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The board above holds all four puzzles. The controls are the same for a magic
          square and a pyramid. Only the shape of the grid changes.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Select a puzzle',
              text: 'Buttons 1 and 2 load the magic squares. Buttons 3 and 4 load the pyramids. The title and prompt tell you which rule set is active.',
            },
            {
              title: 'Read the locked cells',
              text: 'Green cells are given numbers. You cannot edit them. White cells with a green border are the blanks you must fill.',
            },
            {
              title: 'Type one blank at a time',
              text: 'Tap a blank and enter a number. The box keeps digits only. Leave a blank empty until you have a reason for that cell.',
            },
            {
              title: 'Press Check',
              text: 'Check looks at the whole grid, including the given cells. A full correct grid is confirmed. One wrong blank keeps the puzzle open.',
            },
            {
              title: 'Use Hint for the first step',
              text: 'Hint names the first useful deduction for the current puzzle. It does not type the remaining blanks for you.',
            },
            {
              title: 'Reset only this puzzle',
              text: 'Reset clears the blanks on the puzzle you are viewing and restores its starting given cells. The other three puzzles stay as you left them for this visit.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-[#E4E1D6] bg-white p-5">
              <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Which blank to fill first
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
          Start with a cell that has only one legal number. Guessing a free-looking
          blank usually creates a conflict later. This table is the scan order for both
          grid families.
        </p>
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
              {FILL_RULES.map((row) => (
                <tr key={row[0]} className="border-b border-[#EAE7DC] last:border-b-0">
                  <td className="py-3 pr-4 align-top">{row[0]}</td>
                  <td className="py-3 pr-4 align-top">{row[1]}</td>
                  <td className="py-3 align-top">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          The four puzzles above hide different cells, so the first safe blank changes
          from grid to grid. Use Hint if no line or brick pair is down to one gap.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Magic square habits
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Eight lines, one total
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              After you place a number, recheck every line that cell belongs to. A
              corner cell sits on a row, a column, and a diagonal. An edge cell sits on
              a row and a column. The center sits on a row, a column, and both
              diagonals.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              No repeated numbers
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A line can total 15 with a repeated number, but that square is not a magic
              square of 1 through 9. Keep a mental list of the numbers already on the
              board. The missing number on a line must also be a number that is still
              unused.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Use the given center
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Both magic squares on this page already show 5 in the center. Any line
              through the center needs two numbers that add to 10, because 5 is already
              in the middle. That pair rule often finishes a diagonal or a middle row.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              Finish the nearly complete line
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              If a row already shows two numbers, the third cell is 15 minus those two.
              Place that number only if it has not been used. Then look for the next
              line that now has two known cells.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Number pyramid habits
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          A pyramid has six bricks: one on top, two in the middle, and three on the
          base. Each upper brick touches exactly two bricks below it. That local rule
          is the whole puzzle. You do not need rows to share one total.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#103F2E] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">Add up</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Both lower bricks known</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              Write their sum in the brick above. Repeat until the top is filled or a
              lower brick is still missing.
            </p>
          </div>
          <div className="rounded-xl bg-[#176B4D] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">Subtract down</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Upper brick and one lower brick known</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              The missing sibling is the upper brick minus the known lower brick. A
              negative result means an earlier brick is wrong.
            </p>
          </div>
          <div className="rounded-xl bg-[#FCF3D4] border border-[#E4D7A4] p-5">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">Check pairs</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Every brick must match its two supports</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              Before Check, read each upper brick and add the two bricks under it. The
              middle base brick is used twice, once for each middle-row brick.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Practice grids that are not on the board
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
          These two examples use the same rules as the play boards, but they are not
          the four puzzles above. Work them on paper if you want a dry run.
        </p>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-[#F6F5F0] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              One magic-square blank
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              The top row shows 2, 7, and one empty cell. The line must total 15, so the
              blank is 15 − 2 − 7 = 6. Confirm that 6 is not already used elsewhere. If
              it is free, that cell is finished. Then look for the next line with two
              known numbers.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-[#F6F5F0] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              One pyramid subtraction
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A middle brick shows 11. The left base brick under it shows 4, and the
              right base brick is blank. The blank is 11 − 4 = 7. Then add any other
              known base pair to fill the rest of the middle row, and add those middle
              bricks to confirm the top.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-[#C9A227] bg-[#FCF3D4] px-6 py-6 sm:px-8">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#14201A]">
          Mistakes that break a grid
        </h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#324039]">
          <li>Using a magic-square number twice because the line still added to 15.</li>
          <li>Forgetting a diagonal. Rows and columns can look finished while a diagonal is wrong.</li>
          <li>Adding a pyramid brick to a brick that is not directly beneath it.</li>
          <li>Treating a pyramid like a magic square and forcing every row to share one total.</li>
          <li>Filling several blanks by guess and then pressing Check, instead of placing the forced cell first.</li>
          <li>Leaving a blank empty and expecting Check to accept a partial grid.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Puzzle history
        </p>
        <h2 className="mt-2 font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Where magic squares and number pyramids come from
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The magic square on this page is the oldest of the two grid families. In
          China the 3 by 3 arrangement of 1 through 9 is called the Lo Shu. Legend says
          Yu the Great saw the pattern on the shell of a tortoise from the Luo River,
          and that every row, column, and diagonal shared one sum. Later Chinese
          writing treats the square as a sign of order. A first-century book, the
          Da Dai Liji, is often cited as an early written record. Yang Hui, in 1275,
          collected larger magic squares as mathematical objects.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The square then traveled. Indian writers used magic squares in practical and
          ritual texts. Islamic mathematicians studied them as a harmonious arrangement
          of numbers and wrote construction rules. European scholars took them up in
          the seventeenth century, and Japanese wasan mathematicians studied them after
          Chinese books reached Japan. Number pyramids are a younger classroom form.
          They stack addition so that each brick equals the two bricks beneath it, and
          they are a standard primary-school exercise in Germany.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How these number puzzles were invented
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The Lo Shu was not published as a modern puzzle with blank cells. It began as
          a complete pattern that people copied, studied, and later hid parts of. Once
          the rule “every line totals 15, and 1 through 9 appear once” was known, a
          teacher could erase a few cells and ask a student to restore them. That is
          the magic-square puzzle on this page: recover the known pattern.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#E6F4EC] border border-[#176B4D] p-5">
            <p className="font-mono text-[12px] font-bold text-[#176B4D]">China</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">A complete Lo Shu</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              The first object was the finished square. Its equal line sums made it
              memorable enough to travel for centuries.
            </p>
          </div>
          <div className="rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] p-5">
            <p className="font-mono text-[12px] font-bold text-[#176B4D]">Later study</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Rules for building squares</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              Mathematicians in the Islamic world, Europe, and Japan treated magic
              squares as constructions, not only as curiosities.
            </p>
          </div>
          <div className="rounded-xl bg-[#FCF3D4] border border-[#E4D7A4] p-5">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">School form</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Pyramids from addition</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              The pyramid was built for arithmetic practice. Hide a brick, and the same
              addition rule becomes a puzzle with one fitting number.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Which country plays these puzzles the most?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            For the magic square, China is the country of origin and the place where
            the Lo Shu became part of culture, from temple plans to later mathematical
            study. Japan is the country with the strongest later school of magic-square
            study in the wasan tradition. Those are historical centers, not a current
            player ranking.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Number pyramids are most clearly documented as a primary-school exercise in
            Germany. No public census counts how many people in each country fill magic
            squares or pyramids today. Both grids are now classroom and puzzle-book
            material in many countries, including as the four boards on this page.
          </p>
        </div>
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            How number puzzles support brain health
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Filling a blank asks you to keep a line total, remember which numbers are
            already used, and check a neighbor cell before you type. A pyramid asks you
            to add or subtract a pair and then recheck the brick above. That is
            practice in working memory and in scanning a small visual field without
            losing the rule.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Research on number puzzles and similar leisure activities links regular
            play with stronger scores on some memory and reasoning tests. The useful
            claim is modest: the grid trains the exact habits it asks for, especially
            checking before guessing. Broader brain health still depends on sleep,
            movement, social contact, and medical care.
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
              The same “fill the forced cell first” habit carries into Sudoku.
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
          Number puzzle questions
        </h2>
        <p className="mt-2 text-[15px] text-[#515F57]">
          Rules for the magic squares, the pyramids, and the board controls.
        </p>
        <div className="mt-5">
          <ExpandableFaqAccordion items={NUMBER_PUZZLES_FAQS} />
        </div>
      </section>
    </article>
  );
}
