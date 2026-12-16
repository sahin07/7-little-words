/**
 * Rename Trends-targeted clue slugs to match search queries:
 * "{clue} 7 little words" → "{clue-slug}-7-little-words"
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cluesPath = path.join(root, 'data', 'clues.json');
const answersPath = path.join(root, 'data', 'answers.json');

const clues = JSON.parse(fs.readFileSync(cluesPath, 'utf8'));
const answers = JSON.parse(fs.readFileSync(answersPath, 'utf8'));

/** oldSlug → newSlug matching Google Trends query shape */
const renames = {
  'excessively-harsh': 'excessively-harsh-7-little-words',
  uproar: 'uproar-7-little-words',
  stupefyingly: 'stupefyingly-7-little-words',
  'waterproof-covering': 'waterproof-covering-7-little-words',
  'fertilized-egg': 'fertilized-egg-7-little-words',
  'feldspar-mineral': 'feldspar-mineral-7-little-words',
  'fractions-of-100': 'fractions-of-100-7-little-words',
  'grant-leave': 'grant-leave-7-little-words',
  cleave: 'cleave-7-little-words',
  'wikipedia-entry-criterion': 'wikipedia-entry-criterion-7-little-words',
  'neil-pearts-bailiwick': 'neil-pearts-bailiwick-7-little-words',
  'thoroughly-drenched': 'thoroughly-drenched-7-little-words',
  'take-off-the-stove-too-soon': 'take-off-the-stove-too-soon-7-little-words',
};

function rewrite(list) {
  return list.map((s) => renames[s] ?? s);
}

for (const [from, to] of Object.entries(renames)) {
  const row = clues.find((c) => c.slug === from);
  if (!row) {
    console.log('missing', from);
    continue;
  }
  if (clues.some((c) => c.slug === to && c !== row)) {
    throw new Error(`slug collision: ${to}`);
  }
  row.slug = to;
  console.log(from, '->', to);
}

for (const c of clues) {
  if (Array.isArray(c.relatedClues)) c.relatedClues = rewrite(c.relatedClues);
}
for (const a of answers) {
  a.clueSlugs = rewrite(a.clueSlugs);
}

fs.writeFileSync(cluesPath, `${JSON.stringify(clues, null, 2)}\n`);
fs.writeFileSync(answersPath, `${JSON.stringify(answers, null, 2)}\n`);

const redirectLines = Object.entries(renames)
  .flatMap(([from, to]) => [
    `      { source: '/clues/${from}', destination: '/clues/${to}', permanent: true },`,
    `      { source: '/clues/${from}/', destination: '/clues/${to}/', permanent: true },`,
  ])
  .join('\n');

fs.writeFileSync(
  path.join(root, 'scripts', 'trends-slug-redirects.snippet.txt'),
  redirectLines + '\n'
);
console.log('wrote redirect snippet');
