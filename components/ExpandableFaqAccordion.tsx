'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionFaqItem {
  question: string;
  answer: string;
}

export default function ExpandableFaqAccordion({
  items,
  initialVisible = 8,
}: {
  items: AccordionFaqItem[];
  initialVisible?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const hasMore = items.length > initialVisible;
  const hiddenCount = Math.max(0, items.length - initialVisible);

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#D4D1C4] rounded-2xl divide-y divide-[#EAE7DC] overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const isExtra = idx >= initialVisible;
          const panelId = `faq-panel-${idx}`;

          return (
            <div
              key={item.question}
              className={isExtra && !showAll ? 'hidden' : 'block'}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FAF8F2] transition-colors"
              >
                <h3 className="font-editorial text-[17px] sm:text-[18px] font-bold text-[#14201A] leading-snug">
                  {idx + 1}. {item.question}
                </h3>
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                    isOpen ? 'tile-forest' : 'bg-[#EDEBE2] text-[#103F2E]'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed text-[#515F57] max-w-[72ch]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-white border border-[#D4D1C4] hover:border-[#103F2E] text-[13px] font-semibold text-[#103F2E] shadow-[0_2px_0_0_#DDDAD0] active:translate-y-[1px] transition-all cursor-pointer"
          >
            {showAll ? 'Show Fewer Questions' : `Show ${hiddenCount} More Questions`}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showAll ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );
}
