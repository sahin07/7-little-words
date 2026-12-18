export type BrainPuzzleKind =
  | 'math-riddles'
  | 'number-puzzles'
  | 'sudoku'
  | 'matchstick-puzzles'
  | 'logic-challenges';

export interface BrainPuzzleMode {
  slug: BrainPuzzleKind;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  countLabel: string;
  badgeText: string;
  accentBg: string;
  accentText: string;
  previewTiles: string[];
}

export interface MathRiddle {
  slug: string;
  title: string;
  prompt: string;
  answers: string[];
  hint: string;
  explanation: string;
}

export interface NumberPuzzle {
  slug: string;
  title: string;
  kind: 'magic' | 'pyramid';
  prompt: string;
  cells: Array<number | null>;
  solution: number[];
  hint: string;
}

export interface SudokuPuzzle {
  slug: string;
  title: string;
  subtitle: string;
  puzzle: number[][];
  solution: number[][];
}

export interface MatchstickPuzzle {
  slug: string;
  title: string;
  start: string;
  hint: string;
}

export interface LogicPuzzle {
  slug: string;
  title: string;
  prompt: string;
  clues: string[];
  people: string[];
  options: string[];
  solution: Record<string, string>;
  hint: string;
}

export const BRAIN_PUZZLE_MODES: BrainPuzzleMode[] = [
  {
    slug: 'math-riddles',
    title: 'Math Riddles',
    shortTitle: 'Math Riddles',
    tagline: 'Short riddles with a number answer',
    description:
      'Solve short math riddles. Read the clue, type the answer, and check the explanation.',
    countLabel: '6 Riddles · Typed answers',
    badgeText: 'RIDDLE',
    accentBg: 'bg-[#103F2E]',
    accentText: 'text-[#F4C44E]',
    previewTiles: ['?', '7', 'Σ'],
  },
  {
    slug: 'number-puzzles',
    title: 'Number Puzzles',
    shortTitle: 'Number Puzzles',
    tagline: 'Magic squares and number pyramids',
    description:
      'Fill magic squares and number pyramids. Each missing cell has one number that fits the pattern.',
    countLabel: '4 Grids · Fill the blanks',
    badgeText: 'NUMBERS',
    accentBg: 'bg-[#176B4D]',
    accentText: 'text-[#FFFDF7]',
    previewTiles: ['8', '1', '6'],
  },
  {
    slug: 'sudoku',
    title: 'Sudoku',
    shortTitle: 'Sudoku',
    tagline: 'Classic 9×9 number grids',
    description:
      'Play free Sudoku puzzles. Fill every row, column, and 3×3 box with the digits 1 to 9.',
    countLabel: '4 Grids · 9×9',
    badgeText: 'GRID',
    accentBg: 'bg-[#FCF3D4]',
    accentText: 'text-[#14201A]',
    previewTiles: ['9', '×', '9'],
  },
  {
    slug: 'matchstick-puzzles',
    title: 'Matchstick Puzzles',
    shortTitle: 'Matchsticks',
    tagline: 'Move one stick to fix the equation',
    description:
      'Move exactly one matchstick so the equation becomes true. Digits are drawn with matchsticks.',
    countLabel: '6 Equations · Move 1 stick',
    badgeText: 'VISUAL',
    accentBg: 'bg-[#1D4E3B]',
    accentText: 'text-[#F4C44E]',
    previewTiles: ['6', '+', '4'],
  },
  {
    slug: 'logic-challenges',
    title: 'Logic Challenges',
    shortTitle: 'Logic',
    tagline: 'Use clues to match each person',
    description:
      'Read the clues and assign the right item to each person. Every logic grid has one solution.',
    countLabel: '4 Grids · Deduction',
    badgeText: 'LOGIC',
    accentBg: 'bg-[#143D30]',
    accentText: 'text-[#F4C44E]',
    previewTiles: ['A', 'B', 'C'],
  },
];

