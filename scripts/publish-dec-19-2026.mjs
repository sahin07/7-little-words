/**
 * Publishes December 19, 2026 daily sheet.
 * Run: node scripts/publish-dec-19-2026.mjs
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
    .replace(/['’"“”]/g, '')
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
    existing.tileGroups = entry.tileGroups;
    existing.answer = entry.answer.toUpperCase();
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

const date = '2026-12-19';
const slug = 'december-19-2026';

if (answers.some((a) => a.slug === slug || a.date === date)) {
  console.log('already exists', slug);
  process.exit(0);
}

const entries = [
  {
    clue: 'In the bag',
    answer: 'GUARANTEED',
    tileGroups: ['GUA', 'RAN', 'TEED'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'Certain or assured—what people mean when they say a result is “in the bag.”',
    synonyms: ['assured', 'certain', 'secured', 'promised'],
    wordOriginNote: 'From guarantee + -ed; Old French garantie, “a warrant.”',
  },
  {
    clue: 'Get-up-and-go',
    answer: 'GUMPTION',
    tileGroups: ['GUM', 'PT', 'ION'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Initiative, resourcefulness, and spirited drive—the everyday sense of get-up-and-go.',
    synonyms: ['initiative', 'drive', 'spunk', 'enterprise'],
    wordOriginNote: 'Originally Scots dialect for common sense; later “initiative.”',
  },
  {
    clue: 'Acme',
    answer: 'PINNACLE',
    tileGroups: ['PIN', 'NA', 'CLE'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'The highest point or peak—another word for acme.',
    synonyms: ['peak', 'summit', 'apex', 'acme'],
    wordOriginNote: 'From Late Latin pinnaculum, “peak” or “gable.”',
  },
  {
    clue: 'Brings to the table',
    answer: 'CONTRIBUTES',
    tileGroups: ['CON', 'TR', 'IBU', 'TES'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'Adds something useful, such as skill, money, or ideas—what someone “brings to the table.”',
    synonyms: ['adds', 'provides', 'donates', 'gives'],
    wordOriginNote: 'From Latin contribuere, “to bring together.”',
  },
  {
    clue: 'Convincing',
    answer: 'COGENT',
    tileGroups: ['COG', 'ENT'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Clear, logical, and persuasive—an argument that is convincing.',
    synonyms: ['convincing', 'persuasive', 'compelling', 'sound'],
    wordOriginNote: 'From Latin cogere, “to compel.”',
  },
  {
    clue: 'What a glacier leaves behind',
    answer: 'MORAINE',
    tileGroups: ['MOR', 'AI', 'NE'],
    category: 'science-knowledge',
    categoryLabel: 'Science & Knowledge',
    explanation:
      'A ridge or mound of rock, gravel, and soil that a glacier carries and deposits as it moves or melts.',
    synonyms: ['glacial ridge', 'till ridge', 'debris ridge'],
    wordOriginNote: 'From French moraine, a Savoy dialect word for earth or debris.',
  },
  {
    clue: 'Friends, often with kin',
    answer: 'KITH',
    tileGroups: ['KI', 'TH'],
    category: 'literature',
    categoryLabel: 'Literature & Language',
    explanation:
      'Friends and acquaintances. The word survives mainly in the phrase “kith and kin,” meaning friends and family.',
    synonyms: ['friends', 'acquaintances', 'neighbors'],
    wordOriginNote: 'From Old English cyththu, “kinship” or “native land.”',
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
  displayDate: 'Saturday, December 19, 2026',
  monthYearSlug: 'december-2026',
  monthYearLabel: 'December 2026',
  puzzleNumber: 11,
  setIndex: 1,
  puzzleLabel: 'Daily Edition',
  verificationStatus: 'verified',
  statusHeadline: 'Verified daily answers',
  summary:
    'Verified 7 Little Words answers for Saturday, December 19, 2026: tile groups, full solutions, and clue pages for all seven answers.',
  clueSlugs,
  lastVerifiedAt: '2026-12-19T12:00:00.000Z',
  isReferenceSet: false,
});

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
fs.writeFileSync(answersPath, `${JSON.stringify(answers, null, 2)}\n`);

console.log('Published', slug);
console.log(clueSlugs.join('\n'));
console.log('Latest', answers[0].date, '#', answers[0].puzzleNumber);
