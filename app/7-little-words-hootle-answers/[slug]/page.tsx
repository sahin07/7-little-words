import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import {
  extraDateMetadata,
  extraDateStaticParams,
  requireExtraDate,
} from '@/lib/extras-pages';

export function generateStaticParams() {
  return extraDateStaticParams('hootle');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return extraDateMetadata('hootle', slug);
}

export default async function HootleAnswersDatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { game, puzzle } = requireExtraDate('hootle', slug);
  return <ExtrasPuzzleView game={game} puzzle={puzzle} />;
}
