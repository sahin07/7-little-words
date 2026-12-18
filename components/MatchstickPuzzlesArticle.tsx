import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface MatchstickFaqItem {
  question: string;
  answer: string;
}

export const MATCHSTICK_FAQS: MatchstickFaqItem[] = [
  {
    question: 'What is a matchstick puzzle on this page?',
    answer:
      'Each puzzle shows a false equation drawn with matchsticks. You move exactly one stick so every digit is valid and the equation becomes true.',
  },
  {
    question: 'How do you play a matchstick equation here?',
    answer:
      'Choose an equation, tap a lit stick to pick it up, then tap an empty slot where that stick should land. The board checks the equation after the move. Reset restores the starting drawing.',
  },
  {
    question: 'How do I move a stick?',
    answer:
      'Tap a lit stick to pick it up, then tap an empty slot where that stick should land. The status line shows the equation after the move.',
  },
  {
    question: 'Can I move a plus, equals, or times sign?',
    answer:
      'No. The operators stay fixed. Only the sticks that form the digits can move.',
  },
  {
    question: 'When is the puzzle solved?',
    answer:
      'The board checks the equation after a move. If the digits are complete and the math is true, it confirms the solve. There is no separate Check button.',
  },
  {
    question: 'What if a digit shape is incomplete?',
    answer:
      'The status line says Incomplete digits. A move counts only when every digit is a real 0 to 9 shape made from the seven-segment sticks.',
  },
  {
    question: 'How many equations are there?',
    answer:
      'Six equations. Each one needs exactly one stick moved from the starting drawing.',
  },
  {
    question: 'What does Hint tell me?',
    answer:
      'Hint names the part of the equation worth changing, such as a result digit, without drawing the finished move for you.',
  },
  {
    question: 'Does Reset undo a wrong move?',
    answer:
      'Yes. Reset restores the starting equation and clears the move count for the puzzle you are on.',
  },
  {
    question: 'Where do matchstick puzzles come from?',
    answer:
      'Matchstick puzzles appeared in print around 1850, after cheap matches became common household objects. Early puzzles asked people to remove or move sticks in squares. Arithmetic equations drawn with sticks came later, including Roman-numeral sums and, after digital displays, seven-segment digits.',
  },
  {
    question: 'Who invented matchstick puzzles?',
    answer:
      'No single inventor is known. An early geometric puzzle appeared in the English magazine The Family Friend in 1850. A German teacher named Werner collected several puzzles in 1865 and suggested them for home learning. Later books by Sophus Tromholt in 1889 and Professor Hoffmann in 1893 made the pastime widely known.',
  },
  {
    question: 'Which country plays matchstick puzzles the most?',
    answer:
      'No census counts matchstick-puzzle players by country. The early printed trail is strongest in England and Germany, and the puzzles later spread through school books and, more recently, viral online posts. They are now played in many countries.',
  },
  {
    question: 'Do matchstick puzzles help brain health?',
    answer:
      'They practice visual attention, mental arithmetic, and flexible thinking: you have to see a digit as a set of sticks that can change. That is useful practice for looking again before you decide. It supports a healthy thinking habit alongside sleep, movement, and daily care.',
  },
];

const DIGIT_NOTES = [
  { digit: '0', sticks: '6', note: 'No middle bar' },
  { digit: '1', sticks: '2', note: 'Right side only' },
  { digit: '6', sticks: '6', note: 'Top-right stick is off' },
  { digit: '8', sticks: '7', note: 'Every stick is lit' },
  { digit: '9', sticks: '6', note: 'Bottom-left stick is off' },
];

const RELATED = [
  {
    href: '/play/math-riddles',
    title: 'Math Riddles',
    text: 'Read a short prompt and type the answer that fits.',
  },
  {
    href: '/play/number-puzzles',
    title: 'Number Puzzles',
    text: 'Fill magic squares and number pyramids.',
  },
  {
    href: '/play/sudoku',
    title: 'Sudoku',
    text: 'Place each digit once in its row, column, and box.',
  },
  {
    href: '/play/logic-challenges',
    title: 'Logic Challenges',
    text: 'Use clues to match each person with one item.',
  },
];

