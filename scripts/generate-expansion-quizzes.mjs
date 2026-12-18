import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MATH_BUILDERS } from './expansion-math-builders.mjs';
import {
  ASTRONOMY_BANKS,
  BIOLOGY_BANKS,
  CHEMISTRY_BANKS,
  CS_BANKS,
  ENGINEERING_BANKS,
  STEM_BANKS,
} from './expansion-stem-banks.mjs';
import { assertQuiz, fromBank, hashSeed, rng, slugify } from './quiz-gen-helpers.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const quizzesPath = join(root, 'data', 'quizzes.json');

const SUBJECT_CATALOG = [
  {
    category: 'Math',
    group: 'Math Subjects',
    hub: 'math',
    topics: [
      'Place Value',
      'Rounding Numbers',
      'Prime Numbers',
      'Factors & Multiples',
      'Order of Operations',
      'Negative Numbers',
      'Square Roots',
      'Cube Numbers',
      'Scientific Notation',
      'Absolute Value',
      'Sequences',
      'Mathematical Logic',
      'Set Theory',
      'Venn Diagrams',
      'Unit Conversion',
      'Perimeter & Area',
      'Surface Area',
      'Volume',
      'Angles',
      'Symmetry',
      'Transformations',
      'Congruence',
      'Similarity',
      'Fractions',
      'Geometry',
      'Trigonometry',
      'Probability',
    ],
  },
  {
    category: 'Math',
    group: 'High School Math',
    hub: 'math',
    topics: [
      'Advanced Algebra',
      'Complex Numbers',
      'Conic Sections',
      'Matrices',
      'Vectors',
      'Sequences & Series',
      'Permutations',
      'Combinations',
      'Binomial Theorem',
      'Number Theory',
      'Mathematical Induction',
      'Discrete Mathematics',
      'Linear Programming',
    ],
  },
  {
    category: 'Math',
    group: 'Precalculus',
    hub: 'math',
    topics: ['General Quiz', 'Functions', 'Trigonometry', 'Sequences', 'Conic Sections'],
  },
  {
    category: 'Math',
    group: 'Calculus',
    hub: 'math',
    append: true,
    topics: [
      'Continuity',
      'Differentiation Rules',
      'Implicit Differentiation',
      'Applications of Derivatives',
      'Maxima and Minima',
      'Related Rates',
      'Definite Integrals',
      'Integration Techniques',
      'Area Under Curves',
      'Volumes of Revolution',
      'Partial Derivatives',
      'Multivariable Calculus',
      'Parametric Equations',
      'Polar Coordinates',
    ],
  },
  {
    category: 'Everyday Math',
    group: 'Everyday Math',
    hub: 'everyday',
    topics: [
      'Everyday Math',
      'Mental Math',
      'Real-Life Percentages',
      'Shopping Math',
      'Travel Math',
      'Cooking Math',
      'Business Math',
      'Personal Finance Math',
      'Sports Math',
      'Calendar Math',
    ],
  },
  {
    category: 'Brain Challenges',
    group: 'Brain Challenges',
    hub: 'brain',
    topics: [
      'Number Sequence Challenges',
      'Math Puzzles',
      'Math Riddles',
      'Sudoku & Number Puzzles',
      'Matchstick Math Puzzles',
      'Visual Math Puzzles',
      'Magic Squares',
      'Logic Challenges',
    ],
  },
  {
    category: 'Physics',
    group: 'Physics',
    hub: 'stem',
    append: true,
    topics: ['Electricity', 'Optics', 'Thermodynamics', 'Gravity'],
    banks: STEM_BANKS,
  },
  {
    category: 'Chemistry',
    group: 'Chemistry',
    hub: 'stem',
    topics: ['General Quiz', 'Elements', 'Atoms', 'Chemical Reactions', 'Periodic Table'],
    banks: CHEMISTRY_BANKS,
  },
  {
    category: 'Biology',
    group: 'Biology',
    hub: 'stem',
    topics: ['General Quiz', 'Cells', 'Genetics', 'Human Body', 'Ecosystems'],
    banks: BIOLOGY_BANKS,
  },
  {
    category: 'Computer Science',
    group: 'Computer Science',
    hub: 'stem',
    topics: ['General Quiz', 'Binary', 'Algorithms', 'Logic', 'Programming Basics'],
    banks: CS_BANKS,
  },
  {
    category: 'Engineering',
    group: 'Engineering',
    hub: 'stem',
    topics: ['General Quiz', 'Applied Mathematics', 'Mechanics', 'Calculations'],
    banks: ENGINEERING_BANKS,
  },
  {
    category: 'Astronomy',
    group: 'Astronomy',
    hub: 'stem',
    topics: ['General Quiz', 'Planets', 'Distances', 'Orbital Mathematics'],
    banks: ASTRONOMY_BANKS,
  },
];

