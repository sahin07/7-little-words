import Link from 'next/link';
import type { ArchiveDateGroup as ArchiveDateGroupData } from '@/lib/archive-list';

export default function ArchiveDateGroup({
  group,
}: {
  group: ArchiveDateGroupData;
}) {
  return (
    <article>
      <h2 className="font-editorial text-[20px] sm:text-[22px] font-bold tracking-tight text-[#14201A] mb-2.5">
        {group.heading}
      </h2>
      <div className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow px-4 py-4 sm:px-5 sm:py-5 flex gap-4 sm:gap-5 items-start">
        <div
          className="shrink-0 w-[58px] rounded-xl bg-[#E6F4EC] text-center overflow-hidden"
          aria-hidden="true"
        >
          <div className="px-1.5 pt-2 pb-1 text-[13px] font-semibold text-[#176B4D] leading-none">
            {group.monthShort}
          </div>
          <div className="px-1.5 pb-2 text-[22px] font-bold text-[#103F2E] leading-none tabular-nums">
            {group.day}
          </div>
        </div>
        <ul className="min-w-0 flex-1 space-y-3 py-0.5">
          {group.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[16px] sm:text-[17px] leading-snug text-[#176B4D] hover:underline underline-offset-2"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
