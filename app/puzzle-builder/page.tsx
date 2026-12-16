import Breadcrumbs from '@/components/Breadcrumbs';
import PageMasthead from '@/components/PageMasthead';
import PuzzleBuilderTool from '@/components/PuzzleBuilderTool';
import { getAllCategories, getAllClues } from '@/lib/data';
import { isLocalJsonWriteEnabled } from '@/lib/local-json';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Local Puzzle JSON Builder',
  description:
    'Validate 7-clue daily sheets, check letter-tile math, and export or save entries directly for data/answers.json and data/clues.json.',
  pathname: '/puzzle-builder',
  noIndex: true,
});

export default function PuzzleBuilderPage() {
  const existingClues = getAllClues();
  const categories = getAllCategories();
  const directWriteEnabled = isLocalJsonWriteEnabled();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Puzzle Builder', path: '/puzzle-builder' }]} />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            Local JSON Workflow · Not Indexed
          </span>
        }
        title="Daily Puzzle JSON Builder"
        description="Assemble a 7-clue sheet using existing or brand-new clues, verify every tile group against the answer length, and export or save directly into your local JSON files."
      />

      <PuzzleBuilderTool
        existingClues={existingClues}
        categories={categories}
        directWriteEnabled={directWriteEnabled}
      />
    </div>
  );
}
