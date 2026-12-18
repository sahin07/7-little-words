import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';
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
    question: 'How do you play a math riddle on this page?',
    answer:
      'Choose a riddle with the numbered buttons, read the full prompt, type the answer in the box, and press Check. If the guess is right, the board shows why it works. If it is wrong, the prompt stays and you can try again.',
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
    question: 'Does punctuation or extra spacing matter?',
    answer:
      'The checker ignores capital letters, extra spaces, and most punctuation. It still needs the right number or phrase. A close guess with the wrong value is marked wrong.',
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
    question: 'Is there a timer or a score?',
    answer:
      'No. Math Riddles are untimed practice. You can leave a riddle, open another one, and come back. Switching riddles clears the answer box for the riddle you leave.',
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
    question: 'Why does a correct answer show an explanation?',
    answer:
      'The explanation names the method that made the answer true. Read it even after you solve the riddle. Later prompts often reuse the same habit in a new setting.',
  },
  {
    question: 'Can I play on a phone?',
    answer:
      'Yes. The answer box, Check, and Hint sit under the prompt, so the riddle stays readable on a narrow screen.',
  },
  {
    question: 'Can I play other brain puzzles after these riddles?',
    answer:
      'Yes. Number Puzzles, Sudoku, Matchstick Puzzles, and Logic Challenges are linked under the article. The Brain Challenges page also lists the quiz sets.',
  },
  {
    question: 'Where do math riddles come from?',
    answer:
      'Short number puzzles appear in early mathematics, including the Rhind Papyrus in Egypt. Around the year 800, Alcuin of York collected school riddles in Propositiones ad acuendos juvenes, Problems to Sharpen the Young. Later classroom books kept the same habit of hiding a calculation inside a sentence.',
  },
  {
    question: 'Which country plays math riddles the most?',
    answer:
      'No census counts math-riddle players by country. The form is used in classrooms and puzzle books in many places, including Egypt, India, China, and Europe historically, and online today. A single “most played” country cannot be named from the public record.',
  },
  {
    question: 'Do math riddles help brain health?',
    answer:
      'They give practice in reading carefully, holding several facts in mind, and checking a result. That practice supports attention and working memory. It is a thinking habit, and it works best alongside sleep, movement, and ordinary daily care.',
  },
];

const READ_STEPS = [
  {
    n: '01',
    title: 'Read the last line first',
    text: 'The closing question tells you the shape of the answer: a number, a pair of coins, or a count. Write that shape down before you hunt for a clever trick.',
  },
  {
    n: '02',
    title: 'Mark the trick word',
    text: 'Words such as letter, not, exactly, and including both ends change the method. Circle them before you calculate, because one missed word can send the whole sum off course.',
  },
  {
    n: '03',
    title: 'Choose forward or backward',
    text: 'Work backward when the riddle describes a finished result. Work forward when it describes a count, a clock, or the letters in a spelled number.',
  },
  {
    n: '04',
    title: 'Try one clean guess',
    text: 'Type the answer and press Check. If it misses, open Hint and test the idea the hint points at, rather than guessing a nearby number.',
  },
  {
    n: '05',
    title: 'Read the explanation',
    text: 'A correct check shows why the answer works. That note is the useful part if a later riddle uses the same habit with different numbers.',
  },
  {
    n: '06',
    title: 'Move to the next riddle',
    text: 'Use the numbered buttons only after you understand the method. The next prompt may look unrelated, but the same slow reading still applies.',
  },
];

const RIDDLE_KINDS = [
  {
    title: 'Spelling riddles',
    text: 'The digit is a disguise. The useful object is the word you write for that number. Ask what happens if one letter is removed or changed, then check the new word.',
  },
  {
    title: 'Digit conditions',
    text: 'A three-digit number is built from ones, tens, and hundreds. Translate each sentence into a small equation, then test the digits until every sentence is true.',
  },
  {
    title: 'Clock riddles',
    text: 'A clock face is a circle of 360 degrees split into 12 hour marks. Each mark is 30 degrees. Count the marks between the hands before you name the angle.',
  },
  {
    title: 'Age riddles',
    text: 'Both people get older by the same number of years. Set up the future ages, not the present ones, and solve for the years that must pass.',
  },
  {
    title: 'Coin riddles',
    text: 'The trick is usually in a phrase such as “one of them is not.” List the coins that can make the total, then see which coin the phrase is actually talking about.',
  },
  {
    title: 'Counting riddles',
    text: 'Posts, cuts, and steps are easy to undercount. Count the gaps first, then decide whether both ends, one end, or neither end needs an extra item.',
  },
];

