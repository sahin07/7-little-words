import type { ExtraCrossword } from '@/lib/extras';

function startNumber(
  crossword: ExtraCrossword,
  row: number,
  col: number
): number | null {
  const letter = crossword.grid[row]?.[col];
  if (!letter) return null;

  const startsAcross =
    col === 0 || crossword.grid[row][col - 1] == null
      ? crossword.grid[row][col + 1] != null
      : false;
  const startsDown =
    row === 0 || crossword.grid[row - 1]?.[col] == null
      ? crossword.grid[row + 1]?.[col] != null
      : false;

  if (!startsAcross && !startsDown) return null;

  for (const entry of crossword.entries) {
    if (startsAcross && entry.direction === 'across') {
      const word = readAcross(crossword, row, col);
      if (word === entry.answer) return entry.number;
    }
    if (startsDown && entry.direction === 'down') {
      const word = readDown(crossword, row, col);
      if (word === entry.answer) return entry.number;
    }
  }

  return null;
}

function readAcross(crossword: ExtraCrossword, row: number, col: number): string {
  let word = '';
  for (let c = col; c < crossword.cols; c++) {
    const letter = crossword.grid[row][c];
    if (!letter) break;
    word += letter;
  }
  return word;
}

function readDown(crossword: ExtraCrossword, row: number, col: number): string {
  let word = '';
  for (let r = row; r < crossword.rows; r++) {
    const letter = crossword.grid[r][col];
    if (!letter) break;
    word += letter;
  }
  return word;
}

export default function TinyCrosswordGrid({
  crossword,
}: {
  crossword: ExtraCrossword;
}) {
  return (
    <div
      className="inline-grid gap-1 p-3 rounded-2xl bg-[#103F2E] border border-[#0B2E21]"
      style={{
        gridTemplateColumns: `repeat(${crossword.cols}, minmax(0, 2.4rem))`,
      }}
      role="img"
      aria-label="Solved Tiny Little Crosswords grid"
    >
      {crossword.grid.map((row, rowIndex) =>
        row.map((letter, colIndex) => {
          if (!letter) {
            return (
              <span
                key={`${rowIndex}-${colIndex}`}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-[#0B2E21]"
                aria-hidden="true"
              />
            );
          }
          const number = startNumber(crossword, rowIndex, colIndex);
          return (
            <span
              key={`${rowIndex}-${colIndex}`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-[#FFFDF7] border border-[#D4D1C4] flex items-center justify-center font-mono text-[16px] font-bold text-[#14201A]"
            >
              {number != null && (
                <span className="absolute top-0.5 left-1 text-[9px] font-semibold text-[#176B4D] leading-none">
                  {number}
                </span>
              )}
              {letter}
            </span>
          );
        })
      )}
    </div>
  );
}
