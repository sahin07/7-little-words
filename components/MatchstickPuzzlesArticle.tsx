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
];

const DIGIT_NOTES = [
  { digit: '0', sticks: '6', note: 'No middle bar' },
  { digit: '1', sticks: '2', note: 'Right side only' },
  { digit: '6', sticks: '6', note: 'Top-right stick is off' },
  { digit: '8', sticks: '7', note: 'Every stick is lit' },
  { digit: '9', sticks: '6', note: 'Bottom-left stick is off' },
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

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Matchstick questions
        </h2>
        <div className="mt-5">
          <ExpandableFaqAccordion items={MATCHSTICK_FAQS} />
        </div>
      </section>
    </article>
  );
}