const MISTAKES = [
  {
    title: 'Calculating before reading',
    text: 'A prompt can mention numbers and still be about letters, coins, or posts. Finish the sentence, including the last question, before you open a mental calculator.',
  },
  {
    title: 'Ignoring “not” and “including”',
    text: 'Those words reverse the obvious reading. “Including both ends” adds a post. “One of them is not” may be describing a different coin from the one you first suspect.',
  },
  {
    title: 'Answering the wrong question',
    text: 'An age riddle may ask how many years pass, not how old someone will be. A coin riddle may ask for the coins, not the total. Match the answer to the last line.',
  },
  {
    title: 'Skipping the explanation',
    text: 'Getting the number right by a lucky guess does not teach the habit. Read the explanation, then try the next riddle without the hint.',
  },
];

const RELATED = [
  {
    href: '/play/number-puzzles',
    title: 'Number Puzzles',
    text: 'Fill magic squares and number pyramids by addition and subtraction.',
  },
  {
    href: '/play/sudoku',
    title: 'Sudoku',
    text: 'Place digits so every row, column, and box stays unique.',
  },
  {
    href: '/play/matchstick-puzzles',
    title: 'Matchstick Puzzles',
    text: 'Move one stick and make a false equation true.',
  },
  {
    href: '/play/logic-challenges',
    title: 'Logic Challenges',
    text: 'Use short clues to match each person with one item.',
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
        <p className="mt-3 max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#E7F3EC]">
          These six riddles mix letter tricks, digit conditions, a clock, ages, coins,
          and a fence count. You type an answer instead of choosing from a list, so a
          careful reading matters more than speed. There is no timer. The useful habit
          is to decide what kind of riddle you are holding before you guess.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          What is a math riddle?
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          A math riddle is a short story or question whose answer is a number, a pair of
          amounts, or a short phrase. The story sounds ordinary. One phrase inside it
          tells you which operation, count, or word trick to use. If you miss that
          phrase, the arithmetic can be perfect and the answer can still be wrong.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          On 7LittleWord the riddle board is a typed practice sheet. Each prompt has a
          title, an answer box, Check, and Hint. A correct answer stays on the page with
          a one-line explanation. An incorrect answer leaves the riddle open. You can
          edit the box and check again as many times as you like.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              The clue is the wording
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Read every word, including small ones such as letter, not, exactly, and
              both ends. Those words decide the method.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              The answer has a shape
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Some riddles want a single number. Others want two coins, largest first,
              or an angle in degrees. Match the shape the last sentence asks for.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
              The explanation closes the loop
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              After Check accepts the answer, the board prints why it works. That
              sentence is part of the practice, not a leftover note.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to play Math Riddles
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The board above is the whole game. You do not need a separate worksheet. Use
          the controls in this order the first time you open the page.
        </p>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              n: '1',
              title: 'Select a riddle',
              text: 'The numbered buttons load one of the six prompts. The active button is dark green. Switching riddles clears the answer box and hides the previous hint.',
            },
            {
              n: '2',
              title: 'Read the title and the prompt',
              text: 'The small label names the riddle. The large sentence is the actual puzzle. Read it twice, especially the last question.',
            },
            {
              n: '3',
              title: 'Type your answer',
              text: 'Use the answer box under the prompt. Digits, spelled numbers, and short phrases are all accepted when that riddle allows them.',
            },
            {
              n: '4',
              title: 'Press Check',
              text: 'Check compares your text with the accepted answers. A match shows “Correct” and the explanation. A miss says the guess is not quite right.',
            },
            {
              n: '5',
              title: 'Use Hint when stuck',
              text: 'Hint prints one nudge under the buttons. It does not fill the answer box. Try the idea in the hint, then check your own typed answer.',
            },
            {
              n: '6',
              title: 'Continue through all six',
              text: 'There is no lock between riddles. You can jump ahead, return to an earlier number, and try a different reading of a prompt you missed.',
            },
          ].map((step) => (
            <li
              key={step.n}
              className="rounded-xl border border-[#E4E1D6] bg-white p-5 flex gap-3"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[13px] font-bold shrink-0">
                {step.n}
              </span>
              <div>
                <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          A six-step read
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

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Kinds of riddles on this board
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          The six prompts are not six copies of the same sum. Each one asks for a
          different kind of notice. Use this list to name the riddle before you solve
          it. The answers themselves stay on the board.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RIDDLE_KINDS.map((item) => (
            <div key={item.title} className="rounded-xl border border-[#E4E1D6] bg-white p-5">
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          A practice riddle that is not on the board
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
          Try this one on paper. It is not one of the six playable riddles, so working
          it through does not spoil the board above.
        </p>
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
          Work backward when a riddle describes a finished result. The operations are
          listed in the order they happened, so you undo them from the end: first the
          add, then the double. Work forward when a riddle describes a count, a clock,
          or the letters in a spelled number, because there is no finished result to
          reverse. The six riddles above mix both habits.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-[#F6F5F0] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              A second practice, still not on the board
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              A bat and a ball cost 1 dollar and 10 cents together. The bat costs 1
              dollar more than the ball. How much does the ball cost?
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#324039]">
              The quick guess is 10 cents, but that would make the bat 1 dollar and 10
              cents and the pair 1 dollar and 20 cents. Let the ball be x. The bat is
              x + 1.00. Together they are 2x + 1.00 = 1.10, so 2x = 0.10 and the ball
              is 5 cents. The bat is 1 dollar and 5 cents.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-[#F6F5F0] p-5">
            <h3 className="font-editorial text-[20px] font-bold text-[#14201A]">
              What that practice is teaching
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              The first sentence gives a total. The second sentence gives a difference.
              Those two facts are enough, but only if you do not treat “1 dollar more”
              as if the ball were the leftover cents. Write both facts as equations
              before you trust a fast guess.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#324039]">
              The same pause helps on the live board. If a prompt mentions two coins,
              two ages, or two digits, name both unknowns before you type an answer.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Common mistakes
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {MISTAKES.map((item) => (
            <div key={item.title} className="rounded-xl border border-[#E4E1D6] bg-white p-5">
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-[#C9A227] bg-[#FCF3D4] px-6 py-6 sm:px-8">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#14201A]">
          Tips that keep a riddle fair
        </h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#324039]">
          <li>
            Say the prompt aloud once. Hidden words such as “letter” and “not” are
            easier to hear than to skim.
          </li>
          <li>
            If the riddle uses several conditions, list them as short notes: ones digit,
            tens digit, hundreds digit. Then test a candidate against every note.
          </li>
          <li>
            For a clock, sketch the 12, 3, 6, and 9 marks. Counting degrees is safer
            than eyeballing the angle.
          </li>
          <li>
            For ages or years, add the same amount to both starting numbers. Do not
            multiply the present ages and stop.
          </li>
          <li>
            Use Hint after one honest attempt. The hint is written to point at the
            missed word or the missed step, not to replace the solving.
          </li>
          <li>
            After a correct check, read the explanation and then cover it. If you can
            restate the method, you are ready for the next riddle.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#176B4D]">
          Puzzle history
        </p>
        <h2 className="mt-2 font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Where math riddles come from
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          Math riddles are older than printed puzzle books. Early mathematics already
          mixed useful calculation with problems written as small stories. The Rhind
          Papyrus, copied in Egypt around 1650 BCE, includes a playful count of houses,
          cats, mice, and grain. Babylonian tablets set some algebra problems as field
          measurements that read more like puzzles than shop accounts. Indian and
          Chinese mathematical texts also used word problems that asked the reader to
          find a hidden quantity.
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          In medieval Europe the form became a teaching pastime. The Latin collection
          Propositiones ad acuendos juvenes, usually credited to Alcuin of York around
          the year 800, gathers about fifty problems meant to sharpen young readers.
          The title means Problems to Sharpen the Young. Later schoolbooks kept the
          same idea: a short sentence, a missing number, and a check that the answer
          fits every condition. The six riddles on this page belong to that long
          classroom tradition.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How this kind of puzzle was invented
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#515F57]">
          No single person invented the math riddle. Teachers and scribes built it
          because a bare sum is easy to copy and a story is harder to forget. A riddle
          asks the reader to decide what the sentence is really measuring before any
          arithmetic begins. That is why the oldest collections mix river crossings,
          shares of food, and “think of a number” problems with ordinary calculation.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#176B4D]">Early record</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">A story around a number</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Egyptian and Babylonian scribes wrote some problems as scenes. The reader
              had to unpack the scene before computing the unknown amount.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#176B4D]">About 800</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">A book to sharpen the young</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Alcuin’s collection treated puzzles as practice for alert reading. Several
              problems ask for a quantity that is never named directly.
            </p>
          </div>
          <div className="rounded-xl border border-[#E4E1D6] bg-white p-5">
            <p className="font-mono text-[12px] font-bold text-[#176B4D]">Classroom form</p>
            <h3 className="mt-1 font-editorial text-[20px] font-bold text-[#14201A]">One prompt, one checked answer</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
              Modern school riddles kept the short prompt and added a clear check. This
              board follows that form: read, type, check, then read the explanation.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            Which country plays math riddles the most?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            There is no reliable count of math-riddle players by country. Unlike a
            newspaper puzzle with a named daily slot, a math riddle travels as a
            classroom exercise, a book problem, and a short online challenge. Historical
            collections survive from Egypt, medieval Europe, and the mathematical
            traditions of India and China, and school systems still use word problems
            almost everywhere arithmetic is taught.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            The honest answer is that math riddles are widely played, and no country
            can be ranked first from the public record. What can be said is that the
            form stayed useful wherever teachers wanted a number problem that also
            tested careful reading.
          </p>
        </div>
        <div className="rounded-2xl border border-[#176B4D] bg-[#E6F4EC] p-6 sm:p-8">
          <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
            How math riddles support brain health
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            A riddle asks you to hold the whole sentence in mind, notice one limiting
            word, and keep a candidate answer until you have tested it. That is
            practice in attention and working memory. Checking the answer against the
            original prompt is practice in monitoring your own work.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#324039]">
            Studies of cognitively active leisure, including number puzzles, find that
            people who do these activities often score better on memory and reasoning
            tests. The stronger result is practice: you get better at the kind of
            careful reading and checking the riddle demands. A puzzle is one useful
            habit. Sleep, movement, social contact, and medical care remain the wider
            supports for brain health.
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
              After the six riddles, try a grid, a stick equation, or a clue sheet.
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
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">{item.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] group-hover:underline">
                Play {item.title}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-[14px] leading-relaxed text-[#515F57]">
          Timed 7-question sets, including Brain Challenges quizzes, are listed on the{' '}
          <Link href="/brain-challenges" className="font-semibold text-[#103F2E] hover:underline">
            Brain Challenges
          </Link>{' '}
          page. Those quizzes use multiple choice. This page stays a typed riddle board.
        </p>
      </section>

      <section className="rounded-2xl border border-[#DFDDD2] bg-[#FFFDF7] p-6 sm:p-8 sheet-shadow">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Math riddle questions
        </h2>
        <p className="mt-2 text-[15px] text-[#515F57]">
          Answers about the board, the checker, hints, and how these riddles differ from the quizzes.
        </p>
        <div className="mt-5">
          <ExpandableFaqAccordion items={MATH_RIDDLES_FAQS} />
        </div>
      </section>
    </article>
  );
}
