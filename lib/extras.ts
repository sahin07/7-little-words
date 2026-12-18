import extrasData from '@/data/extras.json';

export type ExtraGameId =
  | 'monkey-wrench'
  | 'hootle'
  | 'red-herring'
  | 'tiny-little-crosswords';

export type ExtraGroupKind = 'category' | 'pattern' | 'decoy';

export interface ExtraGroup {
  title: string;
  kind: ExtraGroupKind;
  answers: string[];
}

export interface ExtraWordNote {
  answer: string;
  note: string;
}

export interface ExtraCrosswordEntry {
  number: number;
  direction: 'across' | 'down';
  answer: string;
}

export interface ExtraCrossword {
  rows: number;
  cols: number;
  grid: Array<Array<string | null>>;
  entries: ExtraCrosswordEntry[];
}

export interface ExtraPuzzleRecord {
  game: ExtraGameId;
  slug: string;
  date: string;
  displayDate: string;
  verificationStatus: 'verified' | 'pending' | 'editorial-reference';
  summary: string;
  lastVerifiedAt: string | null;
  groups?: ExtraGroup[];
  answer?: string;
  theme?: string;
  words?: string[];
  crossword?: ExtraCrossword;
  notes: ExtraWordNote[];
}

export interface ExtraGameMeta {
  id: ExtraGameId;
  name: string;
  shortName: string;
  path: string;
  tagline: string;
  description: string;
  howToPlay: string;
}

export const EXTRA_GAMES: ExtraGameMeta[] = [
  {
    id: 'monkey-wrench',
    name: 'Monkey Wrench',
    shortName: 'Monkey Wrench',
    path: '/7-little-words-monkey-wrench-answers',
    tagline: 'Hex-grid categories and word pairs',
    description:
      'Daily Monkey Wrench answers grouped by category, including pattern clues such as words that come before Key.',
    howToPlay:
      'Trace adjacent hex tiles to spell every answer. Most groups share a theme; some, like “— Key,” share a pairing instead.',
  },
  {
    id: 'hootle',
    name: 'Hootle',
    shortName: 'Hootle',
    path: '/7-little-words-hootle-answers',
    tagline: 'One five-letter daily word',
    description:
      'Today’s Hootle answer, letter count, and a short meaning for the hidden five-letter word.',
    howToPlay:
      'Guess the hidden five-letter word. Each guess marks letters that are correct, present, or absent.',
  },
  {
    id: 'red-herring',
    name: 'Red Herring',
    shortName: 'Red Herring',
    path: '/7-little-words-red-herring-answers',
    tagline: 'Three groups plus four decoys',
    description:
      'Daily Red Herring answers with the three solved categories and the four leftover decoy words.',
    howToPlay:
      'Sort sixteen words into three hidden groups of four. Four leftover words are the red herrings and belong to no group.',
  },
  {
    id: 'tiny-little-crosswords',
    name: 'Tiny Little Crosswords',
    shortName: 'Tiny Crosswords',
    path: '/7-little-words-tiny-little-crosswords-answers',
    tagline: 'One theme, one mini grid',
    description:
      'Daily Tiny Little Crosswords theme, solved grid, and Across/Down answers.',
    howToPlay:
      'Fill a small crossword from one shared theme and a bank of letters. Every entry has to fit that single clue.',
  },
];

export const EXTRAS_HUB_PATH = '/7-little-words-bonus-answers';

const extras = extrasData as ExtraPuzzleRecord[];

export function getExtraGame(id: string): ExtraGameMeta | undefined {
  return EXTRA_GAMES.find((game) => game.id === id);
}

export function getAllExtraPuzzles(): ExtraPuzzleRecord[] {
  return [...extras].sort((a, b) => b.date.localeCompare(a.date));
}

export function getExtraPuzzlesForGame(game: ExtraGameId): ExtraPuzzleRecord[] {
  return getAllExtraPuzzles().filter((puzzle) => puzzle.game === game);
}

export function getLatestExtraPuzzle(
  game: ExtraGameId
): ExtraPuzzleRecord | undefined {
  return getExtraPuzzlesForGame(game)[0];
}

export function getExtraPuzzle(
  game: ExtraGameId,
  slug: string
): ExtraPuzzleRecord | undefined {
  return extras.find((puzzle) => puzzle.game === game && puzzle.slug === slug);
}

export function getLatestExtrasByGame(): Array<{
  game: ExtraGameMeta;
  puzzle: ExtraPuzzleRecord;
}> {
  return EXTRA_GAMES.map((game) => {
    const puzzle = getLatestExtraPuzzle(game.id);
    return puzzle ? { game, puzzle } : null;
  }).filter(
    (row): row is { game: ExtraGameMeta; puzzle: ExtraPuzzleRecord } =>
      Boolean(row)
  );
}

export function getLatestExtrasDate(): string | null {
  return getAllExtraPuzzles()[0]?.date ?? null;
}

export function getAdjacentExtraPuzzles(
  game: ExtraGameId,
  slug: string
): {
  previous: ExtraPuzzleRecord | null;
  next: ExtraPuzzleRecord | null;
} {
  const sorted = getExtraPuzzlesForGame(game);
  const idx = sorted.findIndex((puzzle) => puzzle.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    next: idx > 0 ? sorted[idx - 1] : null,
    previous: idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
}

export function extraDatePath(game: ExtraGameMeta, slug: string): string {
  return `${game.path}/${slug}`;
}

export function slashDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return `${month}/${day}/${year}`;
}

export function letterCount(answer: string): number {
  return answer.replace(/\s+/g, '').length;
}
