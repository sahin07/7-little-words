export interface SynonymEntry {
  word: string;
  partOfSpeech: string;
  definition: string;
  synonyms: string[];
  clueExamples: string[];
}

export const SYNONYM_DICTIONARY: SynonymEntry[] = [
  {
    word: 'dishonest',
    partOfSpeech: 'adjective',
    definition: 'Intending to mislead, conceal the truth, or act without candor.',
    synonyms: ['untruthful', 'deceitful', 'deceptive', 'insincere', 'fraudulent', 'duplicitous', 'mendacious'],
    clueExamples: ['Untruthful', 'Not forthright', 'Inclined to deceive'],
  },
  {
    word: 'upheaval',
    partOfSpeech: 'noun',
    definition: 'A sudden, forceful change or major disruption in circumstances or routine.',
    synonyms: ['disruption', 'turmoil', 'shakeup', 'shift', 'convulsion', 'cataclysm', 'reversal'],
    clueExamples: ['Sudden change in life', 'Major disruption', 'Dramatic shakeup'],
  },
  {
    word: 'panache',
    partOfSpeech: 'noun',
    definition: 'Historically a decorative plume on a helmet; now also flair or confident style.',
    synonyms: ['plume', 'crest', 'tuft', 'flair', 'verve', 'swagger', 'dash'],
    clueExamples: ['Helmet plume', 'Flamboyant confidence', 'Ornamental feather tuft'],
  },
  {
    word: 'tranquil',
    partOfSpeech: 'adjective',
    definition: 'Free from agitation, disturbance, or restless noise; composed and serene.',
    synonyms: ['calm', 'peaceful', 'serene', 'placid', 'still', 'quiet', 'unruffled'],
    clueExamples: ['Calm and peaceful', 'Free from disturbance', 'Serenely still'],
  },
  {
    word: 'ephemeral',
    partOfSpeech: 'adjective',
    definition: 'Lasting for a remarkably short span of time before fading away.',
    synonyms: ['fleeting', 'brief', 'transient', 'short-lived', 'momentary', 'passing', 'evanescent'],
    clueExamples: ['Lasting only briefly', 'Here today, gone tomorrow', 'Short-lived'],
  },
  {
    word: 'strait',
    partOfSpeech: 'noun',
    definition: 'A narrow navigable waterway connecting two larger seas or bodies of water.',
    synonyms: ['channel', 'passage', 'narrows', 'sound', 'inlet', 'waterway'],
    clueExamples: ['Turkish strait', 'Narrow sea passage', 'Connecting waterway'],
  },
  {
    word: 'succulent',
    partOfSpeech: 'noun',
    definition: 'A plant adapted to store moisture inside thick stems, leaves, or roots.',
    synonyms: ['xerophyte', 'cactus', 'aloe', 'agave', 'sedum'],
    clueExamples: ['Plant with low water needs', 'Moisture-storing flora', 'Desert-adapted plant'],
  },
  {
    word: 'catalyst',
    partOfSpeech: 'noun',
    definition: 'Something that accelerates a chemical reaction or triggers significant change.',
    synonyms: ['spark', 'trigger', 'agent', 'accelerator', 'impetus', 'stimulus'],
    clueExamples: ['Chemical speed booster', 'Agent of change', 'Reaction accelerator'],
  },
  {
    word: 'parable',
    partOfSpeech: 'noun',
    definition: 'A concise illustrative story crafted to convey a moral or practical lesson.',
    synonyms: ['fable', 'allegory', 'lesson', 'apologue', 'tale'],
    clueExamples: ['Brief moral story', 'Illustrative tale', 'Allegorical lesson'],
  },
  {
    word: 'plateau',
    partOfSpeech: 'noun',
    definition: 'An elevated expanse of relatively flat terrain rising sharply above lower ground.',
    synonyms: ['mesa', 'tableland', 'highland', 'upland', 'flatland'],
    clueExamples: ['High flat landform', 'Elevated plain', 'Level highland'],
  },
];

export function searchSynonyms(query: string): SynonymEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return SYNONYM_DICTIONARY;
  return SYNONYM_DICTIONARY.filter(
    (entry) =>
      entry.word.toLowerCase().includes(q) ||
      entry.definition.toLowerCase().includes(q) ||
      entry.synonyms.some((syn) => syn.toLowerCase().includes(q)) ||
      entry.clueExamples.some((ex) => ex.toLowerCase().includes(q))
  );
}
