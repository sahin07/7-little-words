import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import { extraTodayMetadata, requireLatestExtra } from '@/lib/extras-pages';

export const metadata = extraTodayMetadata('hootle');

export default function HootleAnswersTodayPage() {
  const { game, puzzle } = requireLatestExtra('hootle');
  return <ExtrasPuzzleView game={game} puzzle={puzzle} todayPath />;
}
