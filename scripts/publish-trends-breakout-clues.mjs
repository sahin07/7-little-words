/**
 * Publish Google Trends breakout 7 Little Words clue pages + feature related daily clues.
 * Run: node scripts/publish-trends-breakout-clues.mjs
 */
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

function slugify(clue) {
  const base = clue
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  // Match Google Trends query shape: "{clue} 7 little words"
  return base.endsWith('-7-little-words') ? base : `${base}-7-little-words`;
}

function upsertClue(entry) {
  const slug = slugify(entry.clue);
  const existing = clues.find((c) => c.slug === slug);
  if (existing) {
    existing.featured = true;
    existing.verificationStatus = 'verified';
    existing.sourcePuzzleDate =
      entry.sourcePuzzleDate ?? existing.sourcePuzzleDate;
    existing.addedDate = entry.addedDate ?? existing.addedDate;
    if (entry.tileGroups) existing.tileGroups = entry.tileGroups;
    if (entry.explanation) existing.explanation = entry.explanation;
    console.log('featured existing', slug);
    return slug;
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
    sourcePuzzleDate: entry.sourcePuzzleDate,
    relatedClues: entry.relatedClues ?? [],
    featured: true,
    addedDate: entry.addedDate,
    indexable: true,
    ambiguityLevel: 'single',
    alternateAnswers: [],
  });
  console.log('added', slug, entry.answer);
  return slug;
}

const featureExisting = [
  'fractions-of-100',
  'cleave',
  'grant-leave',
  'wikipedia-entry-criterion',
  'neil-pearts-bailiwick',
  'thoroughly-drenched',
  'take-off-the-stove-too-soon',
];

for (const slug of featureExisting) {
  const row = clues.find((c) => c.slug === slug);
  if (row) {
    row.featured = true;
    console.log('featured', slug);
  }
}

const breakout = [
  {
    clue: 'Excessively harsh',
    answer: 'DRACONIAN',
    tileGroups: ['DR', 'ACO', 'NI', 'AN'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'Extremely severe or harsh—named after Draco, the Athenian lawmaker whose code was famously strict. In 7 Little Words, “excessively harsh” points to DRACONIAN (9 letters).',
    synonyms: ['severe', 'harsh', 'punitive', 'strict'],
    wordOriginNote: 'From Draco + -ian; Draco drafted Athens’ severe early law code.',
    sourcePuzzleDate: '2026-12-16',
    addedDate: '2026-12-16',
  },
  {
    clue: 'Uproar',
    answer: 'HULLABALOO',
    tileGroups: ['HU', 'LL', 'AB', 'ALOO'],
    category: 'expressions',
    categoryLabel: 'Everyday Expressions',
    explanation:
      'A loud commotion or noisy fuss. In 7 Little Words, “uproar” is HULLABALOO (10 letters)—a playful word for chaotic noise.',
    synonyms: ['commotion', 'racket', 'hubbub', 'tumult'],
    wordOriginNote: 'Imitative English formation for noisy disturbance.',
    sourcePuzzleDate: '2026-12-16',
    addedDate: '2026-12-16',
  },
  {
    clue: 'Stupefyingly',
    answer: 'NUMBINGLY',
    tileGroups: ['NU', 'MBI', 'NG', 'LY'],
    category: 'vocabulary',
    categoryLabel: 'Vocabulary & Meanings',
    explanation:
      'In a way that stuns or dulls the senses—so intense it leaves you numb. In 7 Little Words, “stupefyingly” answers as NUMBINGLY (9 letters).',
    synonyms: ['stunningly', 'dully', 'stupefyingly', 'shockingly'],
    wordOriginNote: 'From numb + -ing + -ly.',
    sourcePuzzleDate: '2026-12-16',
    addedDate: '2026-12-16',
  },
  {
    clue: 'Waterproof covering',
    answer: 'TARPAULIN',
    tileGroups: ['TARP', 'AU', 'LIN'],
    category: 'objects',
    categoryLabel: 'Objects & Things',
    explanation:
      'A waterproof sheet used to cover and protect gear or cargo. In 7 Little Words, “waterproof covering” is TARPAULIN (9 letters).',
    synonyms: ['tarp', 'cover', 'canvas sheet'],
    wordOriginNote: 'From tar + palling (covering); historically tarred canvas.',
    sourcePuzzleDate: '2026-12-16',
    addedDate: '2026-12-16',
  },
  {
    clue: 'Fertilized egg',
    answer: 'ZYGOTE',
    tileGroups: ['ZY', 'GO', 'TE'],
    category: 'science-knowledge',
    categoryLabel: 'Science & Knowledge',
    explanation:
      'The cell formed when egg and sperm unite. In 7 Little Words, “fertilized egg” is ZYGOTE (6 letters).',
    synonyms: ['fertilized ovum', 'embryo cell'],
    wordOriginNote: 'From Greek zygotos, “yoked together.”',
    sourcePuzzleDate: '2026-12-16',
    addedDate: '2026-12-16',
  },
  {
    clue: 'Feldspar mineral',
    answer: 'LABRADORITE',
    tileGroups: ['LAB', 'RAD', 'ORI', 'TE'],
    category: 'science-knowledge',
    categoryLabel: 'Science & Knowledge',
    explanation:
      'Labradorite is a plagioclase feldspar mineral known for labradorescence—iridescent blue-green flashes. In 7 Little Words, “feldspar mineral” answers as LABRADORITE (11 letters).',
    synonyms: ['plagioclase', 'iridescent feldspar'],
    wordOriginNote: 'Named for Labrador, Canada, where it was first described.',
    sourcePuzzleDate: '2026-12-15',
    addedDate: '2026-12-16',
  },
];

const newSlugs = breakout.map((e) => upsertClue(e));

// Cross-link breakout set
for (const slug of newSlugs) {
  const row = clues.find((c) => c.slug === slug);
  if (row) {
    row.relatedClues = newSlugs.filter((s) => s !== slug).slice(0, 4);
  }
}

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
console.log('clues total', clues.length);
console.log('featured', clues.filter((c) => c.featured).length);
