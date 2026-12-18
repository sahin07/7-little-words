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
          pear, so Mira packed the peach. Omar is left with the pear. The same order
          solves the pet, color, snack, and seat grids above.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Logic challenge questions
        </h2>
        <div className="mt-5">
          <ExpandableFaqAccordion items={LOGIC_CHALLENGES_FAQS} />
        </div>
      </section>
    </article>
  );
}
