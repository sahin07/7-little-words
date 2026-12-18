import type { ExtraWordNote } from '@/lib/extras';

export default function ExtrasNotesList({ notes }: { notes: ExtraWordNote[] }) {
  if (notes.length === 0) return null;
  return (
    <section className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden">
      <div className="px-5 sm:px-6 py-3.5 bg-[#F6F5F0] border-b border-[#E7E4D8]">
        <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
          Answer notes
        </h2>
      </div>
      <ul className="divide-y divide-[#EAE7DC]">
        {notes.map((item) => (
          <li key={item.answer} className="px-5 sm:px-6 py-4">
            <p className="font-mono text-[14px] font-bold tracking-[0.06em] text-[#103F2E]">
              {item.answer}
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#515F57]">
              {item.note}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
