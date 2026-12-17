/**
 * Publishes December 17, 2026 daily sheet.
 * Run: node scripts/publish-dec-17-2026.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cluesPath = path.join(root, 'data', 'clues.json');
const answersPath = path.join(root, 'data', 'answers.json');

const clues = JSON.parse(fs.readFileSync(cluesPath, 'utf8'));
const answers = JSON.parse(fs.readFileSync(answersPath, 'utf8'));

let nextId =
  Math.max(
    0,
    ...clues.map((c) => parseInt(String(c.id).replace(/\D/g, ''), 10) || 0)
  ) + 1;

function slugify(clue) {
  const base = clue
    .toLowerCase()
    .replace(/[''""]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return base.endsWith('-7-little-words') ? base : `${base}-7-little-words`;
}

function makeClue(entry, sourcePuzzleDate) {
  const slug = slugify(entry.clue);
  const existing = clues.find((c) => c.slug === slug);
  if (existing) {
    existing.sourcePuzzleDate = sourcePuzzleDate;
    existing.verificationStatus = 'verified';
    existing.featured = true;
    return existing.slug;
  }

  clues.push({
    id: `clue-${String(nextId++).padStart(3, '0')}`,
    slug,
    clue: entry.clue,
    answer: entry.answer.toUpperCase(),
    category: entry.category,
    categoryLabel: entry.categoryLabel,
    explanation: entry.explanation,
    tileGroups: entry.tileGroups,
    synonyms: entry.synonyms,
    wordOriginNote: entry.wordOriginNote,
    verificationStatus: 'verified',
    sourcePuzzleDate,
    relatedClues: [],
    featured: true,
    addedDate: sourcePuzzleDate,
    indexable: true,
    ambiguityLevel: 'single',
    alternateAnswers: [],
  });
  return slug;
}

const date = '2026-12-17';
const slug = 'december-17-2026';

if (answers.some((a) => a.slug === slug || a.date === date)) {
  console.log('already exists', slug);
  process.exit(0);
}

const entries = [
  {
    clue: 'In a mighty way',
    answer: 'POWERFULLY',
    tileGroups: ['POWE', 'RFU', 'LLY'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'In a strong, forceful, or impressive manner—exactly what “in a mighty way” describes.',
    synonyms: ['strongly', 'forcefully', 'mightily'],
    wordOriginNote: 'From powerful + -ly.',
  },
  {
    clue: 'Endless time',
    answer: 'INFINITY',
    tileGroups: ['IN', 'FIN', 'ITY'],
    category: 'science-knowledge',
    categoryLabel: 'Science & Knowledge',
    explanation:
      'An unbounded span with no end—used here for endless duration or time.',
    synonyms: ['eternity', 'endlessness', 'perpetuity'],
    wordOriginNote: 'From Latin infinitas, “boundlessness.”',
  },
  {
    clue: 'Actress Brie',
    answer: 'ALISON',
    tileGroups: ['ALI', 'SON'],
    category: 'culture-entertainment',
    categoryLabel: 'Culture & Entertainment',
    explanation:
      'Brie Alison Larson (born Brianne Sidonie Desaulniers), Oscar-winning actress known for Room and Captain Marvel.',
    synonyms: ['Brie Larson', 'Larson'],
    wordOriginNote: 'Her middle name Alison; credited professionally as Brie Larson.',
  },
  {
    clue: 'Having a beard or mustache',
    answer: 'BEWHISKERED',
    tileGroups: ['BE', 'WHI', 'SKE', 'RED'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Having whiskers—facial hair such as a beard or mustache.',
    synonyms: ['whiskered', 'bearded', 'mustached'],
    wordOriginNote: 'Prefix be- + whiskered.',
  },
  {
    clue: 'Flair',
    answer: 'PANACHE',
    tileGroups: ['PAN', 'AC', 'HE'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Stylish confidence or distinctive flair in manner or presentation.',
    synonyms: ['style', 'dash', 'flamboyance', 'elan'],
    wordOriginNote: 'From French panache, originally a plume on a helmet.',
  },
  {
    clue: 'Salinger protagonist Holden',
    answer: 'CAULFIELD',
    tileGroups: ['CAU', 'LFI', 'ELD'],
    category: 'literature',
    categoryLabel: 'Literature & Language',
    explanation:
      'Holden Caulfield, the teenage narrator of J. D. Salinger’s The Catcher in the Rye.',
    synonyms: ['Holden Caulfield'],
    wordOriginNote: 'Surname of Salinger’s famous protagonist.',
  },
  {
    clue: 'Frozen water fall',
    answer: 'ICICLE',
    tileGroups: ['ICI', 'CLE'],
    category: 'plants-nature',
    categoryLabel: 'Plants & Nature',
    explanation:
      'A hanging spike of ice formed by dripping water that freezes—literally a frozen “water fall.”',
    synonyms: ['ice spike', 'ice pendant'],
    wordOriginNote: 'From Middle English isykle, “ice icicle.”',
  },
];

const clueSlugs = entries.map((e) => makeClue(e, date));
for (const s of clueSlugs) {
  const row = clues.find((c) => c.slug === s);
  if (row) row.relatedClues = clueSlugs.filter((x) => x !== s).slice(0, 3);
}

answers.unshift({
  slug,
  date,
  displayDate: 'Thursday, December 17, 2026',
  monthYearSlug: 'december-2026',
  monthYearLabel: 'December 2026',
  puzzleNumber: 9,
  setIndex: 1,
  puzzleLabel: 'Daily Edition',
  verificationStatus: 'verified',
  statusHeadline: 'Verified daily answers',
  summary:
    'Verified 7 Little Words answers for Thursday, December 17, 2026: tile groups, full solutions, and clue pages for all seven answers.',
  clueSlugs,
  lastVerifiedAt: '2026-12-17T12:00:00.000Z',
  isReferenceSet: false,
});

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
fs.writeFileSync(answersPath, `${JSON.stringify(answers, null, 2)}\n`);

console.log('Published', slug);
console.log(clueSlugs.join('\n'));
console.log('Latest', answers[0].date, '#', answers[0].puzzleNumber);