export default function MatchstickPuzzlesArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] overflow-hidden sheet-shadow">
        <div className="bg-[#1D4E3B] px-6 py-7 sm:px-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#F4C44E]">
            One move only
          </p>
          <h2 className="mt-2 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
            A false equation, drawn in sticks
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#E7F3EC]">
            The starting equation is wrong on purpose. Your job is to lift one lit
            matchstick and place it in an empty slot so the new digits make the equation true.
          </p>
        </div>
        <div className="px-6 py-6 sm:px-8">
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Digits that often change with one stick
          </h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {DIGIT_NOTES.map((item) => (
              <div key={item.digit} className="rounded-xl border border-[#E3DFD3] bg-[#F6F5F0] px-4 py-3">
                <p className="font-editorial text-[28px] font-bold text-[#103F2E]">{item.digit}</p>
                <p className="text-[12px] font-mono text-[#8A5A12]">{item.sticks} sticks</p>
                <p className="mt-1 text-[13px] text-[#515F57]">{item.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
            Moving a stick changes the stick count of two digits: one loses a stick and
            another gains it. That is why 6 and 9, or 0 and 8, show up often in this kind
            of puzzle. The six equations above each have their own starting drawing.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          What a matchstick equation is
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Each digit is drawn the way a digital clock draws it: up to seven short
          sticks. A lit stick is part of the number. A pale slot is a place a stick
          could sit. The plus, minus, times, and equals signs are fixed. The equation
          on the board is false when you first see it. One legal move has to make two
          things true at once: every digit must still be a real digit, and the
          arithmetic must hold.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Because the stick count never changes, the puzzle is a closed search. You
          are not adding a new match from the box. You are relocating one match that
          is already on the board. If a move leaves a shape that is not 0 through 9,
          the status line says the digits are incomplete, and the move does not count
          as a solve.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">Read the false sum</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Work out what the left side actually equals. Then look at the result
              digit and see how far it is from the true value.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">Count the sticks</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A 1 uses two sticks. An 8 uses seven. A one-stick move can turn some
              digits into neighbors and cannot turn others.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">Keep both digits legal</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              The stick you lift must leave a real digit behind, and the slot you fill
              must complete a real digit. A true sum with a broken shape is not a solve.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to play Matchstick Puzzles
        </h2>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              n: '1',
              title: 'Select an equation',
              text: 'The numbered buttons load one of the six starting drawings. Switching equations restores that puzzle and clears its move count.',
            },
            {
              n: '2',
              title: 'Pick up a lit stick',
              text: 'Tap a gold stick on a digit. It turns darker to show it is selected. A pale empty slot cannot be picked up.',
            },
            {
              n: '3',
              title: 'Place it in an empty slot',
              text: 'Tap a pale slot on any digit. The stick leaves the first digit and joins the second. Tapping the selected stick again puts it back down.',
            },
            {
              n: '4',
              title: 'Read the status line',
              text: 'The line shows the new equation, or “Incomplete digits” if a shape is not a number. A true one-move equation is marked solved.',
            },
            {
              n: '5',
              title: 'Use Hint if the scan stalls',
              text: 'Hint points at the part of the equation worth changing. It does not move the stick for you.',
            },
            {
              n: '6',
              title: 'Reset after a second move',
              text: 'This page allows one move. If the status says the puzzle uses one move, press Reset and try a different stick.',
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

      <section className="rounded-2xl border border-dashed border-[#C9A227] bg-[#FCF3D4] px-6 py-6 sm:px-8">
        <h2 className="font-editorial text-[24px] font-bold text-[#14201A]">Move checklist</h2>
        <ul className="mt-4 space-y-2 text-[15px] text-[#324039]">
          <li>Pick a lit stick. An empty slot cannot be the source.</li>
          <li>Place it in a slot that is currently empty.</li>
          <li>Confirm both digits still look like numbers.</li>
          <li>Read the equation left to right and see whether the math holds.</li>
        </ul>
        <p className="mt-4 text-[14px] leading-relaxed text-[#515F57]">
          If the status still shows the old false equation, the move did not create a
          true statement. Reset and try a different stick rather than stacking a second move.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to scan a false equation
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Start with the result</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Compute the left side. If the result digit is the only wrong part, look
              for a one-stick change that turns that digit into the true value. If no
              such change exists, the fix has to come from one of the input digits.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Look for neighbor digits</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Some pairs differ by one stick. A 6 can become a 5, and a 9 can become an
              8, if the moved stick lands in a legal slot. List the digits that a
              one-stick change can reach before you try random lifts.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Watch the operators</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              On this board the plus, times, and equals signs cannot move. A solution
              that depends on turning plus into minus is outside the rules here. Change
              a digit instead.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Test the arithmetic last</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A move that creates two legal digits can still be false. After the shapes
              look right, read the equation as ordinary math. Only a true statement
              solves the puzzle.
            </p>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] p-5">
          <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
            A practice equation that is not on the board
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
            The drawing 1 + 1 = 3 is false, because 1 + 1 is 2. The digit 3 uses the
            top, both right-hand sticks, the bottom, and the middle. The digit 2 uses
            the top, the upper right, the middle, the lower left, and the bottom. Move
            the lower-right stick of the 3 into the lower-left slot. The result becomes
            2, and 1 + 1 = 2 is true. The six equations above use the same one-stick
            rule with different starting drawings.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Puzzle history
        </p>
        <h2 className="mt-2 font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Where matchstick puzzles come from
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Matchstick puzzles needed a cheap, familiar object. Friction matches reached
          everyday use in the nineteenth century. By 1850, the English family magazine
          The Family Friend printed a puzzle that asked readers to lay out equal
          sticks as squares and remove some sticks so fewer squares remained. That
          geometric form is the ancestor of today’s stick puzzles.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Equation puzzles came in more than one wave. Early arithmetic versions often
          used Roman numerals built from matches. Sums drawn like a digital clock, with
          seven-segment digits, belong to a later period, after those displays became
          common. The board on this page uses that digital form: three digits, fixed
          operators, and one stick to move. Online posts later carried the same kind
          of puzzle to a very wide audience.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How matchstick puzzles were invented
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          There is no single inventor. The pastime grew as printers, teachers, and
          puzzle authors reused a household object. The important steps are the first
          printed geometric puzzles, the first collected school use, and the books that
          made matchstick problems a recognized genre.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#1D4E3B] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">1850</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">A magazine square puzzle</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              The Family Friend asked readers to remove sticks from a figure of
              squares. The puzzle was reprinted for decades.
            </p>
          </div>
          <div className="rounded-xl bg-[#176B4D] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">1865</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">A teacher collects them</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              A German schoolteacher named Werner published several matchstick puzzles
              and proposed them as home-learning activities.
            </p>
          </div>
          <div className="rounded-xl bg-[#FCF3D4] border border-[#E4D7A4] p-5">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">1889 and 1893</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Books make the genre</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              Sophus Tromholt published a book devoted to matchstick games. Professor
              Hoffmann gave match puzzles a chapter in Puzzles Old and New.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          Later recreational writers, including Henry Ernest Dudeney and Martin
          Gardner, kept matchstick problems in circulation. Gardner’s magazine columns
          helped turn a Victorian pastime into a puzzle many households recognized.
          The seven-segment equation is the modern classroom and internet form of that
          older stick puzzle.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Which country plays matchstick puzzles the most?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            No public census ranks countries by matchstick-puzzle players. The early
            printed history is strongest in two places. England supplied the 1850
            magazine puzzle and Hoffmann’s 1893 chapter. Germany supplied Werner’s
            1865 collection and several of the first books, including the path that
            led to Tromholt’s 1889 volume. Those countries are the historical centers
            of the printed puzzle.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Today the puzzles travel through school worksheets, puzzle books, and
            social posts in many languages. A viral equation can be shared far beyond
            the country where it was first drawn. The fair statement is that
            matchstick puzzles are widely played, with England and Germany as the
            best-documented early homes, and with no reliable “most players” ranking
            for the present day.
          </p>
        </div>
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            How matchstick puzzles support brain health
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            A stick equation asks you to look at a number as a drawing, not only as a
            value. You count segments, imagine a digit without one stick, and then
            check the arithmetic. That mix of visual search and calculation is practice
            in attention and in flexible thinking. The one-move limit also trains you
            to stop and reset instead of stacking guesses.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Teachers have used matchstick puzzles as thinking exercises since the
            nineteenth century because they reward a second look. Regular puzzle play
            in general is linked with stronger performance on some reasoning tasks.
            The direct benefit here is the practice itself: seeing more than one
            possible digit, then testing it. Broader brain health still depends on
            sleep, movement, social contact, and medical care.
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
              After the six equations, try a riddle, a grid, or a clue sheet.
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
          Matchstick questions
        </h2>
        <p className="mt-2 text-[15px] text-[#515F57]">
          Board rules, the history of stick puzzles, and what this kind of practice asks of you.
        </p>
        <div className="mt-5">
          <ExpandableFaqAccordion items={MATCHSTICK_FAQS} />
        </div>
      </section>
    </article>
  );
}
