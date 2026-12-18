/**
 * Publishes December 18, 2026 daily sheet.
 * Run: node scripts/publish-dec-18-2026.mjs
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

const date = '2026-12-18';
const slug = 'december-18-2026';

if (answers.some((a) => a.slug === slug || a.date === date)) {
  console.log('already exists', slug);
  process.exit(0);
}

const entries = [
  {
    clue: 'Moving a broken-down car',
    answer: 'TOWING',
    tileGroups: ['TO', 'WING'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'Pulling a disabled vehicle with another vehicle or truck—the usual help for a broken-down car.',
    synonyms: ['hauling', 'dragging', 'tugging'],
    wordOriginNote: 'From tow + -ing; Old English togian, “to pull.”',
  },
  {
    clue: 'The A in PGA',
    answer: 'ASSOCIATION',
    tileGroups: ['ASSO', 'CIAT', 'ION'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'PGA stands for Professional Golfers’ Association, so the A expands to ASSOCIATION.',
    synonyms: ['organization', 'society', 'affiliation'],
    wordOriginNote: 'From associate + -ion; Latin associare, “to join.”',
  },
  {
    clue: 'Absurd',
    answer: 'NONSENSICAL',
    tileGroups: ['NONS', 'ENS', 'ICAL'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Making no sense; ridiculous or absurd.',
    synonyms: ['absurd', 'ridiculous', 'senseless', 'foolish'],
    wordOriginNote: 'From nonsense + -ical.',
  },
  {
    clue: 'Polite terms',
    answer: 'EUPHEMISMS',
    tileGroups: ['EUP', 'HEMI', 'SMS'],
    category: 'literature',
    categoryLabel: 'Literature & Language',
    explanation:
      'Mild or indirect words used in place of blunt or harsh ones—classic “polite terms.”',
    synonyms: ['polite expressions', 'softened terms', 'circumlocutions'],
    wordOriginNote: 'From Greek euphemismos, “use of auspicious words.”',
  },
  {
    clue: 'The largest ray',
    answer: 'MANTA',
    tileGroups: ['MA', 'NTA'],
    category: 'animals-wildlife',
    categoryLabel: 'Animals & Wildlife',
    explanation:
      'Manta rays are the largest ray species, with wingspans that can exceed 7 meters.',
    synonyms: ['manta ray', 'devil ray'],
    wordOriginNote: 'Spanish manta, “blanket,” for the ray’s broad shape.',
  },
  {
    clue: 'Soft rock',
    answer: 'SOAPSTONE',
    tileGroups: ['SO', 'APS', 'TONE'],
    category: 'science-knowledge',
    categoryLabel: 'Science & Knowledge',
    explanation:
      'A soft metamorphic rock rich in talc; it feels soapy and is easy to carve.',
    synonyms: ['steatite', 'talc rock'],
    wordOriginNote: 'Soap + stone, from its slippery feel.',
  },
  {
    clue: 'Melodramatic display',
    answer: 'HISTRIONICS',
    tileGroups: ['HIST', 'RI', 'ON', 'ICS'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Overly theatrical, exaggerated emotional behavior meant to draw attention.',
    synonyms: ['theatrics', 'drama', 'melodrama'],
    wordOriginNote: 'From Latin histrio, “actor.”',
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
  displayDate: 'Friday, December 18, 2026',
  monthYearSlug: 'december-2026',
  monthYearLabel: 'December 2026',
  puzzleNumber: 10,
  setIndex: 1,
  puzzleLabel: 'Daily Edition',
  verificationStatus: 'verified',
  statusHeadline: 'Verified daily answers',
  summary:
    'Verified 7 Little Words answers for Friday, December 18, 2026: tile groups, full solutions, and clue pages for all seven answers.',
  clueSlugs,
  lastVerifiedAt: '2026-12-18T12:00:00.000Z',
  isReferenceSet: false,
});

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
fs.writeFileSync(answersPath, `${JSON.stringify(answers, null, 2)}\n`);

console.log('Published', slug);
console.log(clueSlugs.join('\n'));
console.log('Latest', answers[0].date, '#', answers[0].puzzleNumber);
