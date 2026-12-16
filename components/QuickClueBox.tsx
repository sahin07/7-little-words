'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import type { CategoryRecord } from '@/lib/types';

interface QuickClueBoxProps {
  categories: CategoryRecord[];
  letterCounts: number[];
}

export default function QuickClueBox({
  categories,
  letterCounts,
}: QuickClueBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [length, setLength] = useState('all');
  const [category, setCategory] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'all') params.set('category', category);
    if (length !== 'all') params.set('length', length);
    const qs = params.toString();
    router.push(qs ? `/clue-finder?${qs}` : '/clue-finder');
  };

  return (
    <div className="bg-[#FFFDF7] border border-[#DFDDD2] rounded-2xl p-5 sm:p-6 sheet-shadow">
      <div className="flex items-start gap-3">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E6F4EC] text-[#103F2E] shrink-0">
          <Search className="w-4.5 h-4.5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-editorial text-[21px] sm:text-[23px] font-bold text-[#14201A] leading-tight">
            Find Any 7 Little Words Clue
          </h2>
          <p className="mt-0.5 text-[13px] text-[#515F57]">
            Search our clue database for verified explanations.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div className="flex gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a clue or answer..."
            aria-label="Enter a clue or answer"
            className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] placeholder:text-[#78827B] focus:border-[#103F2E] outline-none"
          />
          <button
            type="submit"
            aria-label="Search clues"
            className="w-11 h-11 rounded-xl tile-forest inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <select
            aria-label="Filter by letter length"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-medium text-[#14201A] focus:border-[#103F2E] outline-none cursor-pointer"
          >
            <option value="all">Any Length</option>
            {letterCounts.map((len) => (
              <option key={len} value={String(len)}>
                {len} Letters
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[13px] font-medium text-[#14201A] focus:border-[#103F2E] outline-none cursor-pointer"
          >
            <option value="all">Any Category</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.shortName}
              </option>
            ))}
          </select>
        </div>
      </form>
    </div>
  );
}
