import {
  getAllClues,
  getAllDailyPuzzles,
  getCluesForPuzzle,
} from '@/lib/data';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export type PlayModeSlug =
  | '7-little-words'
  | '5-little-words'
  | '4-little-words'
  | 'mini-crosswords'
  | 'vocabulary-builder'
  | 'classroom-word-puzzles'
  | 'district-quiz';

export interface PlayModeMeta {
  slug: PlayModeSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  clueCountLabel: string;
  ctaLabel: string;
  accentBg: string;
  accentText: string;
  badgeText: string;
  iconKey:
    | 'grid7'
    | 'grid5'
    | 'grid4'
    | 'crossword'
    | 'vocab'
    | 'classroom'
    | 'district';
  previewTiles: string[];
}

export interface PlayableSet {
  puzzle: DailyPuzzleRecord;
  clues: ClueWithMeta[];
}

export interface CrosswordWord {
  id: string;
  number: number;
  direction: 'across' | 'down';
  row: number;
  col: number;
  answer: string;
  clue: string;
  clueSlug?: string;
}

export interface MiniCrosswordPuzzle {
  slug: string;
  title: string;
  subtitle: string;
  rows: number;
  cols: number;
  words: CrosswordWord[];
}

export const PLAY_MODES: PlayModeMeta[] = [
  {
    slug: '7-little-words',
    title: '7 Little Words',
    shortTitle: '7 Little Words',
    tagline: 'Classic 7-clue tile round',
    description:
      'Match seven clues with scrambled letter chunks across eleven daily and practice sheets.',
    clueCountLabel: '7 Clues · 11 Puzzles',
    ctaLabel: 'Play',
    accentBg: 'bg-[#103F2E]',
    accentText: 'text-[#F4C44E]',
    badgeText: 'CLASSIC',
    iconKey: 'grid7',
    previewTiles: ['7', 'WO', 'RDS'],
  },
  {
    slug: '5-little-words',
    title: '5 Little Words',
    shortTitle: '5 Little Words',
    tagline: 'Mid-length daily sprint',
    description:
      'A crisp five-clue word-tile game designed for quick coffee-break solving.',
    clueCountLabel: '5 Clues · 5 Puzzles',
    ctaLabel: 'Play',
    accentBg: 'bg-[#176B4D]',
    accentText: 'text-[#FFFDF7]',
    badgeText: 'QUICK',
    iconKey: 'grid5',
    previewTiles: ['5', 'CL', 'UES'],
  },
  {
    slug: '4-little-words',
    title: '4 Little Words',
    shortTitle: '4 Little Words',
    tagline: 'Bite-sized warm-up',
    description:
      'Four fast clues and a compact tile grid you can finish in under two minutes.',
    clueCountLabel: '4 Clues · 5 Puzzles',
    ctaLabel: 'Play',
    accentBg: 'bg-[#E6F4EC]',
    accentText: 'text-[#103F2E]',
    badgeText: 'FAST',
    iconKey: 'grid4',
    previewTiles: ['4', 'FA', 'ST'],
  },
  {
    slug: 'mini-crosswords',
    title: 'Mini Crosswords',
    shortTitle: 'Mini Crosswords',
    tagline: 'Compact intersecting grids',
    description:
      'Solve tight Across & Down mini crosswords built from real vocabulary and geography clues.',
    clueCountLabel: '10 Grids · Interactive',
    ctaLabel: 'Play',
    accentBg: 'bg-[#FCF3D4]',
    accentText: 'text-[#14201A]',
    badgeText: 'GRID',
    iconKey: 'crossword',
    previewTiles: ['A', 'X', 'D'],
  },
  {
    slug: 'vocabulary-builder',
    title: 'Vocabulary Builder',
    shortTitle: 'Vocabulary',
    tagline: 'Vocabulary word puzzles & meanings',
    description:
      'Play free vocabulary word puzzles across four practice packs—meanings, idioms, literature, and language roots with seven interactive clues each.',
    clueCountLabel: '7 Clues · 4 Packs',
    ctaLabel: 'Play',
    accentBg: 'bg-[#1D4E3B]',
    accentText: 'text-[#F4C44E]',
    badgeText: 'WORDS',
    iconKey: 'vocab',
    previewTiles: ['R', 'OO', 'TS'],
  },
  {
    slug: 'classroom-word-puzzles',
    title: 'For the Classroom',
    shortTitle: 'Classroom',
    tagline: 'Classroom word puzzles by subject',
    description:
      'Explore classroom word puzzles across Botany, Geography, Wildlife and Literature—seven interactive clues in each educational subject pack.',
    clueCountLabel: '4 Educational Packs',
    ctaLabel: 'Explore',
    accentBg: 'bg-[#F4C44E]',
    accentText: 'text-[#14201A]',
    badgeText: 'LEARN',
    iconKey: 'classroom',
    previewTiles: ['ED', 'U', '7'],
  },
  {
    slug: 'district-quiz',
    title: 'District Quiz',
    shortTitle: 'District Quiz',
    tagline: 'Match city districts to cities',
    description:
      'Play District Quiz online—match famous neighborhoods, historic quarters, and waterfront districts to their home cities across four geography rounds.',
    clueCountLabel: '7 Questions · 4 Rounds',
    ctaLabel: 'Play',
    accentBg: 'bg-[#143D30]',
    accentText: 'text-[#F4C44E]',
    badgeText: 'GEO QUIZ',
    iconKey: 'district',
    previewTiles: ['MAP', 'Q', 'GEO'],
  },
];

