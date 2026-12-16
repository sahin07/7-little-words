'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, RotateCcw } from 'lucide-react';
import type { ClueWithMeta } from '@/lib/types';
import type { SynonymEntry } from '@/lib/synonyms';

type ToolTab = 'pattern' | 'length' | 'synonyms';

export default function WordHelperTool({
  clues,
  letterCounts,
  synonyms,
}: {
  clues: ClueWithMeta[];
  letterCounts: number[];
  synonyms: SynonymEntry[];
}) {
  const [activeTab, setActiveTab] = useState<ToolTab>('pattern');
  const [pattern, setPattern] = useState('M??S?E?A');
  const [lengthValue, setLengthValue] = useState<number>(8);
  const [synQuery, setSynQuery] = useState('');

  const patternResults = useMemo(() => {
    const clean = pattern.trim().toUpperCase().replace(/[^A-Z?*]/g, '');
    if (!clean) return clues.slice(0, 12);
    return clues.filter((item) => {
      const word = item.answer;
      if (clean.includes('*')) {
        const regex = new RegExp(
          '^' + clean.replace(/\?/g, '.').replace(/\*/g, '.*') + '$'
        );
        return regex.test(word);
      }
      if (clean.includes('?')) {
        if (clean.length !== word.length) return false;
        return clean.split('').every((ch, idx) => ch === '?' || ch === word[idx]);
      }
      return word.includes(clean);
    });
  }, [clues, pattern]);

  const lengthResults = useMemo(
    () => clues.filter((c) => c.letterCount === lengthValue),
    [clues, lengthValue]
  );

  const synonymResults = useMemo(() => {
    const q = synQuery.trim().toLowerCase();
    if (!q) return synonyms;
    return synonyms.filter(
      (entry) =>
        entry.word.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.synonyms.some((s) => s.toLowerCase().includes(q)) ||
        entry.clueExamples.some((ex) => ex.toLowerCase().includes(q))
    );
  }, [synonyms, synQuery]);

  return (
    <div>
      {/* Segmented tool tabs */}
      <div
        role="tablist"
        aria-label="Solving tools"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E9F5EF] rounded-xl mb-6"
      >
        {(
          [
            { id: 'pattern', label: 'Pattern Matcher' },
            { id: 'length', label: 'Word Length Finder' },
            { id: 'synonyms', label: 'Synonym Finder' },
          ] as Array<{ id: ToolTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-[14px] font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#17231D] shadow-sm'
                : 'text-[#56635B] hover:text-[#17231D]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Pattern Matcher */}
      {activeTab === 'pattern' && (
        <div role="tabpanel" className="space-y-6">
          <div className="bg-white border border-[#DCE5DF] rounded-2xl p-5 sm:p-6">
            <label
              htmlFor="pattern-input"
              className="block font-editorial text-[19px] font-semibold text-[#17231D]"
            >
              Match known letters &amp; wildcards
            </label>
            <p className="mt-1 text-[14px] text-[#56635B]">
              Use <code className="font-mono text-[#176B4D]">?</code> for one unknown
              letter or <code className="font-mono text-[#176B4D]">*</code> for any
              group of letters. Examples:{' '}
              <button
                type="button"
                onClick={() => setPattern('M??S?E?A')}
                className="font-mono text-[#176B4D] hover:underline cursor-pointer"
              >
                M??S?E?A
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => setPattern('*RUS')}
                className="font-mono text-[#176B4D] hover:underline cursor-pointer"
              >
                *RUS
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => setPattern('DIS*')}
                className="font-mono text-[#176B4D] hover:underline cursor-pointer"
              >
                DIS*
              </button>
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-2.5">
              <input
                id="pattern-input"
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value.toUpperCase())}
                placeholder="e.g. M??S?E?A or *TION"
                className="flex-1 h-12 px-4 rounded-xl bg-[#F7F9F7] border border-[#DCE5DF] font-mono text-[16px] tracking-[0.12em] uppercase text-[#17231D] focus:bg-white focus:border-[#176B4D] outline-none"
              />
              <button
                type="button"
                onClick={() => setPattern('')}
                className="inline-flex items-center justify-center gap-1.5 h-12 px-5 rounded-xl border border-[#DCE5DF] text-[14px] font-medium text-[#17231D] hover:bg-[#F7F9F7] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Clear
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#DCE5DF] rounded-2xl divide-y divide-[#EEF3F0]">
            <div className="px-5 py-3.5 bg-[#FAFBF9] text-[13px] text-[#56635B]">
              <span className="font-mono font-medium text-[#17231D] tabular-nums">
                {patternResults.length}
              </span>{' '}
              matching {patternResults.length === 1 ? 'word' : 'words'}
            </div>
            {patternResults.length === 0 ? (
              <div className="px-5 py-10 text-center text-[14px] text-[#56635B]">
                No database words match &ldquo;{pattern}&rdquo;. Try replacing a letter
                with <code className="font-mono text-[#176B4D]">?</code> or{' '}
                <code className="font-mono text-[#176B4D]">*</code>.
              </div>
            ) : (
              patternResults.map((item) => (
                <Link
                  key={item.slug}
                  href={`/clues/${item.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-[#F7F9F7] transition-colors"
                >
                  <div>
                    <p className="font-mono text-[16px] font-medium tracking-[0.14em] text-[#176B4D]">
                      {item.answer}
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#17231D]">{item.clue}</p>
                  </div>
                  <div className="flex items-center gap-3 text-[12px] text-[#56635B]">
                    <span className="tabular-nums">{item.letterCount} letters</span>
                    <span>·</span>
                    <span>{item.categoryLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}

      {/* Word Length Finder */}
      {activeTab === 'length' && (
        <div role="tabpanel" className="space-y-6">
          <div className="bg-white border border-[#DCE5DF] rounded-2xl p-5 sm:p-6">
            <h2 className="font-editorial text-[19px] font-semibold text-[#17231D]">
              Select exact word length
            </h2>
            <p className="mt-1 text-[14px] text-[#56635B]">
              Filter all curated reference answers by their character count.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {letterCounts.map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setLengthValue(count)}
                  className={`h-11 min-w-[54px] px-3 rounded-xl font-mono text-[14px] font-medium tabular-nums border transition-colors cursor-pointer ${
                    lengthValue === count
                      ? 'bg-[#176B4D] text-white border-[#176B4D]'
                      : 'bg-[#F7F9F7] text-[#17231D] border-[#DCE5DF] hover:border-[#176B4D]'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#DCE5DF] rounded-2xl divide-y divide-[#EEF3F0]">
            <div className="px-5 py-3.5 bg-[#FAFBF9] text-[13px] text-[#56635B]">
              <span className="font-mono font-medium text-[#17231D] tabular-nums">
                {lengthResults.length}
              </span>{' '}
              {lengthValue}-letter {lengthResults.length === 1 ? 'answer' : 'answers'}
            </div>
            {lengthResults.map((item) => (
              <Link
                key={item.slug}
                href={`/clues/${item.slug}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-[#F7F9F7] transition-colors"
              >
                <div>
                  <p className="font-mono text-[16px] font-medium tracking-[0.14em] text-[#176B4D]">
                    {item.answer}
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#17231D]">{item.clue}</p>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-[#56635B]">
                  {item.tileGroups.map((t, i) => (
                    <span
                      key={`${t}-${i}`}
                      className="px-2 py-0.5 rounded bg-[#E9F5EF] font-mono text-[#176B4D]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Synonym Finder */}
      {activeTab === 'synonyms' && (
        <div role="tabpanel" className="space-y-6">
          <div className="bg-white border border-[#DCE5DF] rounded-2xl p-5 sm:p-6">
            <label
              htmlFor="synonym-input"
              className="block font-editorial text-[19px] font-semibold text-[#17231D]"
            >
              Look up related words &amp; clue phrasing
            </label>
            <p className="mt-1 text-[14px] text-[#56635B]">
              Search our curated puzzle vocabulary list to connect meanings with common
              clue wording.
            </p>
            <div className="mt-4 relative">
              <Search
                className="w-4 h-4 text-[#56635B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="synonym-input"
                type="search"
                value={synQuery}
                onChange={(e) => setSynQuery(e.target.value)}
                placeholder="Try 'calm', 'plume', 'strait', or 'untruthful'..."
                className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F7F9F7] border border-[#DCE5DF] text-[15px] text-[#17231D] focus:bg-white focus:border-[#176B4D] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {synonymResults.length === 0 ? (
              <div className="md:col-span-2 bg-white border border-[#DCE5DF] rounded-2xl p-8 text-center text-[14px] text-[#56635B]">
                No synonym entries matched &ldquo;{synQuery}&rdquo;.
              </div>
            ) : (
              synonymResults.map((entry) => (
                <article
                  key={entry.word}
                  className="bg-white border border-[#DCE5DF] rounded-2xl p-6"
                >
                  <p className="text-[12px] text-[#56635B]">{entry.partOfSpeech}</p>
                  <h3 className="mt-1 font-mono text-[20px] font-medium tracking-[0.1em] uppercase text-[#176B4D]">
                    {entry.word}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#324039]">
                    {entry.definition}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#EEF3F0] text-[13px] text-[#56635B]">
                    <span className="font-medium text-[#17231D]">Synonyms:</span>{' '}
                    {entry.synonyms.join(' · ')}
                  </p>
                  <p className="mt-1.5 text-[13px] text-[#56635B]">
                    <span className="font-medium text-[#17231D]">Typical clues:</span>{' '}
                    {entry.clueExamples.join(' · ')}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