export const MATH_RIDDLES: MathRiddle[] = [
  {
    slug: 'riddle-seven',
    title: 'Odd, then even',
    prompt: 'I am an odd number. Take away one letter and I become even. What number am I?',
    answers: ['7', 'seven'],
    hint: 'Think of the spelled word, not the digit.',
    explanation: 'SEVEN is odd. Remove the S and EVEN remains.',
  },
  {
    slug: 'riddle-194',
    title: 'Three digits',
    prompt:
      'I am a three-digit number. My tens digit is five more than my ones digit. My hundreds digit is eight less than my tens digit. What number am I?',
    answers: ['194'],
    hint: 'Let the ones digit be x. The tens digit is x + 5.',
    explanation: 'Ones 4, tens 9, hundreds 1. The number is 194.',
  },
  {
    slug: 'riddle-clock',
    title: 'Clock hands',
    prompt: 'A clock shows 3:00. What is the angle, in degrees, between the hour and minute hands?',
    answers: ['90', '90 degrees', 'ninety'],
    hint: 'Each hour mark is 30 degrees apart.',
    explanation: 'From 12 to 3 is three hour marks. 3 × 30 = 90 degrees.',
  },
  {
    slug: 'riddle-ages',
    title: 'Mother and child',
    prompt:
      'A mother is 36 and her child is 6. In how many years will the mother be exactly three times as old as the child?',
    answers: ['9', '9 years', 'nine'],
    hint: 'Both ages increase by the same number of years.',
    explanation: 'In 9 years the mother is 45 and the child is 15. 45 is three times 15.',
  },
  {
    slug: 'riddle-coins',
    title: 'Two coins',
    prompt:
      'I have two coins that total 30 cents. One of them is not a nickel. What are the two coins, in cents? Write the larger coin first.',
    answers: ['25 and 5', '25, 5', '25 5', 'quarter and nickel'],
    hint: 'The nickel is the other coin.',
    explanation: 'A quarter and a nickel total 30 cents. The quarter is not a nickel.',
  },
  {
    slug: 'riddle-fence',
    title: 'Fence posts',
    prompt:
      'A straight fence is 12 meters long. Posts are placed every 3 meters, including both ends. How many posts are there?',
    answers: ['5', 'five'],
    hint: 'Count the gaps, then add the last post.',
    explanation: 'There are 12 ÷ 3 = 4 gaps, so 5 posts.',
  },
];

export const NUMBER_PUZZLES: NumberPuzzle[] = [
  {
    slug: 'magic-1',
    title: 'Magic square 1',
    kind: 'magic',
    prompt: 'Fill the blanks so every row, column, and diagonal adds to 15. Use 1 to 9 once each.',
    cells: [8, 1, null, null, 5, null, 4, null, 2],
    solution: [8, 1, 6, 3, 5, 7, 4, 9, 2],
    hint: 'The top row already shows 8 and 1, so the last cell is 6.',
  },
  {
    slug: 'magic-2',
    title: 'Magic square 2',
    kind: 'magic',
    prompt: 'Complete the magic square. Every line adds to 15, and each number from 1 to 9 appears once.',
    cells: [null, null, 8, 1, 5, null, 6, null, null],
    solution: [4, 3, 8, 1, 5, 9, 6, 7, 2],
    hint: 'The left column is 4, 1, 6.',
  },
  {
    slug: 'pyramid-1',
    title: 'Number pyramid 1',
    kind: 'pyramid',
    prompt: 'Each brick is the sum of the two bricks directly below it. Fill the missing numbers.',
    cells: [null, 4, 5, 2, null, 3],
    solution: [9, 4, 5, 2, 2, 3],
    hint: 'The middle bottom brick is 4 − 2 = 2.',
  },
  {
    slug: 'pyramid-2',
    title: 'Number pyramid 2',
    kind: 'pyramid',
    prompt: 'Add the two bricks below to find the brick above. Fill every blank.',
    cells: [15, null, null, 3, 4, 5],
    solution: [15, 7, 9, 3, 4, 5],
    hint: '3 + 4 = 7, and 4 + 5 = 9.',
  },
];

