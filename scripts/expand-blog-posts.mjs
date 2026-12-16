/**
 * Expands thin guide/blog posts into indexable long-form articles.
 * Single collection file: data/guides.json (array of GuideRecord objects).
 * Run: node scripts/expand-blog-posts.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, '..', 'data', 'guides.json');
const posts = JSON.parse(fs.readFileSync(file, 'utf8'));

const PUBLISHED = '2025-11-01';
const UPDATED = '2026-03-16';

/** @type {Record<string, Partial<any>>} */
const expansions = {
  'how-to-play-7-little-words': {
    description:
      'A complete beginner guide to 7 Little Words: how seven clues, letter-group tiles, and exact letter counts work together, plus a calm solving workflow you can reuse every day.',
    excerpt:
      'Learn the board layout, tile rules, letter-count cues, and a step-by-step routine for assembling all seven answers without guesswork.',
    keyTakeaways: [
      'Every tile is used exactly once across the seven answers.',
      'Letter counts beside clues are hard constraints, not suggestions.',
      'Solve your most certain words first so the remaining bank shrinks.',
      'Say leftover chunks aloud when only one or two clues remain.',
    ],
    faqs: [
      {
        question: 'How many tiles are in a typical 7 Little Words puzzle?',
        answer:
          'Most rounds use about twenty letter groups (usually two to four letters each). Every group is used exactly once across the seven solutions.',
      },
      {
        question: 'Do answers cross like a crossword?',
        answer:
          'No. Answers do not intersect. The constraint is the shared tile bank: placing one word permanently removes those tiles from every other clue.',
      },
      {
        question: 'What should beginners do first?',
        answer:
          'Read all seven clues before touching a tile, note each letter count, then lock in the one or two answers you know with confidence.',
      },
    ],
    sections: [
      {
        heading: 'What 7 Little Words is (and is not)',
        paragraphs: [
          '7 Little Words is a daily-style vocabulary puzzle built around seven short clues and a shared bank of multi-letter tiles. Your job is to rebuild each answer by combining those tiles in the right order. It rewards synonym sense, word endings, and calm deduction more than speed typing.',
          'It is not a crossword grid. Answers do not share letters with neighbors. The structure comes entirely from the tile bank: every chunk is used once, so each correct placement simplifies every clue that remains. That single rule is what makes early certainty so powerful.',
          'It is also not a free-form anagram scramble of single letters. Tiles arrive as meaningful chunks—often syllables or common stems—so you are reassembling language units rather than inventing spellings from scratch.',
        ],
      },
      {
        heading: 'How the board is organized',
        paragraphs: [
          'A standard round shows seven clue rows, each with an exact letter count, plus a scrambled bank of letter groups beneath or beside them. Counts are usually in the 4–11 letter range. Longer answers often hide the rarest tiles and are worth scanning early even if you do not solve them first.',
          'Because tiles are shared, the board is a closed system. If a nine-letter geography answer consumes ARCH, IPE, and LAGO, those groups cannot also rescue a leftover vocabulary clue. Thinking in “remaining inventory” prevents stubborn misplacements later.',
        ],
        list: [
          'Clue text = meaning target (synonym, definition, or short phrase).',
          'Letter count = length constraint you must match exactly.',
          'Tile bank = the only letters available for all seven answers.',
          'Solved word = locked tiles removed from the shared pool.',
        ],
      },
      {
        heading: 'Step-by-step solving sequence for beginners',
        paragraphs: [
          'A repeatable workflow keeps early mistakes rare and makes the endgame readable. Use the same order every time until it becomes automatic.',
        ],
        list: [
          'Read every clue once without touching tiles so themes and easy synonyms stand out.',
          'Underline or note the letter count beside each clue before testing combinations.',
          'Mark distinctive prefixes, suffixes, and clusters such as UN-, DIS-, -TION, -MENT, or Q/J/Z/X tiles.',
          'Place your one or two most certain answers first to shrink the bank.',
          'Re-scan remaining clues with the reduced inventory; new fits often appear immediately.',
          'For the final clue or two, speak leftover chunks aloud in different orders to hear the word.',
        ],
      },
      {
        heading: 'Reading clue phrasing without overthinking',
        paragraphs: [
          'Most clues point to a synonym or concise definition rather than a riddle. Match part of speech carefully: plural clues want plural answers, past-tense prompts want past-tense verbs, and descriptive phrases often want adjectives or nouns.',
          'Watch for category tells. Geography clues may hint at straits, ranges, or island chains. Nature clues lean on plant names or weather terms. Literary clues may want character names, devices, or classic titles. Category recognition cuts the search space before you touch a tile.',
        ],
      },
      {
        heading: 'Working the remaining tiles cleanly',
        paragraphs: [
          'When only one or two clues remain, guessing randomly usually wastes time. Sort leftover chunks by starting consonants, vowel centers, and common endings. Try seams that sound like English syllables: BOS-PO-RUS, UP-HEA-VAL, or TRAN-QUIL often click when spoken.',
          'If two candidate orders both look plausible, re-check the clue’s grammar and letter count. One option almost always fails the count or the part of speech. Trust the constraints before inventing obscure spellings.',
        ],
      },
      {
        heading: 'Common beginner mistakes to avoid',
        paragraphs: [
          'The most frequent early errors are committing a near-synonym that uses the wrong tiles, ignoring plural or tense cues, and burning rare tiles on an uncertain long word. Slow down on rare letters—Q, J, Z, X, and odd pairs like FJ often belong to only one answer on the board.',
          'Another trap is solving in isolation: building a nice-looking word that leaves impossible leftovers. After each placement, glance at what remains. If the leftover bank cannot reasonably spell any remaining clue, undo and try again.',
        ],
      },
      {
        heading: 'Practice habits that build speed',
        paragraphs: [
          'Short, regular practice beats occasional marathon sessions. After a round, note one root, ending, or theme you missed—straits, bird names, Greek prefixes, or writing tools. Over a few weeks those mental lists turn obscure clues into fast locks.',
          'When you want help without spoiling the whole board, look up a single stubborn clue in a clue finder, then finish the rest yourself. Learning the meaning and tile break of one hard word teaches more than revealing every answer at once.',
        ],
      },
    ],
  },

  'how-to-solve-7-little-words': {
    description:
      'Seven practical strategies for tough 7 Little Words clues: grammar matching, rare-letter hunting, suffix anchors, roots, theme clustering, leftover-bank logic, and disciplined endgame checks.',
    excerpt:
      'Break stalled boards with part-of-speech matching, rare tiles, Greek/Latin roots, and leftover-inventory logic that keeps every placement honest.',
    keyTakeaways: [
      'Match plural, tense, and part of speech before testing tiles.',
      'Solve the clue that owns the rarest letter group first.',
      'Use endings like -TION, -MENT, and -ABLE as anchors on long words.',
      'If leftovers cannot spell any remaining clue, undo the last guess.',
    ],
    faqs: [
      {
        question: 'What should I do when I am completely stuck?',
        answer:
          'Re-read grammar cues, isolate any rare tiles still free, Shuffle or re-order leftover chunks aloud, then test only candidates that fit both meaning and exact letter count.',
      },
      {
        question: 'Why do rare letters matter so much?',
        answer:
          'Tiles with Q, J, Z, X, or unusual pairs rarely fit more than one answer. Placing that clue early removes ambiguity from the rest of the bank.',
      },
      {
        question: 'Are roots really useful in daily puzzles?',
        answer:
          'Yes. Editors recycle vivid, spellable words with clear roots—ASTRO-, CHRON-, BARO-, HYDRO-, and common negation prefixes appear often enough to repay study.',
      },
    ],
    sections: [
      {
        heading: 'Match the exact grammatical form',
        paragraphs: [
          'Before you hunt synonyms, decide what shape the answer must take. Plural clues take plural answers. Past-tense clues take past-tense verbs. Adverbial clues often end in -LY. Descriptive phrases usually want adjectives or concrete nouns.',
          'This check eliminates distracting tiles immediately. If a clue implies a plural -S and your favorite candidate is singular, stop. Grammar is a free constraint—use it before rare roots or fancy guesses.',
        ],
      },
      {
        heading: 'Hunt for rare letter combinations',
        paragraphs: [
          'Scan the bank for Q, J, Z, X, and odd pairings such as FJ (as in FJORD) or NQ (as in TRANQUIL). Those tiles almost never belong to two different answers on the same board.',
          'Solve the clue that must own the rarest group first. Freeing everyday vowels and common stems afterward makes the middle of the puzzle much easier.',
        ],
      },
      {
        heading: 'Anchor long words by endings and beginnings',
        paragraphs: [
          'Nine- to eleven-letter answers often announce themselves through endings: -ENT, -AL, -ER, -AGE, -TION, -MENT, -ABLE. Pair those endings with a plausible prefix or root from the bank.',
          'Example pattern: an eleven-letter geography clue like “island chain” plus ARCH- and -AGO in the bank strongly suggests ARCHIPELAGO. You did not memorize a list of islands—you recognized structure.',
        ],
        list: [
          'Prefix cues: DIS-, UN-, RE-, PRE-, ANTI- (negation or repetition).',
          'Scientific roots: BARO- (pressure), ASTRO- (star), CHRON- (time), HYDRO- (water).',
          'Literary forms: surnames and devices when clues name stories, poems, or techniques.',
        ],
      },
      {
        heading: 'Cluster clues by theme before forcing tiles',
        paragraphs: [
          'Many rounds quietly share a subject flavor—plants, waterways, music, or travel. If two clues already point to nature, a third vague clue may also. Theme clustering reduces synonym sprawl.',
          'Keep a short mental shelf of high-yield clusters: straits and channels, drought-tolerant plants, classical instruments, Dickens characters, cycling gear, and Greek/Latin scientific roots. Reviewing past answers by theme builds that shelf faster than rote word lists.',
        ],
      },
      {
        heading: 'Use leftover-bank logic as a truth check',
        paragraphs: [
          'After every placement, ask whether the remaining tiles can still form legal words for the remaining clues. If not, your last “clever” answer is wrong even if it looked thematic.',
          'This inventory check is the closest thing the format has to crossword crossings. Treat leftovers as evidence, not as a problem to force later.',
        ],
      },
      {
        heading: 'Endgame: speak the chunks, then verify',
        paragraphs: [
          'With one or two clues left, say the leftover groups aloud in rotating order. Spoken syllables reveal seams that silent staring misses. Then verify letter count and clue grammar one last time before locking.',
          'If you use a hint tool or clue finder, use it for a single stuck entry and finish the rest yourself. The learning comes from seeing how the tiles break, not from clearing the whole board instantly.',
        ],
      },
      {
        heading: 'A short practice plan for stubborn clues',
        paragraphs: [
          'Spend two minutes on grammar and rare tiles, three minutes on anchors and themes, then two minutes on spoken leftovers. If still stuck, look up one clue’s meaning, note the tile break, and restart a fresh practice round tomorrow with the same routine.',
          'Consistency matters more than heroics. Seven calm strategies used every day beat one brilliant guess on a lucky afternoon.',
        ],
      },
    ],
  },

  'understanding-vocabulary-patterns': {
    description:
      'Learn the recurring roots, categories, and clue themes that show up across 7 Little Words and related tile puzzles—so obscure prompts become familiar patterns instead of one-off mysteries.',
    excerpt:
      'Build mental lists of straits, plants, literary forms, and Greek/Latin roots that turn repeated puzzle themes into fast, confident solves.',
    keyTakeaways: [
      'Editors prefer vivid, spellable words with clear definitions.',
      'Subject clusters repeat more than random vocabulary does.',
      'Greek and Latin roots unlock scientific and academic clues.',
      'Reviewing past answers by theme beats memorizing isolated strings.',
    ],
    faqs: [
      {
        question: 'Which categories appear most often?',
        answer:
          'Geography, plants and nature, animals, everyday objects, literature/culture, and descriptive vocabulary show up repeatedly because they offer clear definitions and distinctive spellings.',
      },
      {
        question: 'How do I study patterns without spoiling today’s puzzle?',
        answer:
          'Browse archived clue pages or category packs after you finish, and jot one root or theme per day. Keep today’s board untouched until you have attempted it yourself.',
      },
      {
        question: 'Are proper nouns fair game?',
        answer:
          'Yes—place names, literary characters, and well-known terms appear often. Letter counts and tile seams still have to fit exactly.',
      },
    ],
    sections: [
      {
        heading: 'Why categories repeat across word puzzles',
        paragraphs: [
          'Puzzle editors need words with vivid definitions and unmistakable spellings. Straits, classical instruments, botanical species, and literary devices meet that bar. Grouping clues by subject makes reviewing past answers far more useful than memorizing isolated strings.',
          'Once you expect recurrence, a “hard” clue feels less random. You are not hunting the whole dictionary—you are checking a short shelf of high-yield domains.',
        ],
      },
      {
        heading: 'High-yield subject clusters to know',
        paragraphs: [
          'Start with four domains that repay curious readers quickly, then expand as you meet new packs.',
        ],
        list: [
          'Geography: straits, channels, ranges, islands, deserts, and capital-adjacent terms.',
          'Nature and botany: drought-tolerant plants, tree types, weather verbs, and habitat words.',
          'Literature and culture: character surnames, poetic devices, music terms, and classic titles.',
          'Everyday objects and actions: tools, fabrics, kitchenware, and precise verbs that feel “definitional.”',
        ],
      },
      {
        heading: 'Roots and affixes that unlock longer answers',
        paragraphs: [
          'Long answers often advertise their structure. Prefixes like UN-, RE-, PRE-, DIS-, and ANTI- carry negation or repetition. Endings like -TION, -MENT, -NESS, and -ABLE signal abstract nouns or adjectives.',
          'Scientific and academic clues lean on Greek and Latin: ASTRO- (star), CHRON- (time), BARO- (pressure), HYDRO- (water), THERMO- (heat), BIO- (life). Spotting one root tile can collapse an eleven-letter mystery into a short confirmation.',
        ],
      },
      {
        heading: 'How clue tone hints at the answer class',
        paragraphs: [
          'Definition-style clues (“narrow sea passage”) want concrete nouns. Synonym-style clues (“very angry”) want adjectives or verbs. Name-the-thing clues in literature or geography often want proper nouns with unusual letter patterns.',
          'Train yourself to classify the clue before listing synonyms. Classification prevents you from testing the right idea in the wrong part of speech.',
        ],
      },
      {
        heading: 'Building a personal pattern notebook',
        paragraphs: [
          'After each session, write three lines: one root, one theme, one spelling that surprised you. In a month you will own a compact atlas of the words editors actually use.',
          'Category pages on this site are useful for that review. Skim plants, geography, or vocabulary packs after you play, and notice which answers share endings or roots.',
        ],
      },
      {
        heading: 'Turning patterns into faster solves',
        paragraphs: [
          'On a live board, spend the first thirty seconds tagging clues by likely category. Then attack the clue whose category plus letter count plus rare tile form the tightest match. Patterns are not trivia—they are a prioritization system.',
          'When two synonyms compete, prefer the one whose tiles leave a readable leftover bank for the remaining themes. Pattern knowledge plus inventory logic is stronger than either alone.',
        ],
      },
    ],
  },
};

