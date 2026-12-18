import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import {
  extraDateMetadata,
  extraDateStaticParams,
  requireExtraDate,
} from '@/lib/extras-pages';

export function generateStaticParams() {
  return extraDateStaticParams('tiny-little-crosswords');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return extraDateMetadata('tiny-little-crosswords', slug);
}

export default async function TinyLittleCrosswordsAnswersDatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { game, puzzle } = requireExtraDate('tiny-little-crosswords', slug);
  return <ExtrasPuzzleView game={game} puzzle={puzzle} />;
}
