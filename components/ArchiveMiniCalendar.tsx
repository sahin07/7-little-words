import Link from 'next/link';
import type { DailyPuzzleRecord } from '@/lib/types';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const FIRST_DAY_OFFSET = 2;
const DAYS_IN_MONTH = 31;

export default function ArchiveMiniCalendar({
  puzzles,
  activeDate,
}: {
  puzzles: DailyPuzzleRecord[];
  activeDate?: string;
}) {
  const byDay = new Map<number, DailyPuzzleRecord>();
  for (const p of puzzles) {
    if (p.date.startsWith('2026-12-')) {
      const dayNum = Number(p.date.split('-')[2]);
      if (!Number.isNaN(dayNum)) byDay.set(dayNum, p);
    }
  }

  const cells: Array<number | null> = [];
  for (let i = 0; i < FIRST_DAY_OFFSET; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);

  return (
    <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
      <div className="px-5 py-3.5 bg-[#103F2E] text-white border-b-2 border-[#F4C44E] flex items-center justify-between">
        <h3 className="font-editorial text-[19px] font-bold text-white">
          December 2026
        </h3>
        <Link
          href="/answers/december-2026"
          className="text-[12px] font-semibold text-[#F4C44E] hover:underline whitespace-nowrap"
        >
          Full month &rarr;
        </Link>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#515F57] mb-2">
          {DAYS.map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-9" />;
            }
            const entry = byDay.get(day);
            const isCurrent = entry && entry.date === activeDate;

            if (entry) {
              return (
                <Link
                  key={day}
                  href={`/answers/${entry.slug}`}
                  title={`${entry.displayDate} — ${entry.puzzleLabel}`}
                  className={`h-9 rounded-lg flex items-center justify-center font-mono text-[13px] font-bold tabular-nums transition-all ${
                    isCurrent
                      ? 'tile-amber'
                      : 'tile-chunk hover:bg-[#176B4D] hover:text-white'
                  }`}
                >
                  {day}
                </Link>
              );
            }

            return (
              <span
                key={day}
                className="h-9 rounded-lg flex items-center justify-center font-mono text-[13px] tabular-nums text-[#A29E8F] bg-[#F4F2EA]"
              >
                {day}
              </span>
            );
          })}
        </div>

        <p className="mt-4 pt-3 border-t border-[#EAE7DC] text-[12px] text-[#515F57]">
          Amber highlights today&apos;s edition slot; green tiles link to archive sets.
        </p>
      </div>
    </div>
  );
}
