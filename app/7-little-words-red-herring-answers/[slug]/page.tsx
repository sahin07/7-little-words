import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import {
  extraDateMetadata,
  extraDateStaticParams,
  requireExtraDate,
} from '@/lib/extras-pages';

export function generateStaticParams() {
  return extraDateStaticParams('red-herring');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return extraDateMetadata('red-herring', slug);
}

export default async function RedHerringAnswersDatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { game, puzzle } = requireExtraDate('red-herring', slug);
  return <ExtrasPuzzleView game={game} puzzle={puzzle} />;
}