function wordCount(post) {
  const parts = [];
  for (const s of post.sections || []) {
    parts.push(...(s.paragraphs || []), ...(s.list || []));
  }
  for (const t of post.keyTakeaways || []) parts.push(t);
  for (const f of post.faqs || []) parts.push(f.question, f.answer);
  parts.push(post.description || '', post.excerpt || '');
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
}

function readTimeLabel(words) {
  const mins = Math.max(6, Math.round(words / 180));
  return `${mins} min read`;
}

/** Generic expansion for posts without a custom pack — doubles substance. */
function genericExpand(post) {
  const baseSections = post.sections || [];
  const topic = post.shortTitle || post.title;
  const extra = [
    {
      heading: `Core ideas behind ${topic}`,
      paragraphs: [
        `${post.description} This article expands that overview into a practical reference you can reuse whenever a similar board appears.`,
        `Treat each section as a checklist item rather than lore. The goal is a calm process: read the full prompt set, honor letter counts, place certain answers early, and verify leftovers before you lock a risky guess.`,
      ],
    },
    {
      heading: 'A reliable routine you can repeat',
      paragraphs: [
        'Start by scanning every clue without touching tiles. Mark grammar cues (plural, tense, adjective vs noun) and any obvious theme. Then identify distinctive tiles—rare letters, long endings, or clear prefixes.',
        'Place one or two high-confidence answers to shrink the bank. Reassess the remaining clues with the reduced inventory. Many “hard” prompts become obvious only after a neighbor is removed.',
      ],
      list: [
        'Confirm letter count before testing a candidate spelling.',
        'Prefer answers that leave pronounceable leftover chunks.',
        'Use Shuffle or spoken syllable checks when your eyes stall.',
        'Save hints for the final stuck clue rather than the first snag.',
      ],
    },
    {
      heading: 'Controls, feedback, and fair help',
      paragraphs: [
        'On playable boards, Check verifies the tray, Shuffle refreshes tile order without wiping progress, Hint spotlights a needed chunk, and Reset clears a round when you want a clean retry. Learn what each control changes so you do not erase hard-won progress by accident.',
        'When you need outside help, look up a single clue’s meaning and tile break, then finish the rest yourself. That keeps learning intact while unblocking one stubborn entry.',
      ],
    },
    {
      heading: 'Mistakes that create thin progress',
      paragraphs: [
        'Forcing a near-synonym that fails the letter count, ignoring part of speech, and spending rare tiles on uncertain long words are the usual traps. After each placement, ask whether the remaining bank can still support the remaining clues.',
        'If the leftovers look impossible, undo immediately. A pretty wrong word is more expensive than a slow correct one.',
      ],
    },
    {
      heading: 'How to keep improving after this article',
      paragraphs: [
        `Revisit related posts and category packs that touch the same themes as ${topic}. Short reviews of roots, endings, and subject clusters compound quickly.`,
        'Track one new pattern per session. Over a few weeks your first-pass reads become faster, and endgames need fewer hints.',
      ],
    },
  ];

  return {
    ...post,
    sections: [...baseSections, ...extra],
    keyTakeaways: post.keyTakeaways || [
      'Read all clues before placing tiles.',
      'Letter counts and grammar cues are hard filters.',
      'Solve certain answers first to shrink the shared bank.',
      'Verify leftovers after every risky placement.',
    ],
    faqs: post.faqs || [
      {
        question: `Who is this ${topic} guide for?`,
        answer:
          'Beginners who want a clear process, and returning solvers who need a structured refresher when a board stalls.',
      },
      {
        question: 'Should I reveal every answer when stuck?',
        answer:
          'Prefer unlocking one stubborn clue, studying its tile break, and completing the rest yourself so the pattern sticks.',
      },
      {
        question: 'How long should a careful round take?',
        answer:
          'There is no timer requirement. A calm pass that honors letter counts usually beats rushed guessing—and teaches more for the next puzzle.',
      },
    ],
  };
}