function quizSlug(entry, topic) {
  if (['Math Subjects', 'High School Math', 'Everyday Math', 'Brain Challenges'].includes(entry.group)) {
    return `${slugify(topic)}-quiz-7-questions`;
  }
  if (entry.append || entry.group === entry.category || ['Precalculus', 'Physics'].includes(entry.group)) {
    if (topic === 'General Quiz') return `${slugify(entry.group)}-quiz-7-questions`;
    return `${slugify(entry.group)}-${slugify(topic)}-quiz-7-questions`;
  }
  if (topic === 'General Quiz') return `${slugify(entry.group)}-quiz-7-questions`;
  return `${slugify(entry.group)}-${slugify(topic)}-quiz-7-questions`;
}

function titleFor(entry, topic) {
  if (topic === 'General Quiz') return `${entry.group} Quiz: 7 Questions`;
  if (entry.group === 'Math Subjects' || entry.group === 'High School Math' || entry.group === 'Everyday Math' || entry.group === 'Brain Challenges') {
    return `${topic} Quiz: 7 Questions`;
  }
  return `${entry.group} ${topic} Quiz: 7 Questions`;
}

function shortTitleFor(entry, topic) {
  if (topic === 'General Quiz') return entry.group;
  if (entry.group === 'Math Subjects' || entry.group === 'High School Math' || entry.group === 'Everyday Math' || entry.group === 'Brain Challenges') {
    return topic;
  }
  return `${entry.group} ${topic}`;
}

function buildLevels(entry, topic, slug) {
  const seen = new Set();
  const siblings = entry.topics.filter((item) => item !== 'General Quiz');

  return [1, 2, 3].map((level) => ({
    level,
    title: `Level ${level}`,
    questions: Array.from({ length: 7 }, (_, index) => {
      const useTopic = topic === 'General Quiz' ? siblings[index % siblings.length] : topic;
      const bank = entry.banks?.[useTopic];
      const builder = MATH_BUILDERS[useTopic] || (topic === 'General Quiz' ? MATH_BUILDERS[entry.group] : undefined);
      if (!bank && !builder) throw new Error(`No builder for ${entry.group} ${useTopic}`);
      for (let attempt = 0; attempt < 30; attempt += 1) {
        const rand = rng(hashSeed(`${slug}|${level}|${index}|${attempt}`));
        const question = bank
          ? fromBank(rand, bank, level, index)
          : builder(rand, level, index);
        if (topic === 'General Quiz') question.prompt = `${useTopic}: ${question.prompt}`;
        if (!seen.has(question.prompt)) {
          seen.add(question.prompt);
          return question;
        }
      }
      throw new Error(`${slug}: could not make a unique prompt for level ${level} question ${index + 1}`);
    }),
  }));
}

const existing = JSON.parse(readFileSync(quizzesPath, 'utf8'));
const expansionSlugs = new Set();
for (const entry of SUBJECT_CATALOG) {
  for (const topic of entry.topics) expansionSlugs.add(quizSlug(entry, topic));
}

const expansionGroups = new Set([
  'Math Subjects',
  'High School Math',
  'Precalculus',
  'Everyday Math',
  'Brain Challenges',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Engineering',
  'Astronomy',
]);
const kept = existing.filter(
  (quiz) => !expansionSlugs.has(quiz.slug) && !expansionGroups.has(quiz.group)
);
const generated = [];

for (const entry of SUBJECT_CATALOG) {
  const slugs = entry.topics.map((topic) => quizSlug(entry, topic));
  entry.topics.forEach((topic, topicIndex) => {
    const slug = slugs[topicIndex];
    const quiz = {
      slug,
      title: titleFor(entry, topic),
      shortTitle: shortTitleFor(entry, topic),
      kicker: entry.group === entry.category ? entry.category : `${entry.category} · ${entry.group}`,
      description: `Three timed levels of seven questions on ${shortTitleFor(entry, topic).toLowerCase()}.`,
      topic: shortTitleFor(entry, topic),
      category: entry.category,
      group: entry.group,
      relatedSlugs: slugs.filter((item) => item !== slug),
      levels: buildLevels(entry, topic, slug),
    };
    assertQuiz(quiz);
    generated.push(quiz);
  });
}

const groupOrder = [
  'Trivia',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'High School Geometry',
  'High School Statistics',
  'High School Finance',
  'Algebra 1',
  'Algebra 2',
  'High School Math',
  'Precalculus',
  'Calculus',
  'Math Subjects',
  'Everyday Math',
  'Brain Challenges',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Engineering',
  'Astronomy',
];
const next = [...kept, ...generated].sort((a, b) => {
  const ai = groupOrder.indexOf(a.group);
  const bi = groupOrder.indexOf(b.group);
  return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
});
const slugs = next.map((quiz) => quiz.slug);
if (new Set(slugs).size !== slugs.length) {
  const dup = slugs.find((slug, index) => slugs.indexOf(slug) !== index);
  throw new Error(`Duplicate quiz slug ${dup}`);
}

writeFileSync(quizzesPath, `${JSON.stringify(next, null, 2)}\n`);
console.log(`Kept ${kept.length} quizzes and added ${generated.length} expansion quizzes. Total ${next.length}.`);
