import type { ExtraGameMeta, ExtraPuzzleRecord } from '@/lib/extras';
import { letterCount } from '@/lib/extras';
import TinyCrosswordGrid from '@/components/TinyCrosswordGrid';

function AnswerChip({ answer }: { answer: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#D4D1C4] px-3 py-2">
      <span className="font-mono text-[14px] sm:text-[15px] font-bold tracking-[0.06em] text-[#14201A]">
        {answer}
      </span>
      <span className="font-mono text-[11px] font-semibold text-[#515F57] tabular-nums">
        {letterCount(answer)}
      </span>
    </span>
  );
}

export default function ExtrasGameBoard({
  game,
  puzzle,
}: {
  game: ExtraGameMeta;
  puzzle: ExtraPuzzleRecord;
}) {
  if (puzzle.game === 'hootle' && puzzle.answer) {
    return (
      <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
        <div className="px-5 sm:px-6 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8]">
          <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Today’s Hootle word
          </h2>
        </div>
        <div className="px-5 sm:px-6 py-6">
          <div className="flex flex-wrap gap-2" aria-label={`Hootle answer ${puzzle.answer}`}>
            {puzzle.answer.split('').map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl tile-forest font-mono text-[22px] font-bold"
              >
                {letter}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[15px] text-[#324039]">
            Answer:{' '}
            <strong className="font-mono tracking-[0.08em]">{puzzle.answer}</strong>
            <span className="ml-2 font-mono text-[12px] text-[#515F57] tabular-nums">
              ({letterCount(puzzle.answer)} letters)
            </span>
          </p>
        </div>
      </section>
    );
  }

  if (puzzle.game === 'tiny-little-crosswords') {
    const across = puzzle.crossword?.entries.filter((e) => e.direction === 'across') ?? [];
    const down = puzzle.crossword?.entries.filter((e) => e.direction === 'down') ?? [];
    return (
      <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
        <div className="px-5 sm:px-6 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8]">
          <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
            Theme and solved grid
          </h2>
          {puzzle.theme && (
            <p className="mt-1 text-[14px] text-[#515F57]">
              Theme: <span className="font-semibold text-[#14201A]">{puzzle.theme}</span>
            </p>
          )}
        </div>
        <div className="px-5 sm:px-6 py-6 space-y-6">
          {puzzle.crossword && <TinyCrosswordGrid crossword={puzzle.crossword} />}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#176B4D] mb-2">
                Across
              </h3>
              <ul className="space-y-2">
                {across.map((entry) => (
                  <li key={`across-${entry.number}`} className="text-[15px] text-[#14201A]">
                    <span className="font-mono text-[12px] font-bold text-[#176B4D] mr-2 tabular-nums">
                      {entry.number}
                    </span>
                    <span className="font-mono font-bold tracking-[0.06em]">{entry.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#176B4D] mb-2">
                Down
              </h3>
              <ul className="space-y-2">
                {down.map((entry) => (
                  <li key={`down-${entry.number}`} className="text-[15px] text-[#14201A]">
                    <span className="font-mono text-[12px] font-bold text-[#176B4D] mr-2 tabular-nums">
                      {entry.number}
                    </span>
                    <span className="font-mono font-bold tracking-[0.06em]">{entry.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {(puzzle.groups ?? []).map((group) => (
        <article
          key={group.title}
          className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden"
        >
          <div className="px-5 sm:px-6 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8] flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
              {group.title}
            </h2>
            <p className="text-[12px] text-[#515F57]">
              {group.kind === 'decoy'
                ? 'Decoys · fit no category'
                : group.kind === 'pattern'
                  ? 'Shared pairing'
                  : `${group.answers.length} ${group.answers.length === 1 ? 'answer' : 'answers'}`}
            </p>
          </div>
          <div className="px-5 sm:px-6 py-4 flex flex-wrap gap-2">
            {group.answers.map((answer) => (
              <AnswerChip key={answer} answer={answer} />
            ))}
          </div>
        </article>
      ))}
      <p className="sr-only">{game.name} answer groups</p>
    </section>
  );
}