// Mode-specific richer packs for remaining play/solve posts
const modePacks = {
  'how-to-play-mini-crosswords': {
    description:
      'How mini crossword play works on this site: tiny grids, crossing letters, clue numbering, and a tidy solving order that uses crossings as confirmation instead of guesswork.',
    keyTakeaways: [
      'Crossings are your truth check—use filled letters to constrain open clues.',
      'Start with the shortest or most obvious entries to seed the grid.',
      'Revisit partially filled answers before inventing obscure fill.',
      'Check numbering and clue direction carefully on dense mini grids.',
    ],
  },
  'how-to-play-4-little-words': {
    description:
      'A full walkthrough of 4 Little Words practice play: four clues, shared letter-chunk tiles, Check/Shuffle/Hint/Reset controls, and a beginner routine that finishes clean rounds.',
    keyTakeaways: [
      'Four clues means every early lock matters even more.',
      'Exact letter counts still rule every candidate.',
      'Learn what Check, Shuffle, Hint, and Reset change before you tap them.',
      'Save Hint for the last stuck clue when possible.',
    ],
  },
  'how-to-solve-4-little-words': {
    description:
      'Strategies for four-clue tile rounds: anchor solves, grammar filters, rare tiles, theme reads, and leftover logic sized for a shorter board.',
    keyTakeaways: [
      'Shorter boards punish early wrong locks harder—verify grammar first.',
      'Rare tiles still belong to one answer; place them deliberately.',
      'Theme plus letter count often beats raw synonym brainstorming.',
      'Speak leftover chunks before forcing a final guess.',
    ],
  },
  'how-to-play-5-little-words': {
    description:
      'Complete guide to playing 5 Little Words here: five practice puzzles, five clues each, letter-chunk tiles, auto-check behavior, and every board control explained clearly.',
    excerpt:
      'Choose a practice puzzle, read five clues with exact letter counts, build answers from chunk tiles, and use Check, Shuffle, Hint, and Reset without losing progress.',
    keyTakeaways: [
      'Each numbered practice puzzle keeps its own progress.',
      'Tap chunks into the tray; clear or backspace to revise.',
      'Auto-check can lock a correct tray match for any open clue.',
      'Reset may require confirmation once a clue is already solved.',
    ],
    faqs: [
      {
        question: 'How many practice puzzles are included?',
        answer:
          'Five selectable practice puzzles (1–5). Each loads its own five-clue sheet and tile bank, with progress stored separately in your browser.',
      },
      {
        question: 'Do I type letters on a keyboard?',
        answer:
          'No. You tap multi-letter chunk tiles into a word tray. Remove chunks with backspace, tray taps, or the clear control if you change your mind.',
      },
      {
        question: 'What does Hint do?',
        answer:
          'Hint focuses your active clue and highlights the next missing chunk tile with feedback so you can continue without revealing the whole answer.',
      },
    ],
    sections: [
      {
        heading: 'Choosing one of the five practice puzzles',
        paragraphs: [
          '5 Little Words offers five selectable practice puzzles numbered 1 through 5 at the top of the board. Each selection loads a distinct five-clue sheet along with its own scrambled bank of multi-letter chunk tiles. Progress is saved separately for each round in your browser, so you can leave a half-finished puzzle and return later without mixing boards.',
          'Treat the five puzzles as a short curriculum rather than five identical clones. Moving between them helps you notice which themes and tile habits transfer, and which rounds need slower grammar checks.',
        ],
      },
      {
        heading: 'Reading the five clues and letter counts',
        paragraphs: [
          'Every puzzle presents five clues drawn from rotating subjects such as animals, nature, geography, everyday objects, and general vocabulary. Click any clue row to focus it, and pay attention to the exact letter count listed beside each prompt before assembling a word.',
          'Letter counts are not estimates. A seven-letter target will never accept an eight-letter near-synonym, even if the meaning feels close. Make the count your first filter, then look for tiles that can actually build that length.',
        ],
      },
      {
        heading: 'Building answers with letter-chunk tiles',
        paragraphs: [
          'Rather than typing individual letters on a keyboard, tap the multi-letter chunk tiles below the clues in sequence. Selected tiles move into the word tray in the order you choose. If you change your mind, tap a chunk in the tray, press Backspace, or tap the clear (X) button.',
          'Because chunks are shared across all five answers, every lock changes the puzzle. Prefer high-confidence placements early so you do not strand impossible leftovers for the final clue.',
        ],
      },
      {
        heading: 'Using Check, Shuffle, Hint, and Reset',
        paragraphs: [
          'Four straightforward controls sit inside the board to keep every five-clue round smooth. Learn their side effects once, then use them deliberately.',
        ],
        list: [
          'Auto-check & Check: When your selected chunks spell an exact match for any remaining unsolved clue, the game can solve it automatically and lock those tiles. Press Check anytime to verify the word currently sitting in your tray.',
          'Shuffle rearranges the available letter-chunk tiles visually without erasing solved clues or resetting your round.',
          'Hint focuses your active clue and highlights the next missing chunk tile needed with an amber ring and feedback prompt.',
          'Reset clears the tray right away when no clues are solved yet. Once at least one clue is solved, click Reset twice to confirm and restart only the current puzzle.',
        ],
      },
      {
        heading: 'A calm first-round routine',
        paragraphs: [
          'Read all five clues first. Mark any answer you know immediately and build it. Then scan for rare letters or obvious endings in the remaining bank. Reassess the open clues after each lock.',
          'If your eyes stall, Shuffle once and say leftover chunks aloud. Use Hint only when a single clue remains or when you have already narrowed the tray to two plausible orders.',
        ],
      },
      {
        heading: 'Tracking progress across rounds',
        paragraphs: [
          'Once all five clues are completed, the progress strip reaches 5 / 5 and your solved state stays stored in local storage on your browser and device—so you can switch freely between all five practice puzzles or try 4 Little Words, 7 Little Words, and Mini Crosswords.',
          'After a finish, skim the five answers for one new root or theme. That tiny review is what turns practice boards into lasting vocabulary skill.',
        ],
      },
      {
        heading: 'Where to go next',
        paragraphs: [
          'When the controls feel comfortable, move to the solving-strategies article for five-clue rounds. Pair that with vocabulary-pattern reading if geography, nature, or root-heavy clues are your usual sticking points.',
          'For live daily seven-clue practice, switch to the main 7 Little Words play mode and answers hub after you warm up on a five-clue board.',
        ],
      },
    ],
  },
  'how-to-solve-5-little-words': {
    description:
      'In-depth strategies for five-clue 5 Little Words rounds: anchor solves, theme and letter-count pairing, rare tiles, Shuffle as a visual reset, Hint discipline, leftover logic, and a repeatable endgame checklist.',
    excerpt:
      'Move steadily through five-clue practice rounds by solving anchors first, pairing themes with letter counts, and narrowing leftover chunk tiles without panic guesses.',
    keyTakeaways: [
      'Five clues sit between a warm-up and a full seven-word board.',
      'Solve known anchors first so the bank shrinks fast.',
      'Pair subject themes with exact letter counts and grammar cues.',
      'Use Shuffle to break tunnel vision; save Hint for the end.',
    ],
    faqs: [
      {
        question: 'How is solving 5 Little Words different from 7 Little Words?',
        answer:
          'You have fewer clues, so each early lock matters more. The same skills apply—grammar, rare tiles, leftovers—but mistakes cascade faster on a five-answer bank.',
      },
      {
        question: 'When should I tap Hint?',
        answer:
          'After you have placed confident anchors and tried Shuffle plus spoken chunk orders. Hint is most valuable on the final stubborn clue, not the first hesitation.',
      },
      {
        question: 'What if two synonyms both seem to fit?',
        answer:
          'Compare letter counts and leftover readability. Choose the candidate that leaves pronounceable chunks for the remaining clues; undo if leftovers look impossible.',
      },
    ],
    sections: [
      {
        heading: 'Solve the anchor clues first',
        paragraphs: [
          'Five clues sit in the sweet spot between a quick warm-up and a longer board. Read all five clues before selecting any tile and solve the one or two answers you know with confidence first. Because every solved clue locks its tiles permanently, your remaining bank shrinks rapidly.',
          'Anchors are not always the shortest words. Sometimes a longer answer is more certain because of a rare tile or unmistakable ending. Certainty beats length as a priority rule.',
        ],
      },
      {
        heading: 'Pair clue themes with letter counts',
        paragraphs: [
          'Clues frequently touch geography (straits, landmarks, landforms), animals, plants and nature, everyday objects, and descriptive vocabulary. Comparing the subject hint with the exact letter count narrows candidate words quickly.',
          'Add grammar to that pairing. Plural clues need plural endings. Descriptive clues often want adjectives. Verb clues want matching tense. Theme + count + grammar is a stronger filter than synonym brainstorming alone.',
        ],
        list: [
          'Check word form: plural clues take plural endings; descriptive clues often call for adjectives.',
          'Look for distinctive letter groups such as Q, Z, J, X, or consonant blends that fit only one answer.',
          'Spot familiar prefixes and endings like UN-, RE-, -TION, -MENT, or -ABLE to see where chunks connect.',
        ],
      },
      {
        heading: 'Use rare tiles as early commitment signals',
        paragraphs: [
          'On a five-clue board, a rare tile sitting unused is a loud signal. If only one open clue can reasonably own a Q, J, Z, or odd pair, build that clue next even if the synonym is not your favorite.',
          'Early rare-tile locks prevent you from “using up” ordinary chunks on a wrong near-synonym and stranding the rare group with no home.',
        ],
      },
      {
        heading: 'Reset your eyes with Shuffle',
        paragraphs: [
          'Staring at the same grid of tiles makes it easy to miss an obvious seam between two chunks. Tapping Shuffle breaks that visual habit without disturbing your solved clues, letting new syllable pairs jump out right away.',
          'After Shuffle, try speaking the remaining chunks in two or three orders. Ears catch BOS-PO-RUS style seams faster than silent scanning, especially late in a round.',
        ],
      },
      {
        heading: 'Leftover-bank logic for five answers',
        paragraphs: [
          'After each placement, glance at what remains. With only five answers, a single wrong lock can make the endgame impossible. If leftovers cannot form a legal word for any open clue, undo immediately.',
          'This inventory check is your substitute for crossword crossings. Treat it as mandatory on shorter boards where recovery options are limited.',
        ],
      },
      {
        heading: 'Save Hint for the final tough clue',
        paragraphs: [
          'When only one or two clues remain, test candidate chunk orders aloud—spoken syllables often click faster than silent scanning. If a clue still stalls you, tap Hint to spotlight the next missing chunk tile for your active clue and finish cleanly.',
          'Using Hint too early teaches less and can hide the pattern you needed for the next practice puzzle. Earn the hint with anchors, Shuffle, and leftover checks first.',
        ],
      },
      {
        heading: 'Endgame checklist you can reuse',
        paragraphs: [
          'Run this short list whenever a five-clue round stalls at the finish:',
        ],
        list: [
          'Re-read open clues for plural, tense, and part of speech.',
          'Confirm exact letter counts still match your candidates.',
          'Identify any rare tile still free and assign it deliberately.',
          'Shuffle once, then speak leftover chunks in new orders.',
          'If still stuck, Hint once, note the tile break, and review after the win.',
        ],
      },
      {
        heading: 'Practice transfer to 7 Little Words',
        paragraphs: [
          'Skills from five-clue rounds transfer directly to seven-clue boards: grammar first, rare tiles early, leftovers as truth. The main difference is patience—seven answers give more recovery room, but the same discipline still wins.',
          'Warm up on a 5 Little Words practice puzzle, then play or review a full 7 Little Words set. That sequence builds speed without skipping fundamentals.',
        ],
      },
    ],
  },
  'how-to-play-vocabulary-builder': {
    description:
      'How to play Vocabulary Builder online across practice packs: seven vocabulary clues, letter-chunk tiles, Check/Shuffle/Hint/Reset, and pack selection tips for steady improvement.',
    keyTakeaways: [
      'Each pack is a closed tile system—every chunk is used once.',
      'Letter counts beside clues are exact targets.',
      'Learn controls before grinding packs so you do not wipe progress.',
      'Review completed words to reinforce meanings, not just spellings.',
    ],
  },
  'vocabulary-puzzle-solving-tips': {
    description:
      'Solving tips for vocabulary-tile puzzles: synonym precision, affix anchors, rare letters, pack themes, and study habits that turn practice rounds into lasting word knowledge.',
    keyTakeaways: [
      'Precision beats near-synonyms that fail letter counts.',
      'Affixes and roots unlock longer academic-style answers.',
      'Treat each pack theme as a mini glossary to review later.',
      'One looked-up clue plus self-finish teaches more than full spoilers.',
    ],
  },
  'classroom-word-puzzles': {
    description:
      'How classroom word-puzzle packs work for practice and teaching: subject framing, fair difficulty, tile play, and classroom-friendly routines that keep focus on vocabulary—not speed competition.',
    keyTakeaways: [
      'Subject packs make vocabulary feel purposeful.',
      'Demonstrate one solve aloud before independent work.',
      'Use hints sparingly so students practice deduction.',
      'Review answers for meaning, not only completion.',
    ],
  },
  'botany-word-puzzles': {
    description:
      'A subject guide to botany and nature vocabulary in classroom-style word puzzles: plant names, botanical terms, clue tone, and study patterns that help solvers finish nature packs confidently.',
    keyTakeaways: [
      'Expect plant names, habitats, and botanical descriptors.',
      'Letter counts help separate similar plant terms.',
      'Roots and endings still matter on scientific-sounding words.',
      'Review finished nature packs as a living word list.',
    ],
  },
  'educational-word-puzzle-tips': {
    description:
      'Educational tips for running and solving classroom word puzzles: warm-up reads, collaborative checks, vocabulary transfer, and assessment-friendly habits that keep puzzle time instructional.',
    keyTakeaways: [
      'Warm up with themes and example roots before the board.',
      'Pair work works best with roles: clue reader and tile tester.',
      'Exit tickets: one new word, one root, one strategy.',
      'Avoid racing; accuracy and explanation matter more.',
    ],
  },
  'how-to-play-district-quiz': {
    description:
      'How District Quiz play works: quiz-style prompts, tile assembly, fair checking, and a clear control set so students and solo solvers know exactly how each round behaves.',
    keyTakeaways: [
      'Read every prompt before assembling tiles.',
      'Treat letter counts as non-negotiable.',
      'Know Check, Shuffle, Hint, and Reset outcomes in advance.',
      'Review missed items for content, not only spelling.',
    ],
  },
  'district-quiz-solving-tips': {
    description:
      'Solving tips for District Quiz rounds: prompt classification, elimination, rare tiles, paced checking, and review habits that improve both quiz accuracy and vocabulary recall.',
    keyTakeaways: [
      'Classify each prompt before guessing synonyms.',
      'Eliminate candidates that fail grammar or length.',
      'Pace checks so one error does not cascade.',
      'Log missed terms into a short study list.',
    ],
  },
};

