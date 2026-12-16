import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Feather,
  Leaf,
  Map,
  PawPrint,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import ExpandableFaqAccordion from '@/components/ExpandableFaqAccordion';

export interface ClassroomFaqItem {
  question: string;
  answer: string;
}

export const CLASSROOM_FAQS: ClassroomFaqItem[] = [
  {
    question: 'What is the For the Classroom puzzle section?',
    answer:
      'For the Classroom is a subject-based word puzzle section featuring practice rounds organised into Botany, Geography, Wildlife, and Literature.',
  },
  {
    question: 'How many subject packs are available?',
    answer:
      'There are four subject packs: Botany, Geography, Wildlife, and Literature.',
  },
  {
    question: 'How many clues are in each puzzle?',
    answer: 'Each puzzle round contains seven clues.',
  },
  {
    question: 'How do I play the classroom word game?',
    answer:
      'Choose a subject pack, read each clue, and tap letter tiles to build the answer. Complete all seven clues to finish the round.',
  },
  {
    question: 'What topics are included in the Botany & Nature pack?',
    answer:
      'The Botany & Nature pack includes clues about plants, botanical terms, and nature-related vocabulary.',
  },
  {
    question: 'Are Geography puzzles available?',
    answer: 'Yes. Geography is one of the four available classroom subject packs.',
  },
  {
    question: 'Does the game include wildlife vocabulary?',
    answer:
      'Yes. The Wildlife pack contains subject-based clues related to wildlife and animal vocabulary.',
  },
  {
    question: 'What is included in the Literature pack?',
    answer:
      'The Literature pack focuses on words and concepts connected with literature and language.',
  },
  {
    question: 'Does the game check completed words automatically?',
    answer: 'Yes. The game automatically checks a match when you complete a word.',
  },
  {
    question: 'What does the Check button do?',
    answer:
      'The Check button tests the word currently assembled in your tray against the remaining unsolved clues.',
  },
  {
    question: 'Can I shuffle the letter tiles?',
    answer: 'Yes. Select Shuffle to rearrange the available letter tiles.',
  },
  {
    question: 'Is there a hint option?',
    answer: 'Yes. The Hint button provides assistance when you need help with a clue.',
  },
  {
    question: 'Can I restart a classroom puzzle?',
    answer: 'Yes. Use the Reset button to restart the current subject pack.',
  },
  {
    question: 'Does the game save my progress?',
    answer: 'Yes. Progress saves automatically in your browser on the same device.',
  },
  {
    question: 'Can teachers use these puzzles in classroom activities?',
    answer:
      'The puzzles can be used as supplementary vocabulary activities, revision exercises, or short learning challenges.',
  },
  {
    question: 'Are these puzzles suitable for independent practice?',
    answer:
      'Yes. Players can work through the clues and use the available game controls while practising independently.',
  },
  {
    question: 'Where can I find more word puzzles?',
    answer:
      'Visit the Word Puzzles Hub to explore other formats, including 7 Little Words, 5 Little Words, 4 Little Words, Mini Crosswords, and Vocabulary Builder.',
  },
];

const BOTANY_EXAMPLES = [
  'Swiss cheese plant',
  'Plant with low water needs',
  'Aromatic purple herb',
  'Deciduous pine relative',
  'Seed leaf',
  'Thorn apple',
  'Orange-red dye',
];

const GEOGRAPHY_EXAMPLES = [
  'Turkish strait',
  'Narrow ocean inlet',
  'High flat landform',
  'Island chain',
  "Asmara's country",
  'Northernmost Canary Island',
  'Scottish mountain range',
];

const WILDLIFE_EXAMPLES = [
  'Chicken-sized rail',
  'Nocturnal masked mammal',
  'Large wading bird',
  'Migratory songbird',
  'Bending of light rays',
  'Atmospheric pressure gauge',
  'Chemical speed booster',
];

const LITERATURE_EXAMPLES = [
  'Little Mermaid author',
  'Humorous five-line poem',
  'Word with opposite meaning',
  'Ancient writing material',
  'Wax document stamp',
  'Helmet plume',
  'Handheld star instrument',
];

