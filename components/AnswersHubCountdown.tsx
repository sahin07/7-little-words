'use client';

import { useEffect, useState } from 'react';

function partsUntil(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSec = Math.floor(diff / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { hours, minutes, seconds, done: diff <= 0 };
}

export default function AnswersHubCountdown({
  targetIso,
  editionLabel,
}: {
  targetIso: string;
  editionLabel?: string;
}) {
  const [parts, setParts] = useState(() => partsUntil(targetIso));

  useEffect(() => {
    setParts(partsUntil(targetIso));
    const id = window.setInterval(() => {
      setParts(partsUntil(targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return (
    <section
      id="next-update"
      className="scroll-mt-24 rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden"
    >
      <div className="px-5 sm:px-6 py-3.5 bg-[#103F2E] text-white flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#CFE6DA]">
          Daily reset
        </p>
        {editionLabel && (
          <p className="text-[12px] text-[#D8EAE0]">
            Tracking next hub refresh after {editionLabel}
          </p>
        )}
      </div>
      <div className="px-5 sm:px-6 py-6 sm:py-7">
        <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold tracking-tight text-[#14201A]">
          Next answers update in
        </h2>
        <p className="mt-1.5 text-[14px] text-[#515F57]">
          The answers hub checks for a new dated edition at{' '}
          <span className="font-semibold text-[#103F2E]">00:00 UTC</span> each
          day. Verified sheets appear only after editorial review.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-md">
          {[
            { label: 'Hours', value: parts.hours },
            { label: 'Minutes', value: parts.minutes },
            { label: 'Seconds', value: parts.seconds },
          ].map((cell) => (
            <div
              key={cell.label}
              className="rounded-xl border border-[#D4D1C4] bg-white px-3 py-3 text-center"
            >
              <p className="font-mono text-[28px] sm:text-[32px] font-bold tabular-nums text-[#103F2E] leading-none">
                {String(cell.value).padStart(2, '0')}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#515F57]">
                {cell.label}
              </p>
            </div>
          ))}
        </div>

        {parts.done && (
          <p className="mt-4 text-[13px] font-medium text-[#176B4D]" role="status">
            Refresh window reached — reload the page for the latest published
            edition.
          </p>
        )}
      </div>
    </section>
  );
}
