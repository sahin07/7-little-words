import Breadcrumbs from '@/components/Breadcrumbs';
import PageMasthead from '@/components/PageMasthead';
import WordHelperTool from '@/components/WordHelperTool';
import { getAllClues, getDistinctLetterCounts } from '@/lib/data';
import { SYNONYM_DICTIONARY } from '@/lib/synonyms';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Word Helper, Length Finder & Synonym Tool',
  description:
    'Enter known letter positions, filter clues by exact word length, or explore related puzzle synonyms to finish stubborn 7 Little Words clues.',
  pathname: '/word-helper',
});

export default function WordHelperPage() {
  const clues = getAllClues();
  const letterCounts = getDistinctLetterCounts();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Word Helper', path: '/word-helper' }]} />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            Pattern Matcher · Length Filter · Synonyms
          </span>
        }
        title="Word Helper & Solving Tools"
        description="Match partial letter patterns, filter solutions by exact letter count, and connect clue phrasing with synonyms from our curated dataset."
      />

      <WordHelperTool
        clues={clues}
        letterCounts={letterCounts}
        synonyms={SYNONYM_DICTIONARY}
      />
    </div>
  );
}
