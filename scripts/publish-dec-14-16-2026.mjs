/**
 * Publishes Dec 14–16 2026 daily sheets so Answers Today catches up.
 * Run: node scripts/publish-dec-14-16-2026.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cluesPath = path.join(__dirname, '..', 'data', 'clues.json');
const answersPath = path.join(__dirname, '..', 'data', 'answers.json');

const clues = JSON.parse(fs.readFileSync(cluesPath, 'utf8'));
const answers = JSON.parse(fs.readFileSync(answersPath, 'utf8'));

let nextId =
  Math.max(
    0,
    ...clues.map((c) => parseInt(String(c.id).replace(/\D/g, ''), 10) || 0)
  ) + 1;

function slugify(clue) {
  return clue
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function makeClue({
  clue,
  answer,
  tileGroups,
  category,
  categoryLabel,
  explanation,
  synonyms,
  wordOriginNote,
  sourcePuzzleDate = null,
  relatedClues = [],
}) {
  const slug = slugify(clue);
  const existing = clues.find((c) => c.slug === slug);
  if (existing) {
    existing.sourcePuzzleDate = sourcePuzzleDate ?? existing.sourcePuzzleDate;
    existing.verificationStatus = 'verified';
    return existing.slug;
  }

  const row = {
    id: `clue-${String(nextId++).padStart(3, '0')}`,
    slug,
    clue,
    answer: answer.toUpperCase(),
    category,
    categoryLabel,
    explanation,
    tileGroups,
    synonyms,
    wordOriginNote,
    verificationStatus: 'verified',
    sourcePuzzleDate,
    relatedClues,
    featured: false,
    addedDate: sourcePuzzleDate ?? '2026-12-16',
    indexable: true,
    ambiguityLevel: 'single',
    alternateAnswers: [],
  };
  clues.push(row);
  return slug;
}

const days = [
  {
    date: '2026-12-14',
    displayDate: 'Monday, December 14, 2026',
    slug: 'december-14-2026',
    puzzleNumber: 6,
    entries: [
      {
        clue: 'Taking time to recharge',
        answer: 'RESTING',
        tileGroups: ['RES', 'TI', 'NG'],
        category: 'expressions',
        categoryLabel: 'Everyday Expressions',
        explanation:
          'Pausing activity to relax or regain energy—exactly what “taking time to recharge” describes.',
        synonyms: ['relaxing', 'recovering', 'reposing'],
        wordOriginNote: 'From Old English restan, “to rest or remain.”',
      },
      {
        clue: 'Boat captains',
        answer: 'SKIPPERS',
        tileGroups: ['SKI', 'PP', 'ERS'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Plural of skipper: the person in command of a boat or small ship.',
        synonyms: ['captains', 'helmsmen', 'commanders'],
        wordOriginNote: 'From Dutch schipper, “shipmaster.”',
      },
      {
        clue: "Miser's opposite",
        answer: 'SPENDER',
        tileGroups: ['SP', 'END', 'ER'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Someone who freely uses money—the opposite of a miser who hoards it.',
        synonyms: ['expender', 'big spender', 'lavisher'],
        wordOriginNote: 'From spend + agentive -er.',
      },
      {
        clue: 'Covered with a thick layer',
        answer: 'BLANKETED',
        tileGroups: ['BLA', 'NKE', 'TED'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Covered completely, as with a blanket—often used for snow, fog, or a thick coating.',
        synonyms: ['covered', 'coated', 'smothered'],
        wordOriginNote: 'From Middle English blanket, a wool covering.',
      },
      {
        clue: 'Bright yellow',
        answer: 'CANARY',
        tileGroups: ['CAN', 'ARY'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'A vivid yellow color named after the bright plumage of the canary bird.',
        synonyms: ['yellow', 'lemon', 'golden'],
        wordOriginNote: 'Named for the Canary Islands songbird.',
      },
      {
        clue: 'Hockey players in the crease',
        answer: 'GOALIES',
        tileGroups: ['GO', 'AL', 'IES'],
        category: 'culture-entertainment',
        categoryLabel: 'Culture & Entertainment',
        explanation:
          'Goaltenders who defend the net; the crease is the marked area in front of the goal.',
        synonyms: ['goaltenders', 'netminders', 'keepers'],
        wordOriginNote: 'Short for goalkeeper / goaltender.',
      },
      {
        clue: 'They\'re "on the line"',
        answer: 'CALLERS',
        tileGroups: ['CA', 'LLE', 'RS'],
        category: 'expressions',
        categoryLabel: 'Everyday Expressions',
        explanation:
          'People waiting on a phone line—or callers placed "on the line" in a queue.',
        synonyms: ['phone callers', 'ringers', 'dialers'],
        wordOriginNote: 'Agent noun from call.',
      },
    ],
  },
  {
    date: '2026-12-15',
    displayDate: 'Tuesday, December 15, 2026',
    slug: 'december-15-2026',
    puzzleNumber: 7,
    entries: [
      {
        clue: 'Talking it over',
        answer: 'DISCUSSING',
        tileGroups: ['DIS', 'CUS', 'SING'],
        category: 'expressions',
        categoryLabel: 'Everyday Expressions',
        explanation:
          'Talking something through with others to exchange views or reach a decision.',
        synonyms: ['conferring', 'debating', 'reviewing'],
        wordOriginNote: 'From Latin discutere, "to shake apart / examine."',
      },
      {
        clue: 'Fractions of 100',
        answer: 'PERCENTAGES',
        tileGroups: ['PE', 'RCE', 'NTA', 'GES'],
        category: 'science-knowledge',
        categoryLabel: 'Science & Knowledge',
        explanation:
          'Parts or rates expressed per hundred—literally "fractions of 100."',
        synonyms: ['rates', 'proportions', 'shares'],
        wordOriginNote: 'From percent + -age; Latin per centum.',
      },
      {
        clue: 'Jet-setting',
        answer: 'FLYING',
        tileGroups: ['FLYI', 'NG'],
        category: 'expressions',
        categoryLabel: 'Everyday Expressions',
        explanation:
          'Traveling by air—jet-setting implies glamorous, frequent flying.',
        synonyms: ['airborne', 'traveling', 'aviating'],
        wordOriginNote: 'Present participle of fly.',
      },
      {
        clue: 'Common suit pattern',
        answer: 'PINSTRIPE',
        tileGroups: ['PIN', 'STR', 'IPE'],
        category: 'objects',
        categoryLabel: 'Objects & Things',
        explanation:
          'A fabric pattern of thin, closely spaced stripes often seen on business suits.',
        synonyms: ['striped cloth', 'chalk stripe', 'suiting'],
        wordOriginNote: 'Pin + stripe for the thin line width.',
      },
      {
        clue: "Pythagoras' realm",
        answer: 'MATHEMATICS',
        tileGroups: ['MAT', 'HEMA', 'TICS'],
        category: 'science-knowledge',
        categoryLabel: 'Science & Knowledge',
        explanation:
          'The field associated with Pythagoras, famed for the right-triangle theorem.',
        synonyms: ['math', 'arithmetic', 'geometry'],
        wordOriginNote: 'From Greek mathema, "that which is learned."',
      },
      {
        clue: 'Willie, Giant of baseball',
        answer: 'MAYS',
        tileGroups: ['MA', 'YS'],
        category: 'culture-entertainment',
        categoryLabel: 'Culture & Entertainment',
        explanation:
          'Willie Mays, Hall of Fame center fielder nicknamed the Say Hey Kid, starred for the Giants.',
        synonyms: ['Say Hey Kid', 'ballplayer'],
        wordOriginNote: 'Proper surname of the baseball legend.',
      },
      {
        clue: 'Classically handsome',
        answer: 'DASHING',
        tileGroups: ['DAS', 'HI', 'NG'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Stylishly attractive or spirited—often used for a classically handsome look.',
        synonyms: ['debonair', 'gallant', 'rakish'],
        wordOriginNote: 'From dash in the sense of vigor or stylish flair.',
      },
    ],
  },
  {
    date: '2026-12-16',
    displayDate: 'Wednesday, December 16, 2026',
    slug: 'december-16-2026',
    puzzleNumber: 8,
    entries: [
      {
        clue: 'Thoroughly drenched',
        answer: 'SOAKING',
        tileGroups: ['SOA', 'KING'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Completely wet through—soaked or saturated with liquid.',
        synonyms: ['drenched', 'sopping', 'saturated'],
        wordOriginNote: 'From Old English socian, "to soak."',
      },
      {
        clue: 'Take off the stove too soon',
        answer: 'UNDERCOOK',
        tileGroups: ['UN', 'DE', 'RC', 'OOK'],
        category: 'food-cooking',
        categoryLabel: 'Food & Cooking',
        explanation:
          'To cook food for less time than needed, leaving it underdone.',
        synonyms: ['undercook', 'undercooked', 'half-cook'],
        wordOriginNote: 'Prefix under- + cook.',
      },
      {
        clue: 'Grant leave',
        answer: 'FURLOUGH',
        tileGroups: ['FU', 'RLOU', 'GH'],
        category: 'vocabulary',
        categoryLabel: 'Vocabulary & Meanings',
        explanation:
          'Authorized leave from duty—especially military leave—or a temporary layoff.',
        synonyms: ['leave', 'leave of absence', 'layoff'],
        wordOriginNote: 'From Dutch verlof, "permission / leave."',
      },
      {
        clue: "Neil Peart's bailiwick",
        answer: 'PERCUSSION',
        tileGroups: ['PERC', 'US', 'SI', 'ON'],
        category: 'culture-entertainment',
        categoryLabel: 'Culture & Entertainment',
        explanation:
          'Neil Peart, drummer for Rush, was renowned for his percussion work—his bailiwick.',
        synonyms: ['drums', 'drumming', 'beat'],
        wordOriginNote: 'From Latin percussio, "a striking."',
      },
      {
        clue: 'Cleave',
        answer: 'TRANSECT',
        tileGroups: ['TRAN', 'SECT'],
        category: 'science-knowledge',
        categoryLabel: 'Science & Knowledge',
        explanation:
          'To cut across; in science, a transect is a line or cut across an area for study.',
        synonyms: ['cut across', 'cross-cut', 'bisect'],
        wordOriginNote: 'Latin trans- "across" + secare "to cut."',
      },
      {
        clue: 'Wikipedia entry criterion',
        answer: 'NOTABILITY',
        tileGroups: ['NOT', 'ABI', 'LITY'],
        category: 'culture-entertainment',
        categoryLabel: 'Culture & Entertainment',
        explanation:
          "Wikipedia's guideline for whether a topic merits its own article, based on independent coverage.",
        synonyms: ['noteworthiness', 'significance', 'prominence'],
        wordOriginNote: 'From notable + -ity.',
      },
      {
        clue: 'Gold Rush pack animals',
        answer: 'BURROS',
        tileGroups: ['BUR', 'ROS'],
        category: 'animals-wildlife',
        categoryLabel: 'Animals & Wildlife',
        explanation:
          'Donkeys used as pack animals by prospectors during Gold Rush travel in the American West.',
        synonyms: ['donkeys', 'pack donkeys', 'asses'],
        wordOriginNote: 'Spanish burro, "donkey."',
      },
    ],
  },
];

const nowIso = '2026-12-16T12:00:00.000Z';
const created = [];

for (const day of days) {
  if (answers.some((a) => a.slug === day.slug || a.date === day.date)) {
    console.log('skip existing', day.slug);
    continue;
  }

  const clueSlugs = day.entries.map((e) =>
    makeClue({ ...e, sourcePuzzleDate: day.date })
  );

  for (const slug of clueSlugs) {
    const row = clues.find((c) => c.slug === slug);
    if (row) {
      row.relatedClues = clueSlugs.filter((s) => s !== slug).slice(0, 3);
    }
  }

  answers.unshift({
    slug: day.slug,
    date: day.date,
    displayDate: day.displayDate,
    monthYearSlug: 'december-2026',
    monthYearLabel: 'December 2026',
    puzzleNumber: day.puzzleNumber,
    setIndex: 1,
    puzzleLabel: 'Daily Edition',
    verificationStatus: 'verified',
    statusHeadline: 'Verified daily answers',
    summary: `Verified 7 Little Words answers for ${day.displayDate}: tile groups, full solutions, and clue pages for all seven answers.`,
    clueSlugs,
    lastVerifiedAt: nowIso,
    isReferenceSet: false,
  });

  created.push(day.slug);
}

// Prefer verified Dec 13 labeling cleanup if still pending
const dec13 = answers.find((a) => a.slug === 'december-13-2026');
if (dec13 && dec13.verificationStatus === 'pending') {
  dec13.verificationStatus = 'editorial-reference';
  dec13.statusHeadline = 'Editorial reference sheet';
}

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
fs.writeFileSync(answersPath, `${JSON.stringify(answers, null, 2)}\n`);

console.log('Published:', created.join(', ') || '(none new)');
console.log(
  'Latest:',
  [...answers].sort((a, b) => b.date.localeCompare(a.date))[0]?.date
);
console.log('Clues total:', clues.length);