for (const slug of Object.keys(modePacks)) {
  const pack = modePacks[slug];
  expansions[slug] = {
    ...pack,
    // sections filled via genericExpand merge below if not provided
  };
}

const out = posts.map((post) => {
  const custom = expansions[post.slug];
  let next = { ...post };

  if (custom?.sections) {
    next = {
      ...next,
      ...custom,
      sections: custom.sections,
      keyTakeaways: custom.keyTakeaways || next.keyTakeaways,
      faqs: custom.faqs || next.faqs,
      description: custom.description || next.description,
      excerpt: custom.excerpt || next.excerpt,
    };
  } else {
    const mergedMeta = { ...next, ...(custom || {}) };
    next = genericExpand(mergedMeta);
    if (custom?.description) next.description = custom.description;
    if (custom?.excerpt) next.excerpt = custom.excerpt;
    if (custom?.keyTakeaways) next.keyTakeaways = custom.keyTakeaways;
  }

  next.publishedAt = next.publishedAt || PUBLISHED;
  next.updatedAt = UPDATED;
  next.updatedLabel = 'Updated Mar 16, 2026';

  const words = wordCount(next);
  next.readTime = readTimeLabel(words);
  return next;
});

fs.writeFileSync(file, `${JSON.stringify(out, null, 2)}\n`);

for (const p of out) {
  console.log(`${wordCount(p)}\t${p.slug}\t${p.sections.length}sec\t${p.readTime}`);
}
