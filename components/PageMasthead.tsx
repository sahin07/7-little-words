import React from 'react';

interface PageMastheadProps {
  kicker?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export default function PageMasthead({
  kicker,
  title,
  description,
  action,
  className = 'mb-8',
}: PageMastheadProps) {
  return (
    <header
      className={`${className} rounded-2xl overflow-hidden bg-[#103F2E] text-white border border-[#0B2E21] border-b-4 border-b-[#F4C44E] sheet-shadow`}
    >
      <div className="px-6 sm:px-9 py-7 sm:py-9 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="max-w-2xl">
          {kicker && (
            <p className="text-[13px] text-[#CFE6DA] mb-2">{kicker}</p>
          )}
          <h1 className="font-editorial text-[30px] sm:text-[42px] font-bold tracking-tight text-white leading-[1.12]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-[15px] sm:text-[16px] leading-relaxed text-[#D8EAE0] max-w-[64ch]">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
