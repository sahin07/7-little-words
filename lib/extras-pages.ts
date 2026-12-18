import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  extraDatePath,
  getExtraGame,
  getExtraPuzzle,
  getExtraPuzzlesForGame,
  getLatestExtraPuzzle,
  type ExtraGameId,
} from '@/lib/extras';
import { buildPageMetadata } from '@/lib/seo';

export function extraTodayMetadata(gameId: ExtraGameId): Metadata {
  const game = getExtraGame(gameId);
  const puzzle = getLatestExtraPuzzle(gameId);
  if (!game || !puzzle) {
    return buildPageMetadata({
      title: 'Bonus Answers Not Found',
      description: 'Browse daily bonus puzzle answers on 7LittleWord.',
      pathname: '/',
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `7 Little Words ${game.name} Answers Today`,
    description: `${puzzle.summary} ${game.howToPlay}`,
    pathname: game.path,
    absoluteTitle: true,
  });
}

export function extraDateMetadata(gameId: ExtraGameId, slug: string): Metadata {
  const game = getExtraGame(gameId);
  const puzzle = getExtraPuzzle(gameId, slug);
  if (!game || !puzzle) {
    return buildPageMetadata({
      title: 'Bonus Answers Not Found',
      description: 'Browse daily bonus puzzle answers on 7LittleWord.',
      pathname: game ? extraDatePath(game, slug) : '/',
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `7 Little Words ${game.name} ${puzzle.displayDate.replace(/^[^,]+,\s*/, '')} Answers`,
    description: puzzle.summary,
    pathname: extraDatePath(game, puzzle.slug),
    absoluteTitle: true,
  });
}

export function extraDateStaticParams(gameId: ExtraGameId) {
  return getExtraPuzzlesForGame(gameId).map((puzzle) => ({ slug: puzzle.slug }));
}

export function requireLatestExtra(gameId: ExtraGameId) {
  const game = getExtraGame(gameId);
  const puzzle = getLatestExtraPuzzle(gameId);
  if (!game || !puzzle) notFound();
  return { game, puzzle };
}

export function requireExtraDate(gameId: ExtraGameId, slug: string) {
  const game = getExtraGame(gameId);
  const puzzle = getExtraPuzzle(gameId, slug);
  if (!game || !puzzle) notFound();
  return { game, puzzle };
}