const MORE_PUZZLES = [
  {
    href: '/play/7-little-words',
    title: '7 Little Words',
    description: 'Match clues with scrambled letter chunks.',
  },
  {
    href: '/play/5-little-words',
    title: '5 Little Words',
    description: 'Solve five clues using letter tiles.',
  },
  {
    href: '/play/4-little-words',
    title: '4 Little Words',
    description: 'Complete compact four-clue word puzzles.',
  },
  {
    href: '/play/mini-crosswords',
    title: 'Mini Crosswords',
    description: 'Solve interactive Across and Down clues.',
  },
  {
    href: '/play/vocabulary-builder',
    title: 'Vocabulary Builder',
    description: 'Practise word meanings and language concepts.',
  },
  {
    href: '/play/district-quiz',
    title: 'District Quiz',
    description: 'Match world districts and quarters to their cities.',
  },
];

export default function ClassroomArticle() {
  return (
    <article className="mt-12 space-y-10">
      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl overflow-hidden sheet-shadow grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold tracking-tight text-[#14201A] leading-tight">
            Classroom Word Puzzles – Explore Four Educational Subject Packs
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#435249]">
            Make learning more interactive with classroom word puzzles built around four
            subject areas: Botany, Geography, Wildlife, and Literature. Each practice
            round presents seven clues that challenge players to identify words,
            understand subject-related terms, and build answers using letter tiles.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#515F57]">
            Whether you are exploring plant terminology, geographical concepts, wildlife
            vocabulary, or literary knowledge, these subject-based word puzzles offer an
            interactive way to practise vocabulary and recall.
          </p>
        </div>
        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#E6F4EC]">
          <Image
            src="/images/classroom-word-puzzles.jpg"
            alt="Classroom word puzzles featuring educational vocabulary challenges across different subjects"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            referrerPolicy="no-referrer"
            className="object-cover"
            priority={false}
          />
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          What Are Classroom Word Puzzles?
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#435249] max-w-3xl">
          Classroom word puzzles are interactive vocabulary activities organised around
          educational subjects. Instead of solving unrelated clues, players work through
          questions grouped by a particular topic.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57] max-w-3xl">
          The Classroom section features four subject packs. Use the labelled selector
          above the board to switch between them—each pack is one seven-clue practice
          round with its own saved progress.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Leaf,
              title: 'Botany & Nature',
              text: 'Explore plant names, botanical terms, and nature-related vocabulary.',
            },
            {
              icon: Map,
              title: 'Geography',
              text: 'Practise words connected to places, geographical features, and the wider world.',
            },
            {
              icon: PawPrint,
              title: 'Wildlife',
              text: 'Explore animal names, wildlife terminology, and nature-related concepts.',
            },
            {
              icon: Feather,
              title: 'Literature',
              text: 'Work with vocabulary connected to books, writing, poetry, and literary concepts.',
            },
          ].map((pack) => {
            const Icon = pack.icon;
            return (
              <div
                key={pack.title}
                className="rounded-xl border border-[#E4E1D6] bg-white p-5 flex gap-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E6F4EC] text-[#103F2E] shrink-0">
                  <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                    {pack.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#515F57]">
                    {pack.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          How to Play Classroom Word Puzzles
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57] max-w-3xl">
          The game uses a letter-tile format. Your goal is to solve all seven clues in
          the selected subject pack.
        </p>
        <ol className="mt-5 space-y-3 max-w-3xl">
          {[
            {
              title: 'Choose a subject pack',
              text: 'Select Botany, Geography, Wildlife, or Literature from the labelled tabs above the board.',
            },
            {
              title: 'Read the clue',
              text: 'Each clue includes the number of letters in its answer.',
            },
            {
              title: 'Build the word',
              text: 'Tap the available letter tiles to form your answer in the word tray.',
            },
            {
              title: 'Complete the answer',
              text: 'The game automatically checks a word when it is complete.',
            },
            {
              title: 'Finish the round',
              text: 'Solve all seven clues to complete the subject pack.',
            },
          ].map((step, idx) => (
            <li key={step.title} className="flex gap-3">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#103F2E] text-[#F4C44E] font-mono text-[12px] font-bold shrink-0">
                {idx + 1}
              </span>
              <div>
                <p className="font-semibold text-[#14201A] text-[15px]">{step.title}</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-[#515F57]">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-[15px] leading-relaxed text-[#515F57] max-w-3xl">
          You can also use the Check, Shuffle, Hint, and Reset controls while playing.
          Read the{' '}
          <Link
            href="/blog/classroom-word-puzzles"
            className="font-semibold text-[#103F2E] hover:underline"
          >
            How to Play Classroom Word Puzzles
          </Link>{' '}
          guide for a fuller walkthrough.
        </p>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
          Explore the Four Classroom Subject Packs
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#515F57] max-w-3xl">
          Each labelled tab above loads one educational subject pack. Sample clues below
          match the live rounds so you can see how every pack feels before you play.
        </p>

        <div className="mt-8 space-y-8">
          <div>
            <h3 className="font-editorial text-[22px] font-bold text-[#14201A]">
              1. Botany &amp; Nature
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#435249] max-w-3xl">
              The Botany &amp; Nature pack focuses on plants, botanical terminology, and
              nature-related words. These clues introduce different plant-related terms
              and encourage players to connect descriptions with the correct vocabulary.
            </p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-3xl">
              {BOTANY_EXAMPLES.map((clue) => (
                <li
                  key={clue}
                  className="rounded-lg border border-[#E4E1D6] bg-white px-3.5 py-2.5 text-[14px] text-[#324038]"
                >
                  {clue}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[14px]">
              <Link
                href="/blog/botany-word-puzzles"
                className="font-semibold text-[#103F2E] hover:underline inline-flex items-center gap-1"
              >
                Botany and Nature Vocabulary Guide
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>

          <div>
            <h3 className="font-editorial text-[22px] font-bold text-[#14201A]">
              2. Geography
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#435249] max-w-3xl">
              The Geography pack is designed around geographical vocabulary and concepts.
              Players can practise identifying terms related to places, landscapes, and
              geographical features through clue-based challenges.
            </p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-3xl">
              {GEOGRAPHY_EXAMPLES.map((clue) => (
                <li
                  key={clue}
                  className="rounded-lg border border-[#E4E1D6] bg-white px-3.5 py-2.5 text-[14px] text-[#324038]"
                >
                  {clue}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-editorial text-[22px] font-bold text-[#14201A]">
              3. Wildlife
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#435249] max-w-3xl">
              The Wildlife pack focuses on animal-related vocabulary and nature concepts.
              It provides another subject-based way to practise recognising words from
              descriptive clues—alongside a few concise science terms that sit naturally
              with wildlife study.
            </p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-3xl">
              {WILDLIFE_EXAMPLES.map((clue) => (
                <li
                  key={clue}
                  className="rounded-lg border border-[#E4E1D6] bg-white px-3.5 py-2.5 text-[14px] text-[#324038]"
                >
                  {clue}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-editorial text-[22px] font-bold text-[#14201A]">
              4. Literature
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#435249] max-w-3xl">
              The Literature pack explores vocabulary associated with reading, writing,
              literary concepts, and language. Its clues encourage players to recall terms
              connected with literature and storytelling.
            </p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-3xl">
              {LITERATURE_EXAMPLES.map((clue) => (
                <li
                  key={clue}
                  className="rounded-lg border border-[#E4E1D6] bg-white px-3.5 py-2.5 text-[14px] text-[#324038]"
                >
                  {clue}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-[#C48B14]" aria-hidden="true" />
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Tips for Solving Classroom Word Puzzles
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              title: 'Identify the subject',
              text: 'Think about the selected pack before considering possible answers.',
            },
            {
              title: 'Check the letter count',
              text: 'The number beside each clue helps narrow down possible words.',
            },
            {
              title: 'Look for descriptive details',
              text: "A clue may describe an object's appearance, purpose, habitat, or characteristics.",
            },
            {
              title: 'Consider related vocabulary',
              text: 'Think of words commonly associated with the subject.',
            },
            {
              title: 'Use the available controls',
              text: 'Shuffle the tiles or use a hint if you need assistance.',
            },
            {
              title: 'Review your progress',
              text: 'Keep track of the clues you have completed before moving to the next pack.',
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="rounded-xl border border-[#E4E1D6] bg-white p-5"
            >
              <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                {tip.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#515F57]">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px]">
          <Link
            href="/blog/educational-word-puzzle-tips"
            className="font-semibold text-[#103F2E] hover:underline inline-flex items-center gap-1"
          >
            Tips for Solving Educational Word Puzzles
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            How Classroom Word Puzzles Support Vocabulary Practice
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
            Subject-based word games provide an opportunity to practise vocabulary in
            context. A clue about a plant, geographical feature, animal, or literary
            concept encourages players to connect a description with a relevant term.
          </p>
          <p className="mt-3 text-[14px] text-[#515F57]">These activities can support:</p>
          <ul className="mt-3 space-y-2.5">
            {[
              'Recognition of subject-related vocabulary.',
              'Recall of words from different knowledge areas.',
              'Understanding of descriptive clues.',
              'Familiarity with unfamiliar terminology.',
              'Practice with spelling and letter patterns.',
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[14px] text-[#324038] leading-snug"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F4EC] text-[#103F2E] shrink-0 mt-0.5">
                  <Check className="w-3 h-3" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-[#515F57]">
            They can also provide an interactive activity for independent practice or
            supplementary classroom learning.
          </p>
        </section>

        <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 sheet-shadow">
          <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold tracking-tight text-[#14201A]">
            Classroom Word Puzzles for Learning Activities
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#435249]">
            Teachers, students, and independent learners can use subject-based word
            puzzles as an additional vocabulary activity.
          </p>
          <ul className="mt-4 space-y-3 text-[14px] text-[#515F57]">
            <li>
              <strong className="text-[#14201A]">Warm-up activities:</strong> Start a
              learning session with a short word challenge.
            </li>
            <li>
              <strong className="text-[#14201A]">Vocabulary revision:</strong> Revisit
              terminology connected to a subject.
            </li>
            <li>
              <strong className="text-[#14201A]">Independent practice:</strong> Let
              learners work through clues at their own pace.
            </li>
            <li>
              <strong className="text-[#14201A]">Topic exploration:</strong> Use a subject
              pack as a starting point for discussing unfamiliar terms.
            </li>
          </ul>
          <p className="mt-4 text-[14px] leading-relaxed text-[#515F57]">
            The puzzles are supplementary activities and are not a replacement for a
            structured lesson or curriculum.
          </p>
        </section>
      </div>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
              Explore More Word Games
            </h2>
            <p className="mt-1.5 text-[15px] text-[#515F57]">
              Looking for a different type of word challenge? Explore other games in the{' '}
              <Link href="/play" className="font-semibold text-[#103F2E] hover:underline">
                Word Puzzles Hub
              </Link>
              .
            </p>
          </div>
          <Link
            href="/play"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#103F2E] hover:underline"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            Word Puzzles Hub
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MORE_PUZZLES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-[#E4E1D6] bg-white p-5 hover:border-[#176B4D] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-[19px] font-bold text-[#14201A]">
                    {item.title}
                  </h3>
                  <Puzzle className="w-4 h-4 text-[#176B4D] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[14px] text-[#515F57] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] group-hover:underline">
                Play {item.title}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#E6F4EC] border border-[#C6E1D2] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <BookOpen
              className="w-4.5 h-4.5 text-[#103F2E] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-[13px] text-[#1E3B2E] leading-snug">
              You can also explore the{' '}
              <Link href="/answers" className="font-bold hover:underline">
                Puzzle Archives
              </Link>{' '}
              for past collections and use{' '}
              <Link href="/word-helper" className="font-bold hover:underline">
                Word Helper Tools
              </Link>{' '}
              for clue patterns.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-6 sm:p-8 lg:p-10 sheet-shadow">
        <div className="mb-6">
          <h2 className="font-editorial text-[26px] sm:text-[30px] font-bold tracking-tight text-[#14201A]">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-[15px] text-[#515F57]">
            Answers about classroom word puzzles, educational subject packs, and the
            interactive board above. Continue with{' '}
            <Link
              href="/blog/classroom-word-puzzles"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              How to Play Classroom Word Puzzles
            </Link>
            ,{' '}
            <Link
              href="/blog/botany-word-puzzles"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              Botany Vocabulary
            </Link>
            , or{' '}
            <Link
              href="/blog/educational-word-puzzle-tips"
              className="font-semibold text-[#103F2E] hover:underline"
            >
              Educational Puzzle Tips
            </Link>
            .
          </p>
        </div>
        <ExpandableFaqAccordion items={CLASSROOM_FAQS} initialVisible={8} />
      </section>
    </article>
  );
}
