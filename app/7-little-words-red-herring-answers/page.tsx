import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import { extraTodayMetadata, requireLatestExtra } from '@/lib/extras-pages';

export const metadata = extraTodayMetadata('red-herring');

export default function RedHerringAnswersTodayPage() {
  const { game, puzzle } = requireLatestExtra('red-herring');
  return <ExtrasPuzzleView game={game} puzzle={puzzle} todayPath />;
}
