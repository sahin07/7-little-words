import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import {
  extraDateMetadata,
  extraDateStaticParams,
  requireExtraDate,
} from '@/lib/extras-pages';

export function generateStaticParams() {
  return extraDateStaticParams('monkey-wrench');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return extraDateMetadata('monkey-wrench', slug);
}

export default async function MonkeyWrenchAnswersDatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { game, puzzle } = requireExtraDate('monkey-wrench', slug);
  return <ExtrasPuzzleView game={game} puzzle={puzzle} />;
}
