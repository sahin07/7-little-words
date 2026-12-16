'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import type { QuickClueItem } from './SiteHeader';
import { matchesQuickClue } from '@/lib/search';

export default function HeroSearch({ clues }: { clues: QuickClueItem[] }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return clues.filter((c) => matchesQuickClue(c, q)).slice(0, 5);
  }, [clues, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setFocused(false);
    router.push(q ? `/clue-finder?q=${encodeURIComponent(q)}` : '/clue-finder');
  };

  return (
    <div ref={wrapperRef} className="relative mt-7 max-w-xl">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-1.5 bg-white border border-[#D4D1C4] rounded-2xl shadow-[0_4px_0_0_#DDD9CC,0_14px_28px_-14px_rgba(16,63,46,0.2)] focus-within:border-[#103F2E] transition-colors"
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0 px-3 h-11">
          <Search className="w-4.5 h-4.5 text-[#176B4D] shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onFocus={() => setFocused(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocused(true);
            }}
            placeholder="Search a clue, word or question..."
            aria-label="Search a clue, word or question"
            className="w-full min-w-0 bg-transparent text-[15px] font-medium text-[#14201A] placeholder:text-[#78827B] outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-11 px-6 rounded-xl tile-forest text-[14px] font-semibold tracking-tight transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {focused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2.5 z-30 bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl shadow-2xl overflow-hidden">
          {matches.length === 0 ? (
            <div className="px-4 py-4 text-[14px] text-[#515F57] flex items-center justify-between gap-3">
              <span>No direct matches for &ldquo;{query}&rdquo;.</span>
              <Link
                href="/word-helper"
                className="text-[#176B4D] font-semibold hover:underline whitespace-nowrap"
              >
                Try Word Helper
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE7DC]">
              {matches.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/clues/${item.slug}`}
                    onClick={() => setFocused(false)}
                    className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#F6F5F0] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[#14201A] truncate">
                        {item.clue}
                      </p>
                      <p className="text-[12px] text-[#515F57] truncate">
                        <span className="tabular-nums">{item.letterCount} letters</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.categoryLabel}</span>
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md tile-chunk font-mono text-[12px] font-semibold tracking-wider shrink-0">
                      {item.answer}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="bg-[#EDEBE2] px-4 py-2.5 text-right">
                <Link
                  href={`/clue-finder?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setFocused(false)}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#103F2E] hover:underline"
                >
                  View all matching clues <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
