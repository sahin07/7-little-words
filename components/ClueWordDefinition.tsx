import type { ClueWithMeta, WordTranslation } from '@/lib/types';

/** Dictionary-style definition block for the answer word(s) on every clue page. */
export default function ClueWordDefinition({
  clue,
  translations = [],
}: {
  clue: ClueWithMeta;
  translations?: WordTranslation[];
}) {
  const words = clue.answer.split(/\s+/).filter(Boolean);

  return (
    <section
      id="word-definition"
      className="rounded-2xl border border-[#D4D1C4] bg-[#FFFDF7] sheet-shadow overflow-hidden"
      aria-labelledby="word-definition-heading"
    >
      <div className="px-5 sm:px-6 py-3.5 bg-[#103F2E] text-white border-b-2 border-[#F4C44E]">
        <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#CFE6DA]">
          Word definition
        </p>
        <h2
          id="word-definition-heading"
          className="mt-1 font-editorial text-[22px] sm:text-[26px] font-bold tracking-tight"
        >
          What does {clue.answer} mean?
        </h2>
      </div>

      <div className="px-5 sm:px-6 py-5 sm:py-6 space-y-5">
        <div>
          <p className="font-mono text-[20px] sm:text-[24px] font-bold tracking-[0.12em] text-[#14201A]">
            {clue.answer}
          </p>
          <p className="mt-1 text-[13px] text-[#515F57]">
            <span className="font-mono font-semibold text-[#103F2E] tabular-nums">
              {clue.letterCount} letters
            </span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {clue.categoryLabel}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            Answer to “{clue.clue}”
          </p>
        </div>

        {words.length > 1 && (
          <div>
            <h3 className="text-[13px] font-semibold text-[#103F2E] mb-2">
              Words in this answer
            </h3>
            <ul className="flex flex-wrap gap-2">
              {words.map((word) => (
                <li
                  key={word}
                  className="inline-flex h-9 items-center px-3 rounded-xl bg-[#E6F4EC] border border-[#BBDAC8] font-mono text-[13px] font-bold tracking-[0.08em] text-[#14201A]"
                >
                  {word}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
            Definition
          </h3>
          <p className="mt-2 text-[16px] leading-[1.75] text-[#324039]">
            {clue.explanation}
          </p>
        </div>

        {translations.length > 0 && (
          <div>
            <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
              Same meaning in other languages
            </h3>
            <p className="mt-1 text-[13px] text-[#515F57]">
              Common glosses for <span className="font-mono font-semibold">{clue.answer}</span> —
              useful when comparing vocabulary across languages.
            </p>
            <div className="mt-3 overflow-x-auto rounded-xl border border-[#DCE5DF]">
              <table className="w-full min-w-[320px] text-left text-[14px]">
                <caption className="sr-only">
                  Translations of {clue.answer} by language
                </caption>
                <thead>
                  <tr className="bg-[#F6F5F0] border-b border-[#DCE5DF]">
                    <th scope="col" className="px-3.5 py-2.5 font-semibold text-[#14201A]">
                      Language
                    </th>
                    <th scope="col" className="px-3.5 py-2.5 font-semibold text-[#14201A]">
                      Meaning
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {translations.map((row) => (
                    <tr
                      key={row.code}
                      className="border-b border-[#EEF3F0] last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="px-3.5 py-2.5 font-medium text-[#324039] whitespace-nowrap"
                      >
                        <span className="text-[#14201A]">{row.language}</span>
                        <span className="ml-1.5 text-[12px] text-[#8A9890]">
                          {row.nativeName}
                        </span>
                      </th>
                      <td className="px-3.5 py-2.5 text-[#324039]">{row.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {clue.wordOriginNote && (
          <div>
            <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
              Word origin
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#515F57]">
              {clue.wordOriginNote}
            </p>
          </div>
        )}

        {clue.synonyms.length > 0 && (
          <div>
            <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
              Synonyms &amp; related words
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {clue.synonyms.map((syn) => (
                <li
                  key={syn}
                  className="inline-flex h-8 items-center px-3 rounded-full bg-[#F6F5F0] border border-[#DCE5DF] text-[13px] font-medium text-[#14201A]"
                >
                  {syn}
                </li>
              ))}
            </ul>
          </div>
        )}

        {clue.alternateAnswers.length > 0 && (
          <div className="pt-4 border-t border-[#EAE7DC]">
            <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
              Related answer meanings
            </h3>
            <p className="mt-1 text-[13px] text-[#515F57]">
              Other valid answers for this clue, with short notes:
            </p>
            <ul className="mt-3 space-y-3">
              {clue.alternateAnswers.map((alt) => (
                <li key={alt.answer} className="text-[14px] leading-relaxed">
                  <span className="font-mono font-bold tracking-[0.08em] text-[#176B4D]">
                    {alt.answer}
                  </span>
                  <span className="mx-1.5 text-[#8A9890]" aria-hidden="true">
                    —
                  </span>
                  <span className="text-[#515F57]">{alt.note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
