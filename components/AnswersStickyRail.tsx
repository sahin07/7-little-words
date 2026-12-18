import type { ComponentType, ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Gamepad2,
  Search,
  Sparkles,
  Type,
} from 'lucide-react';
import type { ClueWithMeta, DailyPuzzleRecord } from '@/lib/types';

export default function AnswersStickyRail({
  today,
  recentPuzzles,
  latestClues,
  categories,
}: {
  today: DailyPuzzleRecord;
  recentPuzzles: DailyPuzzleRecord[];
  latestClues: ClueWithMeta[];
  categories: Array<{ slug: string; name: string }>;
}) {
  const yesterday = recentPuzzles.find((p) => p.slug !== today.slug) ?? null;

  return (
    <aside className="space-y-4" aria-label="Keep exploring answers">
      <RailCard title="Quick links">
        <ul className="space-y-1.5">
          <RailLink
            href="/7-little-words-answers-today"
            label={`Today · #${today.puzzleNumber ?? '—'}`}
            hint={shortDate(today.date)}
            icon={Sparkles}
          />
          {yesterday && (
            <RailLink
              href={`/answers/${yesterday.slug}`}
              label={`Yesterday · #${yesterday.puzzleNumber ?? '—'}`}
              hint={shortDate(yesterday.date)}
              icon={CalendarDays}
            />
          )}
          <RailLink href="/answers" label="Full archive" icon={CalendarDays} />
          <RailLink
            href="/7-little-words-bonus-answers"
            label="Bonus answers"
            hint="4 games"
            icon={Sparkles}
          />
          <RailLink href="/clue-finder" label="Clue Finder" icon={Search} />
          <RailLink
            href="/word-helper"
            label="Word Helper"
            hint="Known letters"
            icon={Type}
          />
          <RailLink
            href="/play/7-little-words"
            label="Play 7 Little Words"
            icon={Gamepad2}
          />
          <RailLink
            href="/blog/how-to-play-7-little-words"
            label="How to play"
            icon={BookOpen}
          />
        </ul>
      </RailCard>

      <RailCard title="Recent dates">
        <ul className="divide-y divide-[#EEF3F0]">
          {recentPuzzles.slice(0, 6).map((puzzle) => (
            <li key={puzzle.slug}>
              <Link
                href={`/answers/${puzzle.slug}`}
                className="flex items-center justify-between gap-2 py-2.5 text-[13px] hover:text-[#176B4D] transition-colors"
              >
                <span className="font-medium text-[#14201A]">
                  {shortDate(puzzle.date)}
                </span>
                <span className="font-mono text-[12px] font-semibold text-[#176B4D] tabular-nums">
                  #{puzzle.puzzleNumber}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </RailCard>

      {latestClues.length > 0 && (
        <RailCard title="Latest clues">
          <ul className="space-y-2">
            {latestClues.slice(0, 6).map((clue) => (
              <li key={clue.slug}>
                <Link
                  href={`/clues/${clue.slug}`}
                  className="block text-[13px] font-medium text-[#14201A] hover:text-[#176B4D] transition-colors leading-snug"
                >
                  {clue.clue}
                  <span className="ml-1.5 font-mono text-[11px] font-semibold text-[#515F57] tabular-nums">
                    {clue.letterCount}l
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/clue-finder"
            className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#176B4D] hover:underline"
          >
            Search all clues
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </RailCard>
      )}

      {categories.length > 0 && (
        <RailCard title="Browse categories">
          <ul className="flex flex-wrap gap-1.5">
            {categories.slice(0, 8).map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="inline-flex h-8 items-center px-2.5 rounded-lg bg-[#F6F5F0] border border-[#DCE5DF] text-[12px] font-medium text-[#14201A] hover:border-[#176B4D] hover:bg-[#E6F4EC] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </RailCard>
      )}
    </aside>
  );
}

function RailCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-4 sm:p-5">
      <h2 className="font-editorial text-[17px] font-bold text-[#14201A] mb-3">
        {title}
      </h2>
      {children}
    </div>
  );
}

function RailLink({
  href,
  label,
  hint,
  icon: Icon,
}: {
  href: string;
  label: string;
  hint?: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-center gap-2.5 rounded-xl px-2 py-2 hover:bg-[#F6F5F0] transition-colors"
      >
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E6F4EC] text-[#176B4D] shrink-0">
          <Icon className="w-4 h-4" aria-hidden={true} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-semibold text-[#14201A]">
            {label}
          </span>
          {hint && (
            <span className="block text-[11px] text-[#515F57]">{hint}</span>
          )}
        </span>
        <ArrowRight className="w-3.5 h-3.5 text-[#8A9890] shrink-0" aria-hidden />
      </Link>
    </li>
  );
}

function shortDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
