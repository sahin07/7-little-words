import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import { extraTodayMetadata, requireLatestExtra } from '@/lib/extras-pages';

export const metadata = extraTodayMetadata('monkey-wrench');

export default function MonkeyWrenchAnswersTodayPage() {
  const { game, puzzle } = requireLatestExtra('monkey-wrench');
  return <ExtrasPuzzleView game={game} puzzle={puzzle} todayPath />;
}
