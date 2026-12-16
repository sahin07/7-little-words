'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Eye, ArrowUpRight } from 'lucide-react';
import type { CategoryRecord, ClueWithMeta } from '@/lib/types';
import { matchesFullClue } from '@/lib/search';

const POPULAR_TERMS = [
  'Untruthful',
  'Turkish strait',
  'Asmara',
  'Jabberwocky',
  'Malodorous',
  'Chiptune',
];

export default function ClueFinderWidget({
  clues,
  categories,
  letterCounts,
  initialQuery = '',
  initialCategory = 'all',
  initialLength = 'all',
  compactLimit,
}: {
  clues: ClueWithMeta[];
  categories: CategoryRecord[];
  letterCounts: number[];
  initialQuery?: string;
  initialCategory?: string;
  initialLength?: string;
  compactLimit?: number;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [lengthFilter, setLengthFilter] = useState(initialLength);
  const [revealedSlugs, setRevealedSlugs] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim();
    return clues.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (
        lengthFilter !== 'all' &&
        item.letterCount !== Number(lengthFilter) &&
        !item.alternateAnswers.some((alt) => alt.letterCount === Number(lengthFilter))
      ) {
        return false;
      }
      if (!q) return true;
      return matchesFullClue(item, q);
    });
  }, [clues, query, category, lengthFilter]);

  const displayed = compactLimit ? filtered.slice(0, compactLimit) : filtered;
  const hasFilters = query.trim() !== '' || category !== 'all' || lengthFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setLengthFilter('all');
  };

  const toggleReveal = (slug: string) => {
    setRevealedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
      {/* Search Console Bar */}
      <div className="p-4 sm:p-5 bg-[#EDEBE2] border-b border-[#D7D4C7]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <label htmlFor="clue-finder-input" className="sr-only">
              Search by clue, answer, or synonym
            </label>
            <Search
              className="w-4 h-4 text-[#176B4D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="clue-finder-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search clue, answer, or synonym..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#C9C6B8] text-[14px] font-medium text-[#14201A] placeholder:text-[#78827B] focus:border-[#176B4D] outline-none transition-colors"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="clue-category-filter" className="sr-only">
              Filter by category
            </label>
            <select
              id="clue-category-filter"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#C9C6B8] text-[14px] font-medium text-[#14201A] focus:border-[#176B4D] outline-none transition-colors cursor-pointer"
            >
              <option value="all">All categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="clue-length-filter" className="sr-only">
              Filter by letter count
            </label>
            <select
              id="clue-length-filter"
              value={lengthFilter}
              onChange={(e) => setLengthFilter(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#C9C6B8] text-[14px] font-medium text-[#14201A] focus:border-[#176B4D] outline-none transition-colors cursor-pointer"
            >
              <option value="all">Any length</option>
              {letterCounts.map((count) => (
                <option key={count} value={String(count)}>
                  {count} letters
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#515F57] mr-1 font-medium">Try:</span>
            {POPULAR_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#D7D4C7] text-[#14201A] text-[12px] font-medium hover:border-[#176B4D] hover:bg-[#E6F4EC] hover:text-[#103F2E] transition-colors cursor-pointer whitespace-nowrap"
              >
                {term}
              </button>
            ))}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#103F2E] font-semibold hover:underline cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Fast-scanning Crossword-Key Answer Ledger */}
      <div className="px-5 py-2.5 bg-[#F6F5F0] border-b border-[#E7E4D8] flex items-center justify-between text-[12px] font-medium text-[#515F57]">
        <span>
          Showing{' '}
          <span className="font-mono font-bold text-[#14201A] tabular-nums">
            {displayed.length}
          </span>{' '}
          of{' '}
          <span className="font-mono font-bold text-[#14201A] tabular-nums">
            {filtered.length}
          </span>{' '}
          clues
        </span>
        <span className="hidden sm:inline">Click any tile bar to reveal answer</span>
      </div>

      {displayed.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <h3 className="font-editorial text-[22px] font-bold text-[#14201A]">
            No matching clues found
          </h3>
          <p className="mt-1.5 text-[14px] text-[#515F57] max-w-md mx-auto">
            Try loosening your filter or enter known letter positions in the Word Helper.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="h-10 px-5 rounded-xl tile-forest text-[13px] font-semibold cursor-pointer"
            >
              Reset search
            </button>
            <Link
              href="/word-helper"
              className="h-10 px-5 rounded-xl tile-ivory inline-flex items-center text-[13px] font-semibold"
            >
              Open Word Helper
            </Link>
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[#EAE7DC]">
          {displayed.map((clue) => {
            const isOpen = hasFilters || revealedSlugs.includes(clue.slug);
            return (
              <li
                key={clue.id}
                className="px-5 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF8F2] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <Link
                      href={`/clues/${clue.slug}`}
                      className="font-editorial text-[18px] font-bold text-[#14201A] hover:text-[#176B4D] transition-colors"
                    >
                      {clue.clue}
                    </Link>
                    <span className="font-mono text-[12px] font-semibold text-[#176B4D] tabular-nums whitespace-nowrap">
                      {clue.letterCount} ltrs
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#515F57] truncate max-w-[60ch]">
                    {clue.categoryLabel}
                    {clue.alternateAnswers.length > 0 && (
                      <span> · +{clue.alternateAnswers.length} alternate</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleReveal(clue.slug)}
                    className="cursor-pointer"
                  >
                    {isOpen ? (
                      <span className="flex flex-wrap items-center gap-1">
                        {clue.tileGroups.map((chunk, i) => (
                          <span
                            key={`${chunk}-${i}`}
                            className="px-2 py-1 rounded-md tile-chunk font-mono text-[13px] font-bold tracking-[0.08em]"
                          >
                            {chunk}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg tile-hidden font-mono text-[11px] font-semibold tracking-[0.1em]">
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        REVEAL
                      </span>
                    )}
                  </button>

                  <Link
                    href={`/clues/${clue.slug}`}
                    aria-label={`Open clue page for ${clue.clue}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#D7D4C7] bg-white text-[#515F57] hover:text-[#103F2E] hover:border-[#176B4D] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {compactLimit && filtered.length > compactLimit && (
        <div className="px-5 py-3.5 bg-[#EDEBE2] border-t border-[#D7D4C7] flex items-center justify-between text-[13px]">
          <span className="text-[#515F57]">
            {filtered.length - compactLimit} more matching clues in the index
          </span>
          <Link
            href="/clue-finder"
            className="inline-flex items-center gap-1 font-semibold text-[#103F2E] hover:underline whitespace-nowrap"
          >
            Open full Clue Finder ({filtered.length})
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
