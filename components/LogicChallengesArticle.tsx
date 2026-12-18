import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface LogicChallengesFaqItem {
  question: string;
  answer: string;
}

export const LOGIC_CHALLENGES_FAQS: LogicChallengesFaqItem[] = [
  {
    question: 'What is a logic challenge on this page?',
    answer:
      'Each challenge gives three people, three items, and three clues. You assign one item to each person so every clue is true. Each grid has one solution.',
  },
  {
    question: 'How do you play a logic challenge here?',
    answer:
      'Choose a challenge, read the three clues, open the menu beside each person, and choose an item. Press Check. Hint gives the first deduction without filling the menus.',
  },
  {
    question: 'How many challenges are there?',
    answer:
      'Four challenges: pets, shirt colors, snacks, and seats. Use the numbered buttons to switch. A new challenge clears your previous choices.',
  },
  {
    question: 'How do I enter a match?',
    answer:
      'Open the menu beside each person and choose an item. Then press Check. The board tells you whether every match fits the clues.',
  },
  {
    question: 'What kinds of clues appear?',
    answer:
      'Some clues name a match directly, such as who already has an item. Others rule a match out, such as who does not have an item.',
  },
  {
    question: 'Can two people share the same item?',
    answer:
      'No. Each person has a different item. If one person is confirmed, that item is gone for everyone else.',
  },
  {
    question: 'What does Hint do?',
    answer:
      'Hint gives the first deduction, usually the clue that locks one person. It does not fill the menus for you.',
  },
  {
    question: 'What if Check says a match does not fit?',
    answer:
      'At least one choice conflicts with a clue or repeats an item. Change the menus and check again.',
  },
  {
    question: 'How should I start?',
    answer:
      'Write down the clue that names a match. Cross that item off the other two people. Then use the “does not” clues on whoever is left.',
  },
  {
    question: 'Where do logic grid puzzles come from?',
    answer:
      'Category-matching puzzles appeared in puzzle magazines in the middle of the twentieth century. Henry Dudeney published an early “who is the engine-driver” problem. A printed solving grid is recorded in C. R. Wylie’s 1957 book 101 Puzzles in Thought and Logic. Dell later made logic puzzles a regular magazine line.',
  },
  {
    question: 'Did Einstein invent these puzzles?',
    answer:
      'No. The famous five-house puzzle is often called Einstein’s riddle, but it was published anonymously in Life International in December 1962. There is no evidence that Einstein or Lewis Carroll wrote it.',
  },
  {
    question: 'Which country plays logic puzzles the most?',
    answer:
      'No census ranks countries by logic-puzzle players. The modern printed habit grew strongly in American puzzle magazines, and British puzzle authors such as Dudeney shaped early versions. The zebra puzzle drew solvers from many countries when Life International printed the answers in 1963. Logic puzzles are now played widely online.',
  },
  {
    question: 'Do logic challenges help brain health?',
    answer:
      'They practice holding several clues in mind, ruling out impossible matches, and checking a conclusion against every statement. That is useful work for attention and reasoning. It is thinking practice, and it supports brain health best alongside sleep, movement, and daily care.',
  },
];

const RELATED = [
  {
    href: '/play/sudoku',
    title: 'Sudoku',
    text: 'Use elimination on a 9 by 9 digit grid.',
  },
  {
    href: '/play/math-riddles',
    title: 'Math Riddles',
    text: 'Find the hidden condition inside a short sentence.',
  },
  {
    href: '/play/number-puzzles',
    title: 'Number Puzzles',
    text: 'Fill the blank that a line or a brick pair forces.',
  },
  {
    href: '/play/matchstick-puzzles',
    title: 'Matchstick Puzzles',
    text: 'Move one stick and test whether the equation is true.',
  },
];

