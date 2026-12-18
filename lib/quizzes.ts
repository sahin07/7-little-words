import quizzesData from '@/data/quizzes.json';

export const QUIZ_HUB_PATH = '/7-questions-quizzes';
export const MATH_QUIZ_HUB_PATH = '/math-quizzes';
export const EVERYDAY_MATH_HUB_PATH = '/everyday-math-quizzes';
export const BRAIN_HUB_PATH = '/brain-challenges';
export const STEM_HUB_PATH = '/stem-quizzes';
export const QUIZ_PLAY_PATH = '/quizzes';

export const STEM_CATEGORIES = [
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'Engineering',
  'Astronomy',
];

export interface QuizQuestion {
  prompt: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

export interface QuizLevel {
  level: number;
  title: string;
  questions: QuizQuestion[];
}

export interface QuizRecord {
  slug: string;
  title: string;
  shortTitle: string;
  kicker: string;
  description: string;
  topic: string;
  category: string;
  group: string;
  relatedSlugs: string[];
  levels: QuizLevel[];
}

export interface QuizHubGroup {
  category: string;
  group: string;
  quizzes: QuizRecord[];
}

export const QUIZ_LEVEL_COUNT = 3;
export const QUIZ_QUESTIONS_PER_LEVEL = 7;
export const QUIZ_QUESTION_SECONDS = 30;

const quizzes = quizzesData as QuizRecord[];

export function getAllQuizzes(): QuizRecord[] {
  return quizzes;
}

export function getQuizBySlug(slug: string): QuizRecord | undefined {
  return quizzes.find((quiz) => quiz.slug === slug);
}

export function quizPath(slug: string): string {
  return `${QUIZ_PLAY_PATH}/${slug}`;
}

export function getRelatedQuizzes(quiz: QuizRecord): QuizRecord[] {
  return quizzes.filter((item) => item.group === quiz.group);
}

export function getQuizzesByCategory(category: string): QuizRecord[] {
  return quizzes.filter((quiz) => quiz.category === category);
}

export function quizHubPathFor(quiz: QuizRecord): string {
  if (quiz.category === 'Math') return MATH_QUIZ_HUB_PATH;
  if (quiz.category === 'Everyday Math') return EVERYDAY_MATH_HUB_PATH;
  if (quiz.category === 'Brain Challenges') return BRAIN_HUB_PATH;
  if (STEM_CATEGORIES.includes(quiz.category)) return STEM_HUB_PATH;
  return QUIZ_HUB_PATH;
}

export function quizHubCrumbFor(quiz: QuizRecord): { name: string; path: string } | null {
  if (quiz.category === 'Math') return { name: 'Math Quizzes', path: MATH_QUIZ_HUB_PATH };
  if (quiz.category === 'Everyday Math') {
    return { name: 'Everyday Math', path: EVERYDAY_MATH_HUB_PATH };
  }
  if (quiz.category === 'Brain Challenges') {
    return { name: 'Brain Challenges', path: BRAIN_HUB_PATH };
  }
  if (STEM_CATEGORIES.includes(quiz.category)) {
    return { name: 'STEM Quizzes', path: STEM_HUB_PATH };
  }
  return null;
}

export function quizHubLabelFor(quiz: QuizRecord): string {
  if (quiz.category === 'Math') return 'All math quizzes';
  if (quiz.category === 'Everyday Math') return 'All everyday math quizzes';
  if (quiz.category === 'Brain Challenges') return 'All brain challenges';
  if (STEM_CATEGORIES.includes(quiz.category)) return 'All STEM quizzes';
  return 'All quizzes';
}

export function getQuizzesByCategories(categories: string[]): QuizRecord[] {
  return quizzes.filter((quiz) => categories.includes(quiz.category));
}

export function getQuizHubGroupsForCategories(categories: string[]): QuizHubGroup[] {
  const groups: QuizHubGroup[] = [];
  for (const quiz of getQuizzesByCategories(categories)) {
    const last = groups[groups.length - 1];
    if (last && last.category === quiz.category && last.group === quiz.group) {
      last.quizzes.push(quiz);
      continue;
    }
    groups.push({
      category: quiz.category,
      group: quiz.group,
      quizzes: [quiz],
    });
  }
  return groups;
}

export function getQuizHubGroups(category?: string): QuizHubGroup[] {
  const groups: QuizHubGroup[] = [];
  const source = category ? getQuizzesByCategory(category) : quizzes;
  for (const quiz of source) {
    const last = groups[groups.length - 1];
    if (last && last.category === quiz.category && last.group === quiz.group) {
      last.quizzes.push(quiz);
      continue;
    }
    groups.push({
      category: quiz.category,
      group: quiz.group,
      quizzes: [quiz],
    });
  }
  return groups;
}

export function quizGroupId(group: string): string {
  return group
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
