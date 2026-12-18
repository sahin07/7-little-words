import Link from 'next/link';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import ExtrasGameCards from '@/components/ExtrasGameCards';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  EXTRAS_HUB_PATH,
  getLatestExtrasByGame,
  slashDate,
} from '@/lib/extras';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '7 Little Words Bonus Answers – Monkey Wrench, Hootle, Red Herring & Tiny Crosswords',
  description:
    'Daily answers for Monkey Wrench, Hootle, Red Herring, and Tiny Little Crosswords, the bonus games that sit beside 7 Little Words.',
  pathname: EXTRAS_HUB_PATH,
  absoluteTitle: true,
});

export default function BonusAnswersHubPage() {
  const rows = getLatestExtrasByGame();
  const latestDate = rows[0]?.puzzle.date;
  const rail = getAnswersRailData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Little Words Bonus Answers',
          description:
            'Daily answers for Monkey Wrench, Hootle, Red Herring, and Tiny Little Crosswords.',
          pathname: EXTRAS_HUB_PATH,
        })}
      />

      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Bonus answers', path: EXTRAS_HUB_PATH },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            {rows.length} bonus games
            {latestDate ? ` · ${slashDate(latestDate)}` : ''}
          </span>
        }
        title="7 Little Words Bonus Answers"
        description="Open today’s Monkey Wrench, Hootle, Red Herring, and Tiny Little Crosswords solutions. These pages sit beside the main 7 Little Words daily sheet."
        className="mb-6"
        action={
          <Link
            href="/7-little-words-answers-today"
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            Daily 7 Little Words
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <ExtrasGameCards rows={rows} />
          <AnswersInterlinkStrip currentPath={EXTRAS_HUB_PATH} />
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
