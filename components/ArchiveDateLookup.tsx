'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, ArrowRight } from 'lucide-react';
import type { DailyPuzzleRecord } from '@/lib/types';

export default function ArchiveDateLookup({
  puzzles,
}: {
  puzzles: DailyPuzzleRecord[];
}) {
  const router = useRouter();
  const [dateInput, setDateInput] = useState('2026-12-13');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    const match = puzzles.find((p) => p.date === dateInput);
    if (match) {
      setFeedback(null);
      router.push(`/answers/${match.slug}`);
      return;
    }
    setFeedback(
      `No published archive entry for ${dateInput} yet. Try a highlighted calendar date.`
    );
  };

  return (
    <form
      onSubmit={handleFind}
      className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-5"
    >
      <label
        htmlFor="archive-date-lookup"
        className="block font-editorial text-[19px] font-bold text-[#14201A]"
      >
        Search archive by date
      </label>
      <p className="mt-1 text-[13px] text-[#515F57]">
        Jump straight to an available puzzle date or reference sheet.
      </p>
      <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Calendar
            className="w-4 h-4 text-[#176B4D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="archive-date-lookup"
            type="date"
            value={dateInput}
            onChange={(e) => {
              setDateInput(e.target.value);
              setFeedback(null);
            }}
            className="w-full h-11 pl-10 pr-3 rounded-xl bg-white border border-[#C9C6B8] text-[14px] text-[#14201A] focus:border-[#176B4D] outline-none font-mono tabular-nums"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-xl tile-forest text-[14px] font-semibold cursor-pointer whitespace-nowrap shrink-0"
        >
          Open date
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      {feedback && (
        <p className="mt-3 text-[13px] text-[#8A5A00]" role="status">
          {feedback}
        </p>
      )}
    </form>
  );
}