export const SUDOKU_PUZZLES: SudokuPuzzle[] = [
  {
    slug: 'sudoku-1',
    title: 'Sudoku 1',
    subtitle: 'Warm-up grid',
    puzzle: [
      [6, 0, 4, 8, 0, 0, 7, 0, 5],
      [7, 9, 5, 0, 2, 1, 0, 0, 6],
      [8, 3, 0, 0, 0, 0, 0, 9, 0],
      [1, 0, 0, 0, 0, 0, 6, 4, 0],
      [3, 0, 0, 9, 4, 0, 5, 0, 0],
      [0, 4, 7, 0, 0, 5, 0, 3, 8],
      [5, 6, 8, 3, 1, 9, 0, 2, 7],
      [9, 7, 0, 0, 0, 0, 0, 0, 3],
      [0, 0, 3, 0, 0, 0, 0, 6, 9],
    ],
    solution: [
      [6, 2, 4, 8, 9, 3, 7, 1, 5],
      [7, 9, 5, 4, 2, 1, 3, 8, 6],
      [8, 3, 1, 5, 7, 6, 2, 9, 4],
      [1, 5, 9, 7, 3, 8, 6, 4, 2],
      [3, 8, 6, 9, 4, 2, 5, 7, 1],
      [2, 4, 7, 1, 6, 5, 9, 3, 8],
      [5, 6, 8, 3, 1, 9, 4, 2, 7],
      [9, 7, 2, 6, 8, 4, 1, 5, 3],
      [4, 1, 3, 2, 5, 7, 8, 6, 9],
    ],
  },
  {
    slug: 'sudoku-2',
    title: 'Sudoku 2',
    subtitle: 'Steady grid',
    puzzle: [
      [7, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 5, 0, 2, 7, 8, 4, 3, 6],
      [0, 4, 8, 9, 0, 3, 0, 1, 0],
      [0, 1, 0, 7, 4, 6, 0, 8, 9],
      [3, 0, 6, 8, 0, 0, 5, 0, 0],
      [0, 0, 0, 0, 0, 2, 0, 0, 0],
      [4, 0, 7, 1, 0, 0, 6, 0, 0],
      [0, 8, 0, 0, 0, 0, 1, 0, 0],
      [0, 6, 1, 3, 8, 7, 0, 2, 0],
    ],
    solution: [
      [7, 2, 3, 6, 1, 4, 8, 9, 5],
      [1, 5, 9, 2, 7, 8, 4, 3, 6],
      [6, 4, 8, 9, 5, 3, 2, 1, 7],
      [2, 1, 5, 7, 4, 6, 3, 8, 9],
      [3, 7, 6, 8, 9, 1, 5, 4, 2],
      [8, 9, 4, 5, 3, 2, 7, 6, 1],
      [4, 3, 7, 1, 2, 9, 6, 5, 8],
      [9, 8, 2, 4, 6, 5, 1, 7, 3],
      [5, 6, 1, 3, 8, 7, 9, 2, 4],
    ],
  },
  {
    slug: 'sudoku-3',
    title: 'Sudoku 3',
    subtitle: 'Fewer givens',
    puzzle: [
      [0, 0, 0, 0, 0, 4, 6, 0, 9],
      [0, 4, 6, 3, 0, 0, 7, 5, 8],
      [0, 0, 5, 0, 8, 0, 0, 0, 0],
      [0, 0, 9, 0, 6, 2, 0, 0, 0],
      [4, 0, 3, 5, 0, 8, 9, 2, 0],
      [0, 0, 0, 4, 0, 0, 8, 6, 7],
      [0, 0, 4, 0, 0, 5, 0, 8, 2],
      [3, 0, 0, 7, 0, 6, 5, 9, 0],
      [0, 0, 0, 0, 0, 3, 0, 0, 0],
    ],
    solution: [
      [8, 3, 7, 2, 5, 4, 6, 1, 9],
      [2, 4, 6, 3, 9, 1, 7, 5, 8],
      [1, 9, 5, 6, 8, 7, 2, 4, 3],
      [7, 8, 9, 1, 6, 2, 4, 3, 5],
      [4, 6, 3, 5, 7, 8, 9, 2, 1],
      [5, 2, 1, 4, 3, 9, 8, 6, 7],
      [6, 7, 4, 9, 1, 5, 3, 8, 2],
      [3, 1, 8, 7, 2, 6, 5, 9, 4],
      [9, 5, 2, 8, 4, 3, 1, 7, 6],
    ],
  },
  {
    slug: 'sudoku-4',
    title: 'Sudoku 4',
    subtitle: 'Open grid',
    puzzle: [
      [9, 0, 1, 7, 0, 0, 0, 3, 8],
      [0, 8, 0, 3, 5, 0, 0, 0, 0],
      [0, 0, 0, 8, 0, 0, 0, 1, 7],
      [0, 0, 8, 0, 3, 0, 6, 0, 0],
      [5, 9, 2, 0, 6, 8, 0, 7, 0],
      [0, 0, 0, 0, 9, 0, 0, 0, 5],
      [7, 0, 0, 6, 0, 0, 9, 0, 0],
      [3, 0, 0, 0, 0, 0, 7, 8, 6],
      [0, 2, 0, 9, 0, 0, 0, 0, 4],
    ],
    solution: [
      [9, 5, 1, 7, 4, 6, 2, 3, 8],
      [2, 8, 7, 3, 5, 1, 4, 6, 9],
      [6, 3, 4, 8, 2, 9, 5, 1, 7],
      [4, 7, 8, 1, 3, 5, 6, 9, 2],
      [5, 9, 2, 4, 6, 8, 3, 7, 1],
      [1, 6, 3, 2, 9, 7, 8, 4, 5],
      [7, 1, 5, 6, 8, 4, 9, 2, 3],
      [3, 4, 9, 5, 1, 2, 7, 8, 6],
      [8, 2, 6, 9, 7, 3, 1, 5, 4],
    ],
  },
];

