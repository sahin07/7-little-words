import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface MathRiddlesFaqItem {
  question: string;
  answer: string;
}

export const MATH_RIDDLES_FAQS: MathRiddlesFaqItem[] = [
  {
    question: 'What are Math Riddles on 7LittleWord?',
    answer:
      'Math Riddles are short written puzzles with a number or short phrase as the answer. You read the clue, type what you think, and press Check. A correct answer opens a one-line explanation.',
  },
  {
    question: 'How many riddles are on the page?',
    answer:
      'There are six riddles. Use the numbered buttons above the board to move between them. Each riddle keeps its own prompt, hint, and explanation.',
  },
  {
    question: 'Do I type a digit or a word?',
    answer:
      'Either can work when the riddle allows it. Some answers accept both the digit and the spelled number, such as 7 and seven. Other answers need a specific phrase, so read the last sentence of the prompt.',
  },
  {
    question: 'What does Hint do?',
    answer:
      'Hint reveals a short nudge without printing the answer. Use it after you have tried the wording once. The hint stays visible until you switch to another riddle.',
  },
  {
    question: 'What happens if my answer is wrong?',
    answer:
      'The board says the guess is not quite right and leaves the prompt in place. You can edit the answer and check again. Nothing is locked.',
  },
  {
    question: 'Are these the same as the 7-question math quizzes?',
    answer:
      'No. The quizzes are timed multiple-choice sets. Math Riddles are open typed puzzles. The quiz pages live under Brain Challenges, and this page is the play board.',
  },
  {
    question: 'Should I do arithmetic first?',
    answer:
      'Only when the riddle is about numbers. Some riddles hide the answer in the spelling of a word, a clock face, or a count of posts. Read the whole sentence before you calculate.',
  },
  {
    question: 'Can I play on a phone?',
    answer:
      'Yes. The answer box, Check, and Hint sit under the prompt, so the riddle stays readable on a narrow screen.',
  },
];

const READ_STEPS = [
  {
    n: '01',
    title: 'Read the last line first',
    text: 'The closing question tells you the shape of the answer: a number, a pair of coins, or a count.',
  },
  {
    n: '02',
    title: 'Mark the trick word',
    text: 'Words such as letter, not, exactly, and including both ends change the method. Circle them before you calculate.',
  },
  {
    n: '03',
    title: 'Try one clean guess',
    text: 'Type the answer and press Check. If it misses, open Hint and test the idea the hint points at.',
  },
  {
    n: '04',
    title: 'Read the explanation',
    text: 'A correct check shows why the answer works. That note is the useful part if a later riddle uses the same habit.',
  },
];

export default function MathRiddlesArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="rounded-2xl border border-[#DFDDD2] bg-[#103F2E] text-white sheet-shadow px-6 py-8 sm:px-10">
        <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#F4C44E]">
          Riddle notebook
        </p>
        <h2 className="mt-3 font-editorial text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight">
          How a math riddle is different from a sum
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#E7F3EC]">
          A sum asks you to calculate. A math riddle asks you to notice which fact the
          sentence is hiding. The arithmetic, if there is any, comes after that notice.
          On this board each prompt is short on purpose: the wording is the puzzle.
        </p>
      </section>

      <section>
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          A four-step read
        </h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Use the same order on every riddle above. The board stays the same; only the
          sentence changes.
        </p>
        <ol className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {READ_STEPS.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] px-5 py-5 sheet-shadow"
            >
              <p className="font-mono text-[12px] font-bold text-[#176B4D]">{step.n}</p>
              <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          A practice riddle that is not on the board
        </h2>
        <blockquote className="mt-4 border-l-4 border-[#F4C44E] pl-4 text-[18px] sm:text-[20px] font-editorial font-semibold text-[#14201A] leading-snug">
          I am a number. Double me, then add 3, and you get 11. What number am I?
        </blockquote>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">Undo the add</p>
            <p className="mt-1 text-[14px] text-[#324039]">11 − 3 = 8. The doubled number is 8.</p>
          </div>
          <div className="rounded-xl bg-[#F6F5F0] border border-[#E3DFD3] px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">Undo the double</p>
            <p className="mt-1 text-[14px] text-[#324039]">Half of 8 is 4.</p>
          </div>
          <div className="rounded-xl bg-[#E6F4EC] border border-[#176B4D] px-4 py-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#176B4D]">Check</p>
            <p className="mt-1 text-[14px] text-[#103F2E]">4 × 2 + 3 = 11. The number is 4.</p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[#515F57]">
          Work backward when a riddle describes a finished result. Work forward when it
          describes a count, a clock, or the letters in a spelled number. The six riddles
          above mix both habits, so the practice sentence is only a method, not a spoiler.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Math riddle questions
        </h2>
        <div className="mt-5">
          <ExpandableFaqAccordion items={MATH_RIDDLES_FAQS} />
        </div>
      </section>
    </article>
  );
}