export function getPlayModeBySlug(slug: string): PlayModeMeta | undefined {
  return PLAY_MODES.find((m) => m.slug === slug);
}

function makeSliceSet(
  slug: string,
  puzzleLabel: string,
  displayDate: string,
  summary: string,
  clues: ClueWithMeta[]
): PlayableSet {
  return {
    puzzle: {
      slug,
      date: '2026-12-14',
      displayDate,
      monthYearSlug: 'december-2026',
      monthYearLabel: 'December 2026',
      puzzleLabel,
      verificationStatus: 'editorial-reference',
      statusHeadline: 'Curated practice sheet',
      summary,
      clueSlugs: clues.map((c) => c.slug),
      lastVerifiedAt: null,
      isReferenceSet: true,
    },
    clues,
  };
}

function buildChunkedSets(
  prefix: string,
  labelPrefix: string,
  perPuzzle: number,
  maxSets: number,
  source: ClueWithMeta[],
  summary: string
): PlayableSet[] {
  // Prefer single canonical indexable clues with clean lengths
  const pool = source.filter(
    (c) => c.indexable && c.tileGroups.length >= 2 && c.answer.length <= 13
  );
  const sets: PlayableSet[] = [];
  for (let i = 0; i < maxSets; i++) {
    const start = (i * perPuzzle) % pool.length;
    const picked: ClueWithMeta[] = [];
    for (let j = 0; j < perPuzzle && j < pool.length; j++) {
      const candidate = pool[(start + j) % pool.length];
      if (!picked.some((p) => p.slug === candidate.slug)) {
        picked.push(candidate);
      }
    }
    if (picked.length === perPuzzle) {
      sets.push(
        makeSliceSet(
          `${prefix}-${i + 1}`,
          `${labelPrefix} Set ${i + 1}`,
          `${labelPrefix} — Round ${i + 1}`,
          summary,
          picked
        )
      );
    }
  }
  return sets;
}

