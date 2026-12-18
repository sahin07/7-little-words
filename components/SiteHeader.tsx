'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Menu, X, ArrowRight, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { matchesQuickClue } from '@/lib/search';

export interface QuickClueItem {
  slug: string;
  clue: string;
  answer: string;
  letterCount: number;
  categoryLabel: string;
  explanation: string;
  synonyms?: string[];
  alternateAnswers?: Array<{ answer: string }>;
}

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/play', label: 'Puzzles' },
  { href: '/7-little-words-answers-today', label: "Today's Answers" },
  { href: '/7-little-words-bonus-answers', label: 'Bonus' },
  { href: '/7-questions-quizzes', label: 'Quizzes' },
  { href: '/clue-finder', label: 'Clue Finder' },
  { href: '/answers', label: 'Archive' },
  { href: '/categories', label: 'Categories' },
  { href: '/blog', label: 'Blog' },
];

export default function SiteHeader({ clues }: { clues: QuickClueItem[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const closeOverlays = () => {
    setMobileOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    if (!searchOpen) return;
    const id = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(id);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return clues.slice(0, 6);
    return clues.filter((item) => matchesQuickClue(item, q)).slice(0, 8);
  }, [clues, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/clue-finder?q=${encodeURIComponent(q)}` : '/clue-finder');
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-[#D7D9CF]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark with signature tactile 7 tile */}
          <Link
            href="/"
            onClick={closeOverlays}
            className="inline-flex items-center gap-2 font-editorial text-[21px] font-bold tracking-tight text-[#14201A] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <span
              className="inline-flex items-center justify-center w-7 h-7 rounded-md tile-amber font-mono text-[15px] font-bold leading-none -translate-y-px"
              aria-hidden="true"
            >
              7
            </span>
            LittleWord
          </Link>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 text-[14px] font-medium text-[#515F57]"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href ||
                    pathname?.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'text-[#103F2E] border-[#176B4D] font-semibold'
                      : 'border-transparent hover:text-[#14201A] hover:border-[#C5C1B1]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Special tactile Play CTA + Find an Answer + mobile toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/play"
              className="group relative inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-xl bg-gradient-to-b from-[#FAD36A] to-[#F0B938] text-[#14201A] border-[1.5px] border-[#C99114] shadow-[0_3px_0_0_#A6750B,0_8px_18px_-8px_rgba(166,117,11,0.55)] hover:-translate-y-0.5 hover:from-[#FCE084] hover:to-[#F4C44E] active:translate-y-[2px] active:shadow-[0_1px_0_0_#A6750B] text-[13px] font-bold tracking-tight transition-all whitespace-nowrap shrink-0"
            >
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#103F2E] text-[#F4C44E] transition-transform group-hover:scale-110">
                <Play className="w-3 h-3 fill-current translate-x-[0.5px]" aria-hidden="true" />
              </span>
              <span>Play</span>
            </Link>
            <Link
              href="/clue-finder"
              className="hidden sm:inline-flex items-center h-10 px-4 rounded-xl tile-forest text-[13px] font-semibold transition-all whitespace-nowrap shrink-0"
            >
              Find an Answer
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl tile-ivory text-[#14201A] transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              aria-label="Mobile"
              className="lg:hidden bg-[#FFFDF7] border-b border-[#D7D9CF] shadow-lg px-4 py-4"
            >
              <div className="flex flex-col divide-y divide-[#EAE7DC]">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeOverlays}
                    className="py-3 text-[15px] font-medium text-[#14201A] hover:text-[#176B4D]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/word-helper"
                  onClick={closeOverlays}
                  className="py-3 text-[15px] font-semibold text-[#176B4D]"
                >
                  Word Helper Tool
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Instant Clue Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search clues and answers"
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#0D3326]/60 backdrop-blur-[2px] pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FFFDF7] rounded-2xl border-2 border-[#14201A]/15 shadow-2xl overflow-hidden"
            >
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 px-4 sm:px-5 h-16 border-b border-[#DEDCD2] bg-white"
              >
                <Search className="w-5 h-5 text-[#176B4D] shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search a clue, answer, or category..."
                  aria-label="Search a clue, answer, or category"
                  className="flex-1 bg-transparent text-[16px] text-[#14201A] placeholder:text-[#78827B] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#515F57] hover:bg-[#F6F5F0] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#EAE7DC]">
                {results.length === 0 ? (
                  <div className="px-5 py-8 text-center">
                    <p className="text-[15px] font-semibold text-[#14201A]">
                      No direct clue matches for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-[13px] text-[#515F57]">
                      Try searching by a synonym, category, or use the pattern-based Word Helper.
                    </p>
                    <Link
                      href="/word-helper"
                      onClick={closeOverlays}
                      className="inline-flex items-center gap-1.5 mt-4 text-[14px] font-semibold text-[#176B4D] hover:underline"
                    >
                      Open Word Helper <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  results.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/clues/${item.slug}`}
                      onClick={closeOverlays}
                      className="flex items-start justify-between gap-4 px-5 py-3.5 hover:bg-[#F6F5F0] transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold text-[#14201A]">
                          {item.clue}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#515F57]">
                          <span className="tabular-nums">{item.letterCount} letters</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{item.categoryLabel}</span>
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-md tile-chunk font-mono text-[13px] font-semibold tracking-wider shrink-0">
                        {item.answer}
                      </span>
                    </Link>
                  ))
                )}
              </div>

              <div className="px-5 py-3 bg-[#EDEBE2] border-t border-[#DEDCD2] flex items-center justify-between text-[13px] text-[#515F57]">
                <span>Press Enter for full Clue Finder results</span>
                <Link
                  href="/clue-finder"
                  onClick={closeOverlays}
                  className="font-semibold text-[#103F2E] hover:underline whitespace-nowrap"
                >
                  Open Clue Finder
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
