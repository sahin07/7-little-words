'use client';

import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Loader2,
  Save,
} from 'lucide-react';
import type {
  CategoryRecord,
  ClueWithMeta,
  VerificationStatus,
} from '@/lib/types';

interface SlotState {
  mode: 'existing' | 'new';
  existingSlug: string;
  clue: string;
  slug: string;
  answer: string;
  tileGroupsInput: string;
  category: string;
  explanation: string;
  synonymsInput: string;
  wordOriginNote: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function formatDateMeta(isoDate: string) {
  const parsed = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return {
      slug: '',
      displayDate: '',
      monthYearSlug: '',
      monthYearLabel: '',
    };
  }
  const monthName = parsed.toLocaleString('en-US', {
    month: 'long',
    timeZone: 'UTC',
  });
  const day = parsed.getUTCDate();
  const year = parsed.getUTCFullYear();
  const displayDate = parsed.toLocaleString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return {
    slug: `${monthName.toLowerCase()}-${day}-${year}`,
    displayDate,
    monthYearSlug: `${monthName.toLowerCase()}-${year}`,
    monthYearLabel: `${monthName} ${year}`,
  };
}

function parseTileGroups(raw: string): string[] {
  return raw
    .split(/[\s,-]+/)
    .map((part) => part.trim().toUpperCase())
    .filter(Boolean);
}

interface PuzzleBuilderToolProps {
  existingClues: ClueWithMeta[];
  categories: CategoryRecord[];
  directWriteEnabled: boolean;
}

