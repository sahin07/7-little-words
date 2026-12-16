import { NextRequest, NextResponse } from 'next/server';
import {
  isLocalJsonWriteEnabled,
  readDataJson,
  writeDataJsonAtomic,
} from '@/lib/local-json';
import type {
  CategoryRecord,
  ClueRecord,
  DailyPuzzleRecord,
  VerificationStatus,
} from '@/lib/types';
import categoriesData from '@/data/categories.json';

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ANSWER_RE = /^[A-Z]+$/;
const ALLOWED_STATUSES = new Set<VerificationStatus>([
  'verified',
  'pending',
  'editorial-reference',
]);

const CATEGORY_MAP = new Map(
  (categoriesData as CategoryRecord[]).map((cat) => [cat.slug, cat.name])
);

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function validateNewClue(
  raw: unknown,
  nextIdNumber: number
): { clue?: ClueRecord; error?: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Each new clue must be an object.' };
  }
  const obj = raw as Record<string, unknown>;
  const slug = cleanString(obj.slug, 100);
  const clueText = cleanString(obj.clue, 180);
  const answer = cleanString(obj.answer, 40).toUpperCase();
  const category = cleanString(obj.category, 60);
  const explanation = cleanString(obj.explanation, 800);
  const wordOriginNote = cleanString(obj.wordOriginNote, 500);
  const rawStatus = cleanString(obj.verificationStatus, 30) as VerificationStatus;
  const status: VerificationStatus = ALLOWED_STATUSES.has(rawStatus)
    ? rawStatus
    : 'editorial-reference';

  if (!SLUG_RE.test(slug)) {
    return { error: `Invalid clue slug: "${slug}". Use lowercase letters, numbers, and hyphens.` };
  }
  if (!clueText) {
    return { error: `Clue text is required for "${slug}".` };
  }
  if (!ANSWER_RE.test(answer) || answer.length < 2) {
    return { error: `Answer for "${slug}" must contain only uppercase letters A-Z.` };
  }
  const categoryLabel = CATEGORY_MAP.get(category);
  if (!categoryLabel) {
    return { error: `Unknown category "${category}" for clue "${slug}".` };
  }

  const rawGroups = Array.isArray(obj.tileGroups) ? obj.tileGroups : [];
  const tileGroups = rawGroups
    .map((g) => (typeof g === 'string' ? g.trim().toUpperCase() : ''))
    .filter(Boolean);

  if (tileGroups.length === 0 || tileGroups.some((g) => !ANSWER_RE.test(g))) {
    return { error: `Tile groups for "${slug}" must use letters A-Z only.` };
  }
  if (tileGroups.join('') !== answer) {
    return {
      error: `Tile groups (${tileGroups.join('-')}) do not match answer (${answer}).`,
    };
  }
  if (!explanation) {
    return { error: `Explanation is required for "${slug}".` };
  }

  const rawSynonyms = Array.isArray(obj.synonyms) ? obj.synonyms : [];
  const synonyms = rawSynonyms
    .map((s) => cleanString(s, 80))
    .filter(Boolean)
    .slice(0, 8);

  const sourcePuzzleDate =
    typeof obj.sourcePuzzleDate === 'string' && ISO_DATE_RE.test(obj.sourcePuzzleDate)
      ? obj.sourcePuzzleDate
      : null;

  const addedDate =
    typeof obj.addedDate === 'string' && ISO_DATE_RE.test(obj.addedDate)
      ? obj.addedDate
      : new Date().toISOString().slice(0, 10);

  return {
    clue: {
      id: `clue-${String(nextIdNumber).padStart(3, '0')}`,
      slug,
      clue: clueText,
      answer,
      category,
      categoryLabel,
      explanation,
      tileGroups,
      synonyms,
      wordOriginNote: wordOriginNote || 'Editorial reference note pending expansion.',
      verificationStatus: status,
      sourcePuzzleDate,
      relatedClues: [],
      featured: false,
      addedDate,
      indexable: status !== 'pending',
      ambiguityLevel: 'single',
      alternateAnswers: [],
    },
  };
}

