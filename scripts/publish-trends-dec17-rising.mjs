import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cluesPath = path.join(root, 'data', 'clues.json');
const clues = JSON.parse(fs.readFileSync(cluesPath, 'utf8'));

let nextId =
  Math.max(
    0,
    ...clues.map((c) => parseInt(String(c.id).replace(/\D/g, ''), 10) || 0)
  ) + 1;

const slug = 'fighting-for-a-cause-7-little-words';
const related = [
  'uproar-7-little-words',
  'waterproof-covering-7-little-words',
  'excessively-harsh-7-little-words',
  'stupefyingly-7-little-words',
];

if (!clues.some((c) => c.slug === slug)) {
  clues.push({
    id: `clue-${String(nextId++).padStart(3, '0')}`,
    slug,
    clue: 'Fighting for a cause',
    answer: 'CRUSADING',
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'Actively campaigning or advocating for a belief or cause—figurative fighting, not necessarily combat. In 7 Little Words, “fighting for a cause” is CRUSADING (9 letters).',
    tileGroups: ['CRUS', 'AD', 'ING'],
    synonyms: ['advocating', 'campaigning', 'championing'],
    wordOriginNote:
      'From crusade + -ing; now figurative for a zealous campaign.',
    verificationStatus: 'verified',
    sourcePuzzleDate: '2026-12-16',
    relatedClues: related,
    featured: true,
    addedDate: '2026-12-17',
    indexable: true,
    ambiguityLevel: 'single',
    alternateAnswers: [],
  });
  console.log('added', slug);
} else {
  console.log('exists', slug);
}

const rising = [
  'cleave-7-little-words',
  'excessively-harsh-7-little-words',
  'uproar-7-little-words',
  'stupefyingly-7-little-words',
  'wikipedia-entry-criterion-7-little-words',
  'grant-leave-7-little-words',
  'waterproof-covering-7-little-words',
  'fertilized-egg-7-little-words',
  slug,
];

for (const s of rising) {
  const row = clues.find((c) => c.slug === s);
  if (row) {
    row.featured = true;
    row.addedDate = '2026-12-17';
    console.log('featured', s);
  }
}

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
console.log('done, clues', clues.length);