export default function PuzzleBuilderTool({
  existingClues,
  categories,
  directWriteEnabled,
}: PuzzleBuilderToolProps) {
  const [date, setDate] = useState('2026-12-14');
  const [puzzleLabel, setPuzzleLabel] = useState('Daily Edition');
  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>('verified');
  const [isReferenceSet, setIsReferenceSet] = useState(false);
  const [summary, setSummary] = useState(
    'Verified 7-clue daily sheet with letter-group breakdowns, word origins, and spoiler-safe explanations.'
  );

  const defaultCategory = categories[0]?.slug ?? 'vocabulary';

  const [slots, setSlots] = useState<SlotState[]>(() =>
    Array.from({ length: 7 }, (_, i) => ({
      mode: 'existing' as const,
      existingSlug: existingClues[i]?.slug ?? '',
      clue: '',
      slug: '',
      answer: '',
      tileGroupsInput: '',
      category: defaultCategory,
      explanation: '',
      synonymsInput: '',
      wordOriginNote: '',
    }))
  );

  const [previewTab, setPreviewTab] = useState<'answers' | 'clues'>('answers');
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    kind: 'ok' | 'err';
    text: string;
  } | null>(null);

  const dateMeta = useMemo(() => formatDateMeta(date), [date]);

  const updateSlot = (index: number, patch: Partial<SlotState>) => {
    setSlots((prev) =>
      prev.map((slot, idx) => (idx === index ? { ...slot, ...patch } : slot))
    );
  };

  const validation = useMemo(() => {
    const errors: string[] = [];
    const clueSlugs: string[] = [];
    const newClues: Array<{
      slug: string;
      clue: string;
      answer: string;
      category: string;
      categoryLabel: string;
      explanation: string;
      tileGroups: string[];
      synonyms: string[];
      wordOriginNote: string;
      verificationStatus: VerificationStatus;
      sourcePuzzleDate: string | null;
      addedDate: string;
    }> = [];

    const existingSlugSet = new Set(existingClues.map((c) => c.slug));
    const seen = new Set<string>();
    const categoryLookup = new Map(categories.map((c) => [c.slug, c.name]));

    if (!dateMeta.slug) {
      errors.push('Choose a valid puzzle date.');
    }
    if (!puzzleLabel.trim()) {
      errors.push('Puzzle label is required.');
    }
    if (!summary.trim()) {
      errors.push('Puzzle summary is required.');
    }

    slots.forEach((slot, idx) => {
      const label = `Slot ${idx + 1}`;
      if (slot.mode === 'existing') {
        if (!slot.existingSlug) {
          errors.push(`${label}: choose an existing clue.`);
          return;
        }
        if (seen.has(slot.existingSlug)) {
          errors.push(`${label}: duplicate clue "${slot.existingSlug}".`);
        }
        seen.add(slot.existingSlug);
        clueSlugs.push(slot.existingSlug);
      } else {
        const cleanSlug = slot.slug.trim() || slugify(slot.clue);
        const answer = slot.answer.trim().toUpperCase().replace(/[^A-Z]/g, '');
        const tileGroups = parseTileGroups(slot.tileGroupsInput);
        if (!slot.clue.trim()) {
          errors.push(`${label}: clue text is required.`);
        }
        if (!cleanSlug) {
          errors.push(`${label}: clue slug is required.`);
        } else {
          if (existingSlugSet.has(cleanSlug)) {
            errors.push(`${label}: slug "${cleanSlug}" already exists—switch to Existing mode.`);
          }
          if (seen.has(cleanSlug)) {
            errors.push(`${label}: duplicate slug "${cleanSlug}".`);
          }
          seen.add(cleanSlug);
          clueSlugs.push(cleanSlug);
        }
        if (answer.length < 2) {
          errors.push(`${label}: answer must be at least 2 letters.`);
        }
        if (tileGroups.join('') !== answer) {
          errors.push(
            `${label}: tiles (${tileGroups.join('-') || 'empty'}) do not equal "${answer || 'empty'}".`
          );
        }
        if (!slot.explanation.trim()) {
          errors.push(`${label}: explanation is required.`);
        }
        newClues.push({
          slug: cleanSlug,
          clue: slot.clue.trim(),
          answer,
          category: slot.category,
          categoryLabel: categoryLookup.get(slot.category) ?? slot.category,
          explanation: slot.explanation.trim(),
          tileGroups,
          synonyms: slot.synonymsInput
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          wordOriginNote: slot.wordOriginNote.trim(),
          verificationStatus,
          sourcePuzzleDate: isReferenceSet ? null : date,
          addedDate: date,
        });
      }
    });

    const puzzleEntry = {
      slug: dateMeta.slug,
      date,
      displayDate: dateMeta.displayDate,
      monthYearSlug: dateMeta.monthYearSlug,
      monthYearLabel: dateMeta.monthYearLabel,
      puzzleLabel: puzzleLabel.trim(),
      verificationStatus,
      statusHeadline:
        verificationStatus === 'verified'
          ? 'Manually verified daily solution'
          : verificationStatus === 'pending'
          ? 'Awaiting official daily verification'
          : 'Curated 7-clue practice sheet',
      summary: summary.trim(),
      clueSlugs,
      lastVerifiedAt: null,
      isReferenceSet,
    };

    return { errors, puzzleEntry, newClues };
  }, [
    categories,
    date,
    dateMeta,
    existingClues,
    isReferenceSet,
    puzzleLabel,
    slots,
    summary,
    verificationStatus,
  ]);

  const previewJson = useMemo(() => {
    if (previewTab === 'answers') {
      return JSON.stringify(validation.puzzleEntry, null, 2);
    }
    return JSON.stringify(validation.newClues, null, 2);
  }, [previewTab, validation]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSaveMessage({
        kind: 'err',
        text: 'Clipboard access blocked. Please select and copy from the JSON box below.',
      });
    }
  };

  const handleDownload = () => {
    const filename =
      previewTab === 'answers'
        ? `answers-entry-${dateMeta.slug || 'draft'}.json`
        : `new-clues-${dateMeta.slug || 'draft'}.json`;
    const blob = new Blob([previewJson + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveToLocalJson = async () => {
    if (validation.errors.length > 0) {
      setSaveMessage({
        kind: 'err',
        text: 'Fix the validation checks above before saving.',
      });
      return;
    }

    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch('/api/puzzle-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          puzzle: validation.puzzleEntry,
          newClues: validation.newClues,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        puzzleSlug?: string;
        addedCluesCount?: number;
      };
      if (!res.ok) {
        setSaveMessage({
          kind: 'err',
          text: data.error || 'Could not write local JSON files.',
        });
        return;
      }
      setSaveMessage({
        kind: 'ok',
        text: `Saved ${data.puzzleSlug} to data/answers.json (${data.addedCluesCount ?? 0} new clue(s) added to data/clues.json).`,
      });
    } catch {
      setSaveMessage({
        kind: 'err',
        text: 'Request failed. Use Copy or Download JSON to save manually.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Puzzle metadata card */}
      <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-6 sm:p-8 sheet-shadow space-y-5">
        <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">
          1. Edition Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="pb-date"
              className="block text-[12px] font-semibold text-[#324039] mb-1.5"
            >
              Puzzle Date
            </label>
            <input
              id="pb-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] focus:border-[#103F2E] outline-none"
            />
            {dateMeta.slug && (
              <p className="mt-1 font-mono text-[11px] text-[#56635B]">
                /answers/{dateMeta.slug}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="pb-label"
              className="block text-[12px] font-semibold text-[#324039] mb-1.5"
            >
              Edition Label
            </label>
            <input
              id="pb-label"
              type="text"
              value={puzzleLabel}
              onChange={(e) => setPuzzleLabel(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] focus:border-[#103F2E] outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="pb-status"
              className="block text-[12px] font-semibold text-[#324039] mb-1.5"
            >
              Verification Status
            </label>
            <select
              id="pb-status"
              value={verificationStatus}
              onChange={(e) =>
                setVerificationStatus(e.target.value as VerificationStatus)
              }
              className="w-full h-11 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] focus:border-[#103F2E] outline-none cursor-pointer"
            >
              <option value="verified">Verified daily solution</option>
              <option value="editorial-reference">Editorial reference set</option>
              <option value="pending">Pending verification</option>
            </select>
          </div>

          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#14201A] cursor-pointer">
              <input
                type="checkbox"
                checked={isReferenceSet}
                onChange={(e) => setIsReferenceSet(e.target.checked)}
                className="w-4 h-4 accent-[#103F2E]"
              />
              Mark as practice sheet
            </label>
          </div>
        </div>

        <div>
          <label
            htmlFor="pb-summary"
            className="block text-[12px] font-semibold text-[#324039] mb-1.5"
          >
            Short Summary
          </label>
          <textarea
            id="pb-summary"
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full p-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] focus:border-[#103F2E] outline-none resize-y"
          />
        </div>
      </section>

      {/* 7 clue slots */}
      <section className="space-y-4">
        <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">
          2. Configure All 7 Clue Slots
        </h2>

        {slots.map((slot, idx) => {
          const parsedTiles = parseTileGroups(slot.tileGroupsInput);
          const cleanAnswer = slot.answer.trim().toUpperCase().replace(/[^A-Z]/g, '');
          const tilesMatch =
            slot.mode === 'new' &&
            cleanAnswer.length >= 2 &&
            parsedTiles.join('') === cleanAnswer;

          return (
            <div
              key={idx}
              className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#103F2E] text-[#F4C44E] font-mono text-[13px] font-bold">
                    {idx + 1}
                  </span>
                  <span className="text-[14px] font-semibold text-[#14201A]">
                    Clue Slot {idx + 1}
                  </span>
                  {slot.mode === 'new' && cleanAnswer.length > 0 && (
                    <span
                      className={`text-[12px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                        tilesMatch
                          ? 'bg-[#E6F4EC] text-[#103F2E]'
                          : 'bg-[#FEF3E8] text-[#8C3712]'
                      }`}
                    >
                      {tilesMatch
                        ? `Tiles OK · ${cleanAnswer.length} letters`
                        : `Check tiles (${parsedTiles.join('').length}/${cleanAnswer.length})`}
                    </span>
                  )}
                </div>

                <div className="inline-flex rounded-xl border border-[#D4D1C4] overflow-hidden bg-white text-[13px]">
                  <button
                    type="button"
                    onClick={() => updateSlot(idx, { mode: 'existing' })}
                    className={`px-3 py-1.5 font-medium cursor-pointer transition-colors ${
                      slot.mode === 'existing'
                        ? 'bg-[#103F2E] text-white'
                        : 'text-[#56635B] hover:text-[#14201A]'
                    }`}
                  >
                    Existing clue
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSlot(idx, { mode: 'new' })}
                    className={`px-3 py-1.5 font-medium cursor-pointer transition-colors ${
                      slot.mode === 'new'
                        ? 'bg-[#103F2E] text-white'
                        : 'text-[#56635B] hover:text-[#14201A]'
                    }`}
                  >
                    New clue
                  </button>
                </div>
              </div>

              {slot.mode === 'existing' ? (
                <select
                  aria-label={`Select existing clue for slot ${idx + 1}`}
                  value={slot.existingSlug}
                  onChange={(e) =>
                    updateSlot(idx, { existingSlug: e.target.value })
                  }
                  className="w-full h-11 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] text-[#14201A] focus:border-[#103F2E] outline-none cursor-pointer"
                >
                  <option value="">Choose a clue from clues.json…</option>
                  {existingClues.map((clue) => (
                    <option key={clue.slug} value={clue.slug}>
                      {clue.clue} — {clue.answer} ({clue.letterCount} letters)
                    </option>
                  ))}
                </select>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Clue Text
                    </label>
                    <input
                      type="text"
                      value={slot.clue}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSlot(idx, {
                          clue: val,
                          slug: slugify(val),
                        });
                      }}
                      placeholder="e.g., Turkish strait"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={slot.slug}
                      onChange={(e) =>
                        updateSlot(idx, { slug: slugify(e.target.value) })
                      }
                      placeholder="turkish-strait"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] font-mono text-[13px] outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Answer (letters only)
                    </label>
                    <input
                      type="text"
                      value={slot.answer}
                      onChange={(e) =>
                        updateSlot(idx, {
                          answer: e.target.value.toUpperCase().replace(/[^A-Z]/g, ''),
                        })
                      }
                      placeholder="BOSPORUS"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] font-mono text-[14px] tracking-wider outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Tile Groups (comma or space separated)
                    </label>
                    <input
                      type="text"
                      value={slot.tileGroupsInput}
                      onChange={(e) =>
                        updateSlot(idx, {
                          tileGroupsInput: e.target.value.toUpperCase(),
                        })
                      }
                      placeholder="BOS, PO, RUS"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] font-mono text-[14px] tracking-wider outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Category
                    </label>
                    <select
                      value={slot.category}
                      onChange={(e) =>
                        updateSlot(idx, { category: e.target.value })
                      }
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] outline-none focus:border-[#103F2E] cursor-pointer"
                    >
                      {categories.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Synonyms (comma separated)
                    </label>
                    <input
                      type="text"
                      value={slot.synonymsInput}
                      onChange={(e) =>
                        updateSlot(idx, { synonymsInput: e.target.value })
                      }
                      placeholder="Istanbul strait, waterway"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Plain-English Explanation
                    </label>
                    <textarea
                      rows={2}
                      value={slot.explanation}
                      onChange={(e) =>
                        updateSlot(idx, { explanation: e.target.value })
                      }
                      placeholder="Explain why this answer fits the clue."
                      className="w-full p-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] outline-none focus:border-[#103F2E]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[12px] font-semibold text-[#324039] mb-1">
                      Word Origin Note (optional)
                    </label>
                    <input
                      type="text"
                      value={slot.wordOriginNote}
                      onChange={(e) =>
                        updateSlot(idx, { wordOriginNote: e.target.value })
                      }
                      placeholder="Brief etymology or puzzle note"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#D4D1C4] text-[14px] outline-none focus:border-[#103F2E]"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Validation & JSON Export */}
      <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl p-6 sm:p-8 sheet-shadow space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">
            3. Validate &amp; Export Local JSON
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#D4D1C4] bg-white text-[13px] font-semibold text-[#14201A] hover:border-[#103F2E] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#176B4D]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-[#D4D1C4] bg-white text-[13px] font-semibold text-[#14201A] hover:border-[#103F2E] cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download JSON
            </button>

            {directWriteEnabled && (
              <button
                type="button"
                onClick={handleSaveToLocalJson}
                disabled={saving || validation.errors.length > 0}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#103F2E] text-white text-[13px] font-semibold hover:bg-[#176B4D] disabled:opacity-50 cursor-pointer"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Saving…
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" aria-hidden="true" />
                    Save to data/*.json
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {!directWriteEnabled && (
          <p className="text-[13px] text-[#56635B] bg-[#F6F5F0] border border-[#DFDDD2] rounded-xl px-4 py-3">
            Running in read-only mode (production default). Use{' '}
            <strong>Copy JSON</strong> or <strong>Download JSON</strong> to update{' '}
            <span className="font-mono text-[12px]">data/answers.json</span> and{' '}
            <span className="font-mono text-[12px]">data/clues.json</span>, or set{' '}
            <span className="font-mono text-[12px]">ENABLE_LOCAL_JSON_WRITE=true</span>{' '}
            on a private local instance.
          </p>
        )}

        {validation.errors.length > 0 ? (
          <div className="p-4 rounded-xl bg-[#FEF3E8] border border-[#F3C8A4] text-[13px] text-[#8C3712]">
            <p className="font-semibold flex items-center gap-1.5 mb-2">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              {validation.errors.length}{' '}
              {validation.errors.length === 1 ? 'item' : 'items'} to fix:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              {validation.errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-[#E6F4EC] border border-[#BBDAC8] text-[13px] font-medium text-[#103F2E] flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            All 7 clues, slugs, and tile-group counts look valid.
          </div>
        )}

        {saveMessage && (
          <div
            role="status"
            className={`p-3.5 rounded-xl text-[13px] font-medium border ${
              saveMessage.kind === 'ok'
                ? 'bg-[#E6F4EC] border-[#BBDAC8] text-[#103F2E]'
                : 'bg-[#FEF3E8] border-[#F3C8A4] text-[#8C3712]'
            }`}
          >
            {saveMessage.text}
          </div>
        )}

        <div>
          <div className="inline-flex rounded-t-xl border border-b-0 border-[#D4D1C4] bg-[#F6F5F0] overflow-hidden text-[13px]">
            <button
              type="button"
              onClick={() => setPreviewTab('answers')}
              className={`px-4 py-2 font-mono font-semibold cursor-pointer ${
                previewTab === 'answers'
                  ? 'bg-[#14201A] text-[#F4C44E]'
                  : 'text-[#56635B] hover:text-[#14201A]'
              }`}
            >
              answers.json entry
            </button>
            <button
              type="button"
              onClick={() => setPreviewTab('clues')}
              className={`px-4 py-2 font-mono font-semibold cursor-pointer ${
                previewTab === 'clues'
                  ? 'bg-[#14201A] text-[#F4C44E]'
                  : 'text-[#56635B] hover:text-[#14201A]'
              }`}
            >
              clues.json new ({validation.newClues.length})
            </button>
          </div>
          <pre className="p-4 rounded-b-xl rounded-tr-xl bg-[#14201A] text-[#E6F4EC] font-mono text-[12px] leading-relaxed overflow-x-auto max-h-[380px]">
            {previewJson}
          </pre>
        </div>
      </section>
    </div>
  );
}