export default function LogicChallengesArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Deduction sheet
        </p>
        <h2 className="mt-2 font-editorial text-[28px] sm:text-[34px] font-bold tracking-tight text-[#14201A]">
          Lock one match, then cross out the rest
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          A logic grid is solved by elimination. The positive clue is the anchor. The
          negative clues only become useful after that anchor removes one item from the board.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#103F2E] px-5 py-5 text-white">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">Step 1</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Find the named match</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              One clue usually says who already has the item. That person and that item are finished.
            </p>
          </div>
          <div className="rounded-2xl bg-[#176B4D] px-5 py-5 text-white">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">Step 2</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Remove it from the others</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              The other two people cannot take the same item, so their menus shrink to two choices.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FCF3D4] px-5 py-5 border border-[#E4D7A4]">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">Step 3</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">Apply the “not” clue</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              A “does not” clue now eliminates one of the two remaining items. The last person takes what is left.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          What a logic challenge asks
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Each challenge on this page is a small matching puzzle. Three people each
          receive one item from a set of three. The clues are short. Some name a
          match. Some say a match is false. Your job is to find the one assignment
          that makes every clue true and gives each person a different item.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          You do not need a large paper grid for these four challenges, but the habit
          is the same as on a full logic grid. Record what is known, cross out what is
          impossible, and wait until a person has only one item left. Guessing two
          menus and hoping Check agrees is slower than reading the clues in order.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">One item each</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              If two menus show the same item, the assignment is already wrong, even
              before you re-read the clues.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">Every clue must hold</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A solution that satisfies two clues and breaks the third is not a
              solution. Check the whole list after you fill the menus.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">One solution</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Each challenge is written so only one matching works. If two assignments
              both seem possible, a clue has not been used yet.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to play Logic Challenges
        </h2>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              n: '1',
              title: 'Select a challenge',
              text: 'Buttons 1 to 4 load pets, colors, snacks, and seats. Switching challenges clears the menus and hides the previous hint.',
            },
            {
              n: '2',
              title: 'Read the prompt and all three clues',
              text: 'The prompt names the people and the kind of item. Read every clue before you open a menu. The useful clue is not always the first one.',
            },
            {
              n: '3',
              title: 'Choose an item for each person',
              text: 'Open the menu beside a name and pick one option. Leave a menu on Choose until the clues force that person.',
            },
            {
              n: '4',
              title: 'Press Check',
              text: 'Check compares your three choices with the unique solution. A full correct match is confirmed. A conflict asks you to change the menus.',
            },
            {
              n: '5',
              title: 'Use Hint for the first lock',
              text: 'Hint names the deduction that opens the grid. It does not select the menus. Apply the hint yourself, then finish the other two people.',
            },
            {
              n: '6',
              title: 'Move through all four sheets',
              text: 'The four challenges share one method and different items. After a solve, switch to the next number and start from the named clue again.',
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

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#F6F5F0] p-6 sm:p-8">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          A sample that is not one of the four grids
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
          Mira, Ned, and Omar each packed one fruit: pear, plum, or peach.
        </p>
        <ul className="mt-4 space-y-2">
          {[
            'Ned packed the plum.',
            'Mira did not pack the pear.',
            'Omar did not pack the peach.',
          ].map((clue) => (
            <li
              key={clue}
              className="rounded-xl bg-[#FFFDF7] border border-[#E3DFD3] px-4 py-2.5 text-[14px] text-[#324039]"
            >
              {clue}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] leading-relaxed text-[#324039]">
          Ned takes the plum, so Mira and Omar share pear and peach. Mira is not the
          pear, so Mira packed the peach. Omar is left with the pear. Check the last
          clue: Omar did not pack the peach, and pear is not peach, so the assignment
          holds. The same order solves the pet, color, snack, and seat grids above.
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#FFFDF7] border border-[#E3DFD3] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">Why the negative clues wait</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              “Mira did not pack the pear” leaves two fruits while all three are still
              open. After the plum is gone, that same clue leaves only the peach. A
              negative clue becomes decisive once the named match has removed an item.
            </p>
          </div>
          <div className="rounded-xl bg-[#FFFDF7] border border-[#E3DFD3] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">The last person needs no new clue</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              When two people are matched, the third person receives the remaining
              item. Use the leftover clue as a check, not as a fresh guess. If the last
              item breaks a clue, an earlier menu is wrong.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-[#C9A227] bg-[#FCF3D4] px-6 py-6 sm:px-8">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#14201A]">
          Mistakes that hide the solution
        </h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#324039]">
          <li>Starting with a “does not” clue before the named match has removed an item.</li>
          <li>Giving two people the same item because both menus still offered it.</li>
          <li>Stopping after two clues fit and leaving the third clue unread.</li>
          <li>Treating Hint as the finished answer instead of the first lock.</li>
          <li>Changing a correct named match because a later guess feels tidier.</li>
          <li>Forgetting that the four challenges use different people and items, so a previous solve does not carry over.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Puzzle history
        </p>
        <h2 className="mt-2 font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Where logic challenges come from
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Logic puzzles ask for a conclusion that follows from given statements, with
          little or no calculation. Lewis Carroll’s The Game of Logic, in the
          nineteenth century, trained readers to handle linked statements, though his
          exercises were not yet the modern matching grid. In the early twentieth
          century Henry Dudeney published problems that asked readers to match people
          with roles from a few constraints. Puzzle writers later called this family
          a Smith-Jones-Robinson problem.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Magazine logic problems became common in the 1940s and 1950s. A printed
          grid of ticks and crosses, used to record what is known and what is ruled
          out, appears in Clarence Raymond Wylie’s 1957 book 101 Puzzles in Thought
          and Logic. Dell Magazines later ran a long line of logic puzzle magazines.
          The four short challenges on this page are a compact form of that matching
          tradition: few people, few items, and clues that force one solution.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How logic grid puzzles were invented
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Unlike Sudoku, the logic grid does not have one named inventor. It was
          refined across puzzle books and magazines. Authors added matching
          categories, then a worksheet for crossing out impossible pairs, then a
          promise that exactly one solution exists. The famous zebra puzzle shows how
          the form traveled, and how a false origin story can stick.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#103F2E] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">Early form</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">Match people from clues</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              Dudeney’s engine-driver problem asked readers to pair names with jobs
              using a short list of facts.
            </p>
          </div>
          <div className="rounded-xl bg-[#176B4D] text-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#F4C44E]">1957</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold">A printed solving grid</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E7F3EC]">
              Wylie’s book recorded a grid method, so solvers could mark yes and no
              instead of holding every exclusion in memory.
            </p>
          </div>
          <div className="rounded-xl bg-[#FCF3D4] border border-[#E4D7A4] p-5">
            <p className="font-mono text-[12px] font-bold text-[#8A5A12]">1962</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">The zebra puzzle</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
              Life International printed the five-house puzzle with no author. Later
              retellings added the zebra and the unsupported Einstein label.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          The Einstein attribution is folklore. The 1962 puzzle mentions cigarette
          brands that did not exist in Einstein’s boyhood, and no document ties him
          to the text. The useful history is the magazine tradition: clues, unique
          matches, and elimination. That is the method the challenges on this page
          ask you to practice.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Which country plays logic puzzles the most?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            No census counts logic-puzzle players by country. The printed habit is
            best documented in the United States, where Dell and other puzzle
            publishers made logic magazines a regular product, and in Britain, where
            Dudeney and later puzzle columns kept matching problems in front of
            readers. When Life International published solutions to the zebra puzzle
            in 1963, the successful solvers came from many countries.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Today logic grids are played online, in classrooms, and in puzzle books
            across many languages. The United States is the country most closely tied
            to the modern magazine form. That is a publishing history, not a measured
            ranking of who plays the most now. The fair answer is that logic
            challenges are widely played, and no current count names a single leading
            country.
          </p>
        </div>
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            How logic challenges support brain health
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            A logic sheet asks you to hold three clues in mind, remember which items
            are already taken, and refuse a match that breaks even one statement.
            That is practice in working memory, inhibition, and step-by-step
            reasoning. The small size of these challenges makes the method visible:
            lock one fact, cross out the rest, then check.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Studies of cognitively active leisure link regular puzzle solving with
            better scores on some reasoning and memory tests. The gain that is
            easiest to defend is practice at the skill the puzzle uses. You get
            better at reading a clue for exactly what it rules out. Sleep, movement,
            social contact, and medical care remain the wider supports for brain
            health. A logic challenge is one useful part of that picture.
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
              After the four clue sheets, try a grid, a riddle, or a stick equation.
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
          Logic challenge questions
        </h2>
        <p className="mt-2 text-[15px] text-[#515F57]">
          How the board works, where logic grids came from, and what the practice is for.
        </p>
        <div className="mt-5">
          <ExpandableFaqAccordion items={LOGIC_CHALLENGES_FAQS} />
        </div>
      </section>
    </article>
  );
}