export async function POST(req: NextRequest) {
  if (!isLocalJsonWriteEnabled()) {
    return NextResponse.json(
      {
        error:
          'Direct file saving is disabled in production mode. Use Copy or Download JSON to update data/answers.json and data/clues.json safely.',
      },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }

  const payload = body as Record<string, unknown>;
  const puzzleRaw = payload.puzzle;
  if (!puzzleRaw || typeof puzzleRaw !== 'object' || Array.isArray(puzzleRaw)) {
    return NextResponse.json({ error: 'Missing puzzle object.' }, { status: 400 });
  }

  const p = puzzleRaw as Record<string, unknown>;
  const slug = cleanString(p.slug, 80);
  const date = cleanString(p.date, 20);
  const displayDate = cleanString(p.displayDate, 80);
  const monthYearSlug = cleanString(p.monthYearSlug, 40);
  const monthYearLabel = cleanString(p.monthYearLabel, 40);
  const puzzleLabel = cleanString(p.puzzleLabel, 80);
  const statusHeadline = cleanString(p.statusHeadline, 120);
  const summary = cleanString(p.summary, 600);
  const verificationStatus = cleanString(p.verificationStatus, 30) as VerificationStatus;
  const isReferenceSet = Boolean(p.isReferenceSet);
  const clueSlugs = Array.isArray(p.clueSlugs)
    ? p.clueSlugs
        .map((s) => cleanString(s, 100))
        .filter((s) => SLUG_RE.test(s))
    : [];

  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ error: 'Invalid puzzle slug.' }, { status: 400 });
  }
  if (!ISO_DATE_RE.test(date)) {
    return NextResponse.json({ error: 'Date must be YYYY-MM-DD.' }, { status: 400 });
  }
  if (!displayDate || !SLUG_RE.test(monthYearSlug) || !monthYearLabel || !puzzleLabel || !summary) {
    return NextResponse.json({ error: 'Please complete all required puzzle fields.' }, { status: 400 });
  }
  if (!ALLOWED_STATUSES.has(verificationStatus)) {
    return NextResponse.json({ error: 'Invalid verification status.' }, { status: 400 });
  }
  if (clueSlugs.length !== 7) {
    return NextResponse.json(
      { error: 'A daily puzzle entry must reference exactly 7 clue slugs.' },
      { status: 400 }
    );
  }
  if (new Set(clueSlugs).size !== 7) {
    return NextResponse.json(
      { error: 'All 7 clue slugs in a daily puzzle must be unique.' },
      { status: 400 }
    );
  }

  const newCluesRaw = Array.isArray(payload.newClues) ? payload.newClues : [];
  if (newCluesRaw.length > 7) {
    return NextResponse.json(
      { error: 'At most 7 new clues can be added per puzzle.' },
      { status: 400 }
    );
  }

  try {
    const existingClues = await readDataJson<ClueRecord[]>('clues.json', []);
    const existingClueSlugs = new Set(existingClues.map((c) => c.slug));
    const maxIdNum = existingClues.reduce((max, c) => {
      const m = /^clue-(\d+)$/.exec(c.id);
      return m ? Math.max(max, Number(m[1])) : max;
    }, 0);

    const validatedNewClues: ClueRecord[] = [];
    for (let i = 0; i < newCluesRaw.length; i++) {
      const res = validateNewClue(newCluesRaw[i], maxIdNum + i + 1);
      if (res.error || !res.clue) {
        return NextResponse.json({ error: res.error ?? 'Invalid clue.' }, { status: 400 });
      }
      if (existingClueSlugs.has(res.clue.slug)) {
        return NextResponse.json(
          { error: `Clue slug "${res.clue.slug}" already exists in clues.json.` },
          { status: 409 }
        );
      }
      existingClueSlugs.add(res.clue.slug);
      validatedNewClues.push(res.clue);
    }

    for (const s of clueSlugs) {
      if (!existingClueSlugs.has(s)) {
        return NextResponse.json(
          { error: `Clue slug "${s}" does not exist in clues.json.` },
          { status: 400 }
        );
      }
    }

    const updatedClues =
      validatedNewClues.length > 0
        ? [...existingClues, ...validatedNewClues]
        : existingClues;

    if (validatedNewClues.length > 0) {
      await writeDataJsonAtomic('clues.json', updatedClues);
    }

    const existingAnswers = await readDataJson<DailyPuzzleRecord[]>('answers.json', []);
    const maxNumber = existingAnswers.reduce(
      (max, entry) => Math.max(max, entry.puzzleNumber ?? 0),
      0
    );
    const priorSameSlug = existingAnswers.find((entry) => entry.slug === slug);
    const sameDateCount = existingAnswers.filter(
      (entry) => entry.date === date && entry.slug !== slug
    ).length;

    const newPuzzle: DailyPuzzleRecord = {
      slug,
      date,
      displayDate,
      monthYearSlug,
      monthYearLabel,
      puzzleNumber: priorSameSlug?.puzzleNumber ?? maxNumber + 1,
      setIndex: priorSameSlug?.setIndex ?? sameDateCount + 1,
      puzzleLabel,
      verificationStatus,
      statusHeadline:
        statusHeadline ||
        (verificationStatus === 'verified'
          ? 'Manually verified daily solution'
          : verificationStatus === 'pending'
          ? 'Awaiting official daily verification'
          : 'Curated 7-clue practice sheet'),
      summary,
      clueSlugs,
      lastVerifiedAt:
        verificationStatus === 'verified' ? new Date().toISOString() : null,
      isReferenceSet,
    };

    const filtered = existingAnswers.filter((entry) => entry.slug !== slug);
    const nextAnswers = [newPuzzle, ...filtered].sort((a, b) =>
      a.date > b.date ? -1 : a.date < b.date ? 1 : 0
    );

    await writeDataJsonAtomic('answers.json', nextAnswers);

    return NextResponse.json(
      {
        ok: true,
        puzzleSlug: slug,
        addedCluesCount: validatedNewClues.length,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          'Unable to write local JSON files in this environment. Use Copy or Download JSON instead.',
      },
      { status: 503 }
    );
  }
}