export function getPlayableSetsForMode(mode: PlayModeSlug): PlayableSet[] {
  if (mode === '7-little-words') {
    const baseSets: PlayableSet[] = getAllDailyPuzzles()
      .slice(0, 5)
      .map((puzzle) => ({
        puzzle,
        clues: getCluesForPuzzle(puzzle),
      }));

    const usedSlugs = new Set(
      baseSets.flatMap((set) => set.clues.map((c) => c.slug))
    );
    const unusedEligible = getAllClues().filter(
      (c) =>
        c.indexable &&
        !usedSlugs.has(c.slug) &&
        c.tileGroups.length >= 2 &&
        c.answer.length <= 13
    );

    // Round-robin interleave across categories so every extra sheet mixes themes
    const buckets = new Map<string, ClueWithMeta[]>();
    for (const clue of unusedEligible) {
      const list = buckets.get(clue.category) ?? [];
      list.push(clue);
      buckets.set(clue.category, list);
    }
    const categoryLists = Array.from(buckets.values());
    const mixedPool: ClueWithMeta[] = [];
    let round = 0;
    while (mixedPool.length < unusedEligible.length) {
      let added = false;
      for (const list of categoryLists) {
        if (round < list.length) {
          mixedPool.push(list[round]);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }

    const extraSets = buildChunkedSets(
      'seven-words-practice',
      '7 Little Words Practice',
      7,
      6,
      mixedPool,
      'An additional seven-clue practice sheet built from unique clues in our local database.'
    );

    return [...baseSets, ...extraSets];
  }

  const allClues = getAllClues();

  if (mode === '5-little-words') {
    // Rotate starting offset so 5-little-words feels distinct from 7-little-words
    const rotated = [...allClues.slice(12), ...allClues.slice(0, 12)];
    return buildChunkedSets(
      'five-words',
      '5 Little Words',
      5,
      5,
      rotated,
      'A five-clue sprint drawn from our curated word-puzzle database.'
    );
  }

  if (mode === '4-little-words') {
    const rotated = [...allClues.slice(28), ...allClues.slice(0, 28)];
    return buildChunkedSets(
      'four-words',
      '4 Little Words',
      4,
      5,
      rotated,
      'A bite-sized four-clue practice puzzle ideal for a fast warm-up.'
    );
  }

  if (mode === 'vocabulary-builder') {
    const packs: Array<{
      slug: string;
      label: string;
      title: string;
      cats: string[];
      summary: string;
    }> = [
      {
        slug: 'vocab-meanings',
        label: 'Meanings',
        title: 'Word Meanings Pack',
        cats: ['vocabulary'],
        summary:
          'Definitions, synonyms, and precise vocabulary meanings for everyday English.',
      },
      {
        slug: 'vocab-idioms',
        label: 'Idioms',
        title: 'Idioms & Expressions Pack',
        cats: ['expressions'],
        summary:
          'Idiomatic phrases and figurative expressions built from descriptive clues.',
      },
      {
        slug: 'vocab-literature',
        label: 'Literature',
        title: 'Literature & Language Pack',
        cats: ['literature'],
        summary:
          'Authors, poetic forms, and literary vocabulary for language practice.',
      },
      {
        slug: 'vocab-roots',
        label: 'Roots',
        title: 'Roots & Science Terms Pack',
        cats: ['science-knowledge', 'vocabulary'],
        summary:
          'Latin roots, scientific terms, and word-building vocabulary practice.',
      },
    ];

    return packs
      .map((pack) => {
        const picked = allClues
          .filter((c) => c.indexable && pack.cats.includes(c.category))
          .slice(0, 7);
        // If a theme pack is short, top up from the broader vocab pool
        if (picked.length < 7) {
          const filler = allClues.filter(
            (c) =>
              c.indexable &&
              ['vocabulary', 'expressions', 'literature', 'science-knowledge'].includes(
                c.category
              ) &&
              !picked.some((p) => p.slug === c.slug)
          );
          for (const clue of filler) {
            if (picked.length >= 7) break;
            picked.push(clue);
          }
        }
        return makeSliceSet(
          pack.slug,
          pack.label,
          pack.title,
          pack.summary,
          picked.slice(0, 7)
        );
      })
      .filter((set) => set.clues.length >= 4);
  }

  if (mode === 'classroom-word-puzzles') {
    const packs: Array<{
      slug: string;
      label: string;
      title: string;
      cats: string[];
      summary: string;
    }> = [
      {
        slug: 'classroom-nature',
        label: 'Botany',
        title: 'Botany & Nature Pack',
        cats: ['plants-nature'],
        summary:
          'Explore plant names, botanical terms, and nature-related vocabulary.',
      },
      {
        slug: 'classroom-geography',
        label: 'Geography',
        title: 'Geography Pack',
        cats: ['geography'],
        summary:
          'Practise words connected to places, geographical features, and the wider world.',
      },
      {
        slug: 'classroom-wildlife',
        label: 'Wildlife',
        title: 'Wildlife Pack',
        cats: ['animals-wildlife', 'science-knowledge'],
        summary:
          'Explore animal names, wildlife terminology, and nature-related concepts.',
      },
      {
        slug: 'classroom-literature',
        label: 'Literature',
        title: 'Literature Pack',
        cats: ['literature', 'objects', 'culture-entertainment'],
        summary:
          'Work with vocabulary connected to books, writing, poetry, and literary concepts.',
      },
    ];

    return packs
      .map((pack) => {
        const picked = allClues
          .filter((c) => c.indexable && pack.cats.includes(c.category))
          .slice(0, 7);
        return makeSliceSet(
          pack.slug,
          pack.label,
          pack.title,
          pack.summary,
          picked
        );
      })
      .filter((set) => set.clues.length >= 4);
  }

  return [];
}

// 10 handcrafted intersecting Mini Crosswords (verified 0-conflict waffle grids)
export const MINI_CROSSWORDS: MiniCrosswordPuzzle[] = [
  {
    slug: 'mini-1',
    title: 'Mini Crossword 1',
    subtitle: 'Nature, Stage & Landforms',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'FJORD',
        clue: 'Narrow ocean inlet between cliffs',
        clueSlug: 'narrow-ocean-inlet',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'OPERA',
        clue: 'Dramatic musical stage work',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'ARENA',
        clue: 'Enclosed sports or concert venue',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'FLORA',
        clue: 'Plant life of a region',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'OBESE',
        clue: 'Very overweight',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'DRAMA',
        clue: 'Serious play or tense story',
      },
    ],
  },
  {
    slug: 'mini-2',
    title: 'Mini Crossword 2',
    subtitle: 'Trees, Rivers & Everyday Words',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'LARCH',
        clue: 'Deciduous pine relative',
        clueSlug: 'deciduous-pine-relative',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'FAVOR',
        clue: 'Kind act or helpful gesture',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'SORTS',
        clue: 'Arranges by category or kind',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'LIFTS',
        clue: 'Raises upward',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'RIVER',
        clue: 'Large flowing freshwater stream',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'HORNS',
        clue: 'Brass band instruments',
      },
    ],
  },
  {
    slug: 'mini-3',
    title: 'Mini Crossword 3',
    subtitle: 'Vocabulary & Study Grid',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'BLASE',
        clue: 'Unimpressed from overexposure',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'AROMA',
        clue: 'Pleasant scent or fragrance',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'NOTES',
        clue: 'Brief written reminders',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'BRAIN',
        clue: 'Organ for solving puzzles',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'ABOUT',
        clue: 'Approximately or concerning',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'EXAMS',
        clue: 'Formal school tests',
      },
    ],
  },
  {
    slug: 'mini-4',
    title: 'Mini Crossword 4',
    subtitle: 'Oak Trees, Glowing Coals & Space',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'ACORN',
        clue: 'Nut that grows into an oak tree',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'EMBER',
        clue: 'Glowing piece of fading firewood',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'TITLE',
        clue: 'Name of a book or film',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'ALERT',
        clue: 'Watchful and ready to respond',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'ORBIT',
        clue: 'Curved path around a planet or star',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'NERVE',
        clue: 'Fiber carrying signals to the brain',
      },
    ],
  },
  {
    slug: 'mini-5',
    title: 'Mini Crossword 5',
    subtitle: 'Coastlines, Breakfast & Gardens',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'BEACH',
        clue: 'Sandy shoreline by the sea',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'CHILD',
        clue: 'Young person',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'NOISE',
        clue: 'Unwanted or loud sound',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'BACON',
        clue: 'Crispy cured breakfast strips',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'ALIBI',
        clue: 'Proof of being elsewhere',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'HEDGE',
        clue: 'Trimmed row of garden shrubs',
      },
    ],
  },
  {
    slug: 'mini-6',
    title: 'Mini Crossword 6',
    subtitle: 'Weather, Kitchen Herbs & Writing',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'CLOUD',
        clue: 'Floating mass of sky vapor',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'BASIL',
        clue: 'Fragrant green herb used in pesto',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'ESSAY',
        clue: 'Short piece of analytical writing',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'CABLE',
        clue: 'Thick insulated wire or cord',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'OASIS',
        clue: 'Fertile water spot in a desert',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'DELAY',
        clue: 'Postpone to a later time',
      },
    ],
  },
  {
    slug: 'mini-7',
    title: 'Mini Crossword 7',
    subtitle: 'Wildlife, Fields & Sweet Treats',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'EAGLE',
        clue: 'Soaring bird of prey',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'REACT',
        clue: 'Respond to an event or stimulus',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'HONEY',
        clue: 'Golden syrup made by bees',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'EARTH',
        clue: 'Our home planet',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'GRAIN',
        clue: 'Wheat, oats, or barley kernel',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'ENTRY',
        clue: 'Doorway or contest submission',
      },
    ],
  },
  {
    slug: 'mini-8',
    title: 'Mini Crossword 8',
    subtitle: 'Music, Stories & Morning Hours',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'FLUTE',
        clue: 'Slender woodwind played sideways',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'BADGE',
        clue: 'Pinned emblem of rank or merit',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'EARLY',
        clue: 'Ahead of the usual time',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'FABLE',
        clue: 'Brief moral story',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'UNDER',
        clue: 'Directly beneath',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'ENEMY',
        clue: 'Rival or hostile opponent',
      },
    ],
  },
  {
    slug: 'mini-9',
    title: 'Mini Crossword 9',
    subtitle: 'Trees, Wonder & Harmony',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'MAPLE',
        clue: 'Tree tapped for sweet pancake syrup',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'GRAND',
        clue: 'Impressive in size or style',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'CLEAR',
        clue: 'Easy to see through or understand',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'MAGIC',
        clue: 'Art of stage illusions',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'PEACE',
        clue: 'State of calm without conflict',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'ELDER',
        clue: 'Older respected member',
      },
    ],
  },
  {
    slug: 'mini-10',
    title: 'Mini Crossword 10',
    subtitle: 'Keyboards, Kitchens & Open Seas',
    rows: 5,
    cols: 5,
    words: [
      {
        id: '1a',
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'PIANO',
        clue: '88-key stringed instrument',
      },
      {
        id: '4a',
        number: 4,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'NURSE',
        clue: 'Trained hospital caregiver',
      },
      {
        id: '5a',
        number: 5,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'LINEN',
        clue: 'Lightweight fabric woven from flax',
      },
      {
        id: '1d',
        number: 1,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'PANEL',
        clue: 'Group of speakers or flat wall section',
      },
      {
        id: '2d',
        number: 2,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'APRON',
        clue: 'Protective tie-on cooking garment',
      },
      {
        id: '3d',
        number: 3,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'OCEAN',
        clue: 'Vast body of salt water',
      },
    ],
  },
];