export const MATCHSTICK_PUZZLES: MatchstickPuzzle[] = [
  {
    slug: 'stick-1',
    title: 'Equation 1',
    start: '3+3=9',
    hint: 'The two 3s can stay. Change the 9.',
  },
  {
    slug: 'stick-2',
    title: 'Equation 2',
    start: '6+4=5',
    hint: 'Move a stick from the 6 so the sum becomes 9.',
  },
  {
    slug: 'stick-3',
    title: 'Equation 3',
    start: '2+3=6',
    hint: 'The 2 can become a 3.',
  },
  {
    slug: 'stick-4',
    title: 'Equation 4',
    start: '5+4=6',
    hint: 'Keep 5 + 4 and fix the result.',
  },
  {
    slug: 'stick-5',
    title: 'Equation 5',
    start: '2x3=0',
    hint: 'The product of 2 and 3 is not zero. Fix the last digit.',
  },
  {
    slug: 'stick-6',
    title: 'Equation 6',
    start: '7+2=6',
    hint: '7 + 2 is 9. Move one stick on the 6.',
  },
];

export const LOGIC_PUZZLES: LogicPuzzle[] = [
  {
    slug: 'logic-pets',
    title: 'Three pets',
    prompt: 'Ann, Ben, and Cara each have one pet. Use the clues to match every person.',
    clues: [
      'Ann does not have the dog.',
      'Ben has the fish.',
      'Cara does not have the cat.',
    ],
    people: ['Ann', 'Ben', 'Cara'],
    options: ['Cat', 'Dog', 'Fish'],
    solution: { Ann: 'Cat', Ben: 'Fish', Cara: 'Dog' },
    hint: 'Ben already has the fish, so Ann and Cara share cat and dog.',
  },
  {
    slug: 'logic-colors',
    title: 'Shirt colors',
    prompt: 'Dev, Eli, and Fay wear different colors. Match each person to a color.',
    clues: [
      'Dev does not wear green.',
      'Eli wears blue.',
      'Fay does not wear red.',
    ],
    people: ['Dev', 'Eli', 'Fay'],
    options: ['Red', 'Blue', 'Green'],
    solution: { Dev: 'Red', Eli: 'Blue', Fay: 'Green' },
    hint: 'Eli takes blue, so red and green remain for Dev and Fay.',
  },
  {
    slug: 'logic-snacks',
    title: 'Snack table',
    prompt: 'Gus, Hana, and Ira each chose one snack. Find who chose what.',
    clues: [
      'Gus did not choose the apple.',
      'Hana chose the pretzels.',
      'Ira did not choose the banana.',
    ],
    people: ['Gus', 'Hana', 'Ira'],
    options: ['Apple', 'Banana', 'Pretzels'],
    solution: { Gus: 'Banana', Hana: 'Pretzels', Ira: 'Apple' },
    hint: 'Hana has the pretzels. Ira is not the banana, so Ira has the apple.',
  },
  {
    slug: 'logic-seats',
    title: 'Window seats',
    prompt: 'Jon, Kim, and Liv sit in seats 1, 2, and 3. Match each person to a seat.',
    clues: [
      'Jon is not in seat 1.',
      'Kim is in seat 2.',
      'Liv is not in seat 3.',
    ],
    people: ['Jon', 'Kim', 'Liv'],
    options: ['Seat 1', 'Seat 2', 'Seat 3'],
    solution: { Jon: 'Seat 3', Kim: 'Seat 2', Liv: 'Seat 1' },
    hint: 'Kim is in seat 2. Liv cannot take seat 3, so Liv is in seat 1.',
  },
];

export function getBrainPuzzleMode(slug: string): BrainPuzzleMode | undefined {
  return BRAIN_PUZZLE_MODES.find((mode) => mode.slug === slug);
}

export function brainPuzzlePath(slug: string): string {
  return `/play/${slug}`;
}

export const MATCH_SEGMENTS: Record<string, string[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'd', 'e', 'g'],
  '3': ['a', 'b', 'c', 'd', 'g'],
  '4': ['b', 'c', 'f', 'g'],
  '5': ['a', 'c', 'd', 'f', 'g'],
  '6': ['a', 'c', 'd', 'e', 'f', 'g'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
};

export const MATCH_SEGMENT_IDS = ['a', 'b', 'c', 'd', 'e', 'f', 'g'] as const;

export function digitFromSegments(segments: string[]): string | null {
  const key = [...segments].sort().join('');
  for (const [digit, segs] of Object.entries(MATCH_SEGMENTS)) {
    if ([...segs].sort().join('') === key) return digit;
  }
  return null;
}

export function equationIsTrue(text: string): boolean {
  const match = text.match(/^(\d)([+\-x])(\d)=(\d)$/);
  if (!match) return false;
  const left = Number(match[1]);
  const right = Number(match[3]);
  const result = Number(match[4]);
  if (match[2] === '+') return left + right === result;
  if (match[2] === '-') return left - right === result;
  if (match[2] === 'x') return left * right === result;
  return false;
}

export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
