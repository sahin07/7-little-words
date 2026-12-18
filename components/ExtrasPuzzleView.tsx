import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import ExtrasGameBoard from '@/components/ExtrasGameBoard';
import ExtrasNotesList from '@/components/ExtrasNotesList';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  EXTRAS_HUB_PATH,
  extraDatePath,
  getAdjacentExtraPuzzles,
  slashDate,
  type ExtraGameMeta,
  type ExtraPuzzleRecord,
} from '@/lib/extras';
import { articleJsonLd, webPageJsonLd } from '@/lib/seo';

export default function ExtrasPuzzleView({
  game,
  puzzle,
  todayPath = false,
}: {
  game: ExtraGameMeta;
  puzzle: ExtraPuzzleRecord;
  todayPath?: boolean;
}) {
  const pathname = todayPath ? game.path : extraDatePath(game, puzzle.slug);
  const title = todayPath
    ? `7 Little Words ${game.name} Answers Today`
    : `7 Little Words ${game.name} Answers for ${slashDate(puzzle.date)}`;
  const { previous, next } = getAdjacentExtraPuzzles(game.id, puzzle.slug);
  const rail = getAnswersRailData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          title,
          description: puzzle.summary,
          pathname,
          datePublished: puzzle.date,
          dateModified: puzzle.lastVerifiedAt?.slice(0, 10) ?? puzzle.date,
        })}
      />
      <JsonLd
        data={webPageJsonLd({
          name: title,
          description: puzzle.summary,
          pathname,
        })}
      />

      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Bonus answers', path: EXTRAS_HUB_PATH },
          { name: game.name, path: game.path },
          ...(todayPath
            ? []
            : [
                {
                  name: slashDate(puzzle.date),
                  path: extraDatePath(game, puzzle.slug),
                },
              ]),
        ]}
      />

      <PageMasthead
        kicker={
          <>
            <span>{game.name}</span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span>{puzzle.displayDate}</span>
            <span className="mx-2 text-white/40" aria-hidden="true">
              ·
            </span>
            <span className="text-[#F4C44E] font-semibold">Verified answers</span>
          </>
        }
        title={title}
        description={`${puzzle.summary} ${game.howToPlay}`}
        className="mb-6"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <ExtrasGameBoard game={game} puzzle={puzzle} />
          <ExtrasNotesList notes={puzzle.notes} />

          {!todayPath && (
            <p className="text-[14px] text-[#515F57]">
              Looking for the latest sheet?{' '}
              <Link href={game.path} className="font-semibold text-[#176B4D] hover:underline">
                Open today’s {game.name} answers
              </Link>
              .
            </p>
          )}

          {todayPath && (
            <p className="text-[14px] text-[#515F57]">
              Permanent link for this date:{' '}
              <Link
                href={extraDatePath(game, puzzle.slug)}
                className="font-semibold text-[#176B4D] hover:underline"
              >
                {game.name} answers for {slashDate(puzzle.date)}
              </Link>
              .
            </p>
          )}

          <AnswersInterlinkStrip currentPath={pathname} />

          <nav
            aria-label={`${game.name} date navigation`}
            className="pt-2 flex flex-wrap items-center justify-between gap-4 text-[14px] font-medium"
          >
            {previous ? (
              <Link
                href={extraDatePath(game, previous.slug)}
                className="inline-flex items-center gap-1.5 text-[#17231D] hover:text-[#176B4D] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Previous: {slashDate(previous.date)}
              </Link>
            ) : (
              <span className="text-[#8A9890]">Start of {game.name} archive</span>
            )}

            <Link href={EXTRAS_HUB_PATH} className="text-[#176B4D] hover:underline">
              All bonus games
            </Link>

            {next ? (
              <Link
                href={extraDatePath(game, next.slug)}
                className="inline-flex items-center gap-1.5 text-[#17231D] hover:text-[#176B4D] transition-colors"
              >
                Next: {slashDate(next.date)}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link href={game.path} className="text-[#176B4D] hover:underline">
                Today’s {game.name}
              </Link>
            )}
          </nav>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
