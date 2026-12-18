import ExtrasPuzzleView from '@/components/ExtrasPuzzleView';
import { extraTodayMetadata, requireLatestExtra } from '@/lib/extras-pages';

export const metadata = extraTodayMetadata('tiny-little-crosswords');

export default function TinyLittleCrosswordsAnswersTodayPage() {
  const { game, puzzle } = requireLatestExtra('tiny-little-crosswords');
  return <ExtrasPuzzleView game={game} puzzle={puzzle} todayPath />;
}