export interface DistrictQuestion {
  id: string;
  district: string;
  prompt: string;
  hint: string;
  answer: string;
  options: string[];
  fact: string;
}

export interface DistrictQuizRound {
  slug: string;
  title: string;
  subtitle: string;
  questions: DistrictQuestion[];
}

export const DISTRICT_QUIZ_ROUNDS: DistrictQuizRound[] = [
  {
    slug: 'district-round-1',
    title: 'Famous City Districts',
    subtitle: 'Match iconic global neighborhoods to their home city',
    questions: [
      {
        id: 'dq-1-1',
        district: 'Shibuya',
        prompt: 'Which major city is home to the bustling Shibuya district?',
        hint: 'Famous for its scramble pedestrian crossing in Japan.',
        answer: 'Tokyo',
        options: ['Tokyo', 'Seoul', 'Osaka', 'Bangkok'],
        fact: 'Shibuya is one of Tokyo’s 23 special wards and a global hub for fashion, nightlife, and transit.',
      },
      {
        id: 'dq-1-2',
        district: 'Montmartre',
        prompt: 'In which city does the hilltop district of Montmartre sit?',
        hint: 'Home to the white-domed Sacré-Cœur Basilica in France.',
        answer: 'Paris',
        options: ['Lyon', 'Paris', 'Brussels', 'Geneva'],
        fact: 'Montmartre sits in Paris’s 18th arrondissement and was long celebrated for its painters’ studios.',
      },
      {
        id: 'dq-1-3',
        district: 'Trastevere',
        prompt: 'Which historic capital includes the riverside district of Trastevere?',
        hint: 'Its name literally means "beyond the Tiber."',
        answer: 'Rome',
        options: ['Milan', 'Florence', 'Rome', 'Naples'],
        fact: 'Tucked across the Tiber River in Rome, Trastevere is known for cobblestone lanes and medieval churches.',
      },
      {
        id: 'dq-1-4',
        district: 'Kreuzberg',
        prompt: 'Which European capital features the creative district of Kreuzberg?',
        hint: 'Once bordered the Berlin Wall on the west side.',
        answer: 'Berlin',
        options: ['Vienna', 'Munich', 'Berlin', 'Hamburg'],
        fact: 'Kreuzberg merges with Friedrichshain to form one of Berlin’s most vibrant cultural boroughs.',
      },
      {
        id: 'dq-1-5',
        district: 'Kowloon',
        prompt: 'Which harbor metropolis contains the peninsula district of Kowloon?',
        hint: 'Directly across Victoria Harbour from a famous island.',
        answer: 'Hong Kong',
        options: ['Singapore', 'Taipei', 'Hong Kong', 'Macau'],
        fact: 'Kowloon sits on the mainland peninsula across Victoria Harbour from Hong Kong Island.',
      },
      {
        id: 'dq-1-6',
        district: 'Beacon Hill',
        prompt: 'Which U.S. city is known for the gas-lit streets of Beacon Hill?',
        hint: 'Home to the gold-domed Massachusetts State House.',
        answer: 'Boston',
        options: ['Philadelphia', 'Boston', 'Baltimore', 'Providence'],
        fact: 'Beacon Hill preserves 19th-century Federal-style brick rowhouses right beside Boston Common.',
      },
      {
        id: 'dq-1-7',
        district: 'Alfama',
        prompt: 'Which coastal capital boasts the hillside district of Alfama?',
        hint: 'Look for historic yellow trams climbing steep streets in Portugal.',
        answer: 'Lisbon',
        options: ['Porto', 'Lisbon', 'Seville', 'Valencia'],
        fact: 'Alfama is Lisbon’s oldest district and survived the major earthquake of 1755 largely intact.',
      },
    ],
  },
  {
    slug: 'district-round-2',
    title: 'Civic & Business Districts',
    subtitle: 'Seats of government, finance, and skyline icons',
    questions: [
      {
        id: 'dq-2-1',
        district: 'Westminster',
        prompt: 'Which city contains the parliamentary district of Westminster?',
        hint: 'Home to Big Ben and Buckingham Palace.',
        answer: 'London',
        options: ['Dublin', 'Edinburgh', 'London', 'Cardiff'],
        fact: 'The City of Westminster is the central London borough where the UK Parliament convenes.',
      },
      {
        id: 'dq-2-2',
        district: 'Manhattan',
        prompt: 'Which metropolis includes the island borough of Manhattan?',
        hint: 'Between the Hudson River and the East River.',
        answer: 'New York City',
        options: ['Chicago', 'New York City', 'Seattle', 'Miami'],
        fact: 'Manhattan is the most densely populated of New York City’s five boroughs.',
      },
      {
        id: 'dq-2-3',
        district: 'Gangnam',
        prompt: 'In which capital city is the Gangnam district located?',
        hint: 'Its name means "south of the Han River" in South Korea.',
        answer: 'Seoul',
        options: ['Busan', 'Tokyo', 'Seoul', 'Taipei'],
        fact: 'Gangnam-gu is a major commercial and entertainment district in southern Seoul.',
      },
      {
        id: 'dq-2-4',
        district: 'Sultanahmet',
        prompt: 'Which transcontinental city holds the historic Sultanahmet district?',
        hint: 'Site of Hagia Sophia and the Blue Mosque.',
        answer: 'Istanbul',
        options: ['Ankara', 'Cairo', 'Athens', 'Istanbul'],
        fact: 'Sultanahmet anchors Istanbul’s historic peninsula beside the Bosporus strait.',
      },
      {
        id: 'dq-2-5',
        district: 'Chiyoda',
        prompt: 'Which capital’s central ward of Chiyoda contains its Imperial Palace?',
        hint: 'Also includes Tokyo Station and the National Diet.',
        answer: 'Tokyo',
        options: ['Kyoto', 'Tokyo', 'Beijing', 'Hanoi'],
        fact: 'Chiyoda forms the political heart of Tokyo around the moated grounds of the Imperial Palace.',
      },
      {
        id: 'dq-2-6',
        district: 'Pudong',
        prompt: 'Which Chinese city’s skyline rises in the Pudong district?',
        hint: 'Sits east of the Huangpu River across from the Bund.',
        answer: 'Shanghai',
        options: ['Beijing', 'Shenzhen', 'Shanghai', 'Guangzhou'],
        fact: 'Pudong transformed from farmland into Shanghai’s soaring financial center starting in the 1990s.',
      },
      {
        id: 'dq-2-7',
        district: 'Bandra',
        prompt: 'Which Indian coastal city is home to the Bandra district?',
        hint: 'Connected to Worli by an iconic cable-stayed sea link.',
        answer: 'Mumbai',
        options: ['Delhi', 'Mumbai', 'Chennai', 'Kolkata'],
        fact: 'Known as the "Queen of the Suburbs," Bandra sits along the Arabian Sea in western Mumbai.',
      },
    ],
  },
  {
    slug: 'district-round-3',
    title: 'Historic Quarters',
    subtitle: 'Old towns, arts enclaves, and heritage streets',
    questions: [
      {
        id: 'dq-3-1',
        district: 'French Quarter',
        prompt: 'Which southern U.S. city is centered around the French Quarter?',
        hint: 'Known for wrought-iron balconies and jazz along the Mississippi.',
        answer: 'New Orleans',
        options: ['Charleston', 'Savannah', 'New Orleans', 'Memphis'],
        fact: 'Also called the Vieux Carré, the French Quarter is the oldest neighborhood in New Orleans.',
      },
      {
        id: 'dq-3-2',
        district: 'Gamla Stan',
        prompt: 'Which Nordic capital’s medieval center is called Gamla Stan?',
        hint: 'Built across small islands where Lake Mälaren meets the Baltic.',
        answer: 'Stockholm',
        options: ['Oslo', 'Copenhagen', 'Helsinki', 'Stockholm'],
        fact: 'Gamla Stan dates back to the 13th century and houses Stockholm’s Royal Palace.',
      },
      {
        id: 'dq-3-3',
        district: 'Plaka',
        prompt: 'Which ancient capital features the hillside Plaka district?',
        hint: 'Curves right beneath the north slope of the Acropolis.',
        answer: 'Athens',
        options: ['Rome', 'Athens', 'Sofia', 'Valletta'],
        fact: 'Plaka is Athens’ oldest continuously inhabited quarter, lined with neoclassical buildings.',
      },
      {
        id: 'dq-3-4',
        district: 'Jordaan',
        prompt: 'Which canal city includes the leafy Jordaan neighborhood?',
        hint: 'Located just west of the historic Canal Ring in the Netherlands.',
        answer: 'Amsterdam',
        options: ['Rotterdam', 'Bruges', 'Amsterdam', 'Utrecht'],
        fact: 'Originally built for artisans and immigrants in the 1600s, the Jordaan is now a beloved Amsterdam quarter.',
      },
      {
        id: 'dq-3-5',
        district: 'Palermo',
        prompt: 'Which South American capital boasts the sprawling Palermo barrio?',
        hint: 'Do not confuse it with the Sicilian city—it is in Argentina.',
        answer: 'Buenos Aires',
        options: ['Santiago', 'Montevideo', 'Buenos Aires', 'Bogotá'],
        fact: 'Palermo is the largest neighborhood in Buenos Aires, home to parks, cafes, and street art.',
      },
      {
        id: 'dq-3-6',
        district: 'Coyoacán',
        prompt: 'In which capital is the colonial borough of Coyoacán?',
        hint: 'Site of Frida Kahlo’s famous Blue House (Casa Azul).',
        answer: 'Mexico City',
        options: ['Guadalajara', 'Mexico City', 'Madrid', 'Lima'],
        fact: 'Once an independent village, Coyoacán is now a historic southern borough of Mexico City.',
      },
      {
        id: 'dq-3-7',
        district: 'Barranco',
        prompt: 'Which Pacific coastal capital includes the cliffside Barranco district?',
        hint: 'Famous for its Bridge of Sighs overlooking the ocean in Peru.',
        answer: 'Lima',
        options: ['Quito', 'Lima', 'Caracas', 'Panama City'],
        fact: 'Barranco is Lima’s bohemian seaside district, celebrated for murals and Pacific sunsets.',
      },
    ],
  },
  {
    slug: 'district-round-4',
    title: 'Arts, Markets & Waterfronts',
    subtitle: 'Colorful districts shaped by design, trade, and tradition',
    questions: [
      {
        id: 'dq-4-1',
        district: 'Wynwood',
        prompt: 'Which Florida city is famed for the mural-covered Wynwood district?',
        hint: 'Just north of Downtown across from Biscayne Bay.',
        answer: 'Miami',
        options: ['Tampa', 'Orlando', 'Miami', 'Jacksonville'],
        fact: 'Former warehouses in Wynwood were turned into one of the largest open-air street-art galleries in Miami.',
      },
      {
        id: 'dq-4-2',
        district: 'Gaslamp Quarter',
        prompt: 'Which California city anchors downtown around the Gaslamp Quarter?',
        hint: 'Borders Petco Park near the Pacific coast.',
        answer: 'San Diego',
        options: ['San Francisco', 'San Diego', 'Los Angeles', 'Santa Barbara'],
        fact: 'The Gaslamp Quarter preserves Victorian-era architecture across 16 blocks of downtown San Diego.',
      },
      {
        id: 'dq-4-3',
        district: 'Le Marais',
        prompt: 'Which city contains the historic Right Bank district of Le Marais?',
        hint: 'Includes Place des Vosges across the 3rd and 4th arrondissements.',
        answer: 'Paris',
        options: ['Paris', 'Marseille', 'Nice', 'Montreal'],
        fact: 'Its name means "the marsh," recalling the drained wetlands that became one of Paris’s oldest quarters.',
      },
      {
        id: 'dq-4-4',
        district: 'Docklands',
        prompt: 'Which Australian city features the waterfront precinct of Docklands?',
        hint: 'Sits immediately west of the Yarra River CBD in Victoria.',
        answer: 'Melbourne',
        options: ['Sydney', 'Brisbane', 'Perth', 'Melbourne'],
        fact: 'Melbourne’s Docklands turned former shipping wharves into parks, offices, and a stadium district.',
      },
      {
        id: 'dq-4-5',
        district: 'Orchard Road',
        prompt: 'Which island city-state is famous for the Orchard Road shopping district?',
        hint: 'Named after 19th-century nutmeg and pepper plantations.',
        answer: 'Singapore',
        options: ['Kuala Lumpur', 'Singapore', 'Jakarta', 'Manila'],
        fact: 'Orchard Road is Singapore’s flagship boulevard lined with malls, gardens, and hotels.',
      },
      {
        id: 'dq-4-6',
        district: 'Gion',
        prompt: 'Which Japanese city preserves the traditional wooden district of Gion?',
        hint: 'Known for historic teahouses and Hanamikoji Street.',
        answer: 'Kyoto',
        options: ['Tokyo', 'Nagoya', 'Kyoto', 'Sapporo'],
        fact: 'Gion grew around Yasaka Shrine in Kyoto and remains famous for machiya townhouses.',
      },
      {
        id: 'dq-4-7',
        district: 'Gràcia',
        prompt: 'Which Catalan city includes the village-like district of Gràcia?',
        hint: 'Borders the upper end of Passeig de Gràcia and Park Güell.',
        answer: 'Barcelona',
        options: ['Madrid', 'Barcelona', 'Bilbao', 'Malaga'],
        fact: 'Once a separate town, Gràcia retains intimate sunlit plazas within modern Barcelona.',
      },
    ],
  },
];
